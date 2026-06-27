<?php
/**
 * Bayerwald IT-Solutions - Kontaktformular-Endpunkt
 *
 * Empfängt POST vom Formular, validiert, sendet authentifiziert
 * via PHPMailer + SMTP über smtp.strato.de.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: strict-origin-when-cross-origin');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

// ─── PHPMailer laden (3 Files, kein Composer nötig) ────────────────
require __DIR__ . '/private/lib/PHPMailer/Exception.php';
require __DIR__ . '/private/lib/PHPMailer/PHPMailer.php';
require __DIR__ . '/private/lib/PHPMailer/SMTP.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

// Konstante setzen, damit config.php geladen werden darf (Defense in Depth)
define('BAYERWALD_APP', true);
$config = require __DIR__ . '/private/config.php';

// ─── Helper ───────────────────────────────────────────────────────
function json_fail(int $code, string $msg): void {
    http_response_code($code);
    echo json_encode(['ok' => false, 'error' => $msg]);
    exit;
}

function clean_header_value(string $v): string {
    return trim(str_replace(["\r", "\n"], ' ', $v));
}

function maillog(array $config, string $level, string $msg): void {
    $logFile = $config['log_file'] ?? '';
    if (!$logFile) return;

    // Rotation bei Überschreitung
    $maxBytes = (int)($config['log_max_bytes'] ?? 1048576);
    if (is_file($logFile) && filesize($logFile) > $maxBytes) {
        @rename($logFile, $logFile . '.1');
    }

    $line = sprintf(
        "[%s] [%s] [%s] %s\n",
        date('Y-m-d H:i:s'),
        $level,
        $_SERVER['REMOTE_ADDR'] ?? '-',
        $msg
    );
    @file_put_contents($logFile, $line, FILE_APPEND | LOCK_EX);
}

// ─── Origin/Referer-Allowlist ─────────────────────────────────────
$allowedHosts = $config['allowed_hosts'] ?? [];
if (is_array($allowedHosts) && count($allowedHosts) > 0) {
    $hostOk = false;
    $origin  = $_SERVER['HTTP_ORIGIN']  ?? '';
    $referer = $_SERVER['HTTP_REFERER'] ?? '';
    foreach ([$origin, $referer] as $src) {
        if (!$src) continue;
        $h = parse_url($src, PHP_URL_HOST);
        if ($h && in_array(strtolower($h), array_map('strtolower', $allowedHosts), true)) {
            $hostOk = true;
            break;
        }
    }
    if (($origin || $referer) && !$hostOk) {
        maillog($config, 'WARN', 'Origin abgelehnt: ' . ($origin ?: $referer));
        json_fail(403, 'Forbidden');
    }
}

// ─── Felder einlesen ──────────────────────────────────────────────
$name     = trim((string)($_POST['name']       ?? ''));
$company  = trim((string)($_POST['firma']      ?? ''));
$topic    = trim((string)($_POST['thema']      ?? ''));
$email    = trim((string)($_POST['email']      ?? ''));
$phone    = trim((string)($_POST['telefon']    ?? ''));
$message  = trim((string)($_POST['nachricht']  ?? ''));
$consent  = isset($_POST['datenschutz']);
$honeypot = trim((string)($_POST['_gotcha']    ?? ''));

// Honeypot → Erfolg vortäuschen, nichts senden
if ($honeypot !== '') {
    maillog($config, 'INFO', 'Honeypot triggered, request ignored');
    echo json_encode(['ok' => true]);
    exit;
}

// ─── Validierung ─────────────────────────────────────────────────
if ($name === '')                                   json_fail(400, 'Bitte geben Sie Ihren Namen ein.');
if ($email === '')                                  json_fail(400, 'Bitte geben Sie Ihre E-Mail-Adresse ein.');
if (!filter_var($email, FILTER_VALIDATE_EMAIL))     json_fail(400, 'Bitte geben Sie eine gültige E-Mail-Adresse ein.');
if ($message === '')                                json_fail(400, 'Bitte geben Sie Ihre Nachricht ein.');
if (!$consent)                                      json_fail(400, 'Bitte stimmen Sie der Datenschutzerklärung zu.');

// Length-Limits gegen Spam/Abuse
if (mb_strlen($name)    > 200)  json_fail(400, 'Name zu lang.');
if (mb_strlen($company) > 200)  json_fail(400, 'Firma zu lang.');
if (mb_strlen($message) > 8000) json_fail(400, 'Nachricht zu lang.');

// ─── Rate Limit (1 Request / 15s pro IP) ──────────────────────────
$ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
$rlFile = sys_get_temp_dir() . '/bw_it_rl_' . preg_replace('/[^a-zA-Z0-9_]/', '_', $ip);
$now  = time();
$last = is_file($rlFile) ? (int)@file_get_contents($rlFile) : 0;
if ($last > 0 && ($now - $last) < 15) {
    maillog($config, 'WARN', 'Rate-Limit getroffen');
    json_fail(429, 'Bitte warten Sie kurz und versuchen Sie es dann erneut.');
}
@file_put_contents($rlFile, (string)$now, LOCK_EX);

// ─── Mail bauen ──────────────────────────────────────────────────
$topicSafe = $topic !== '' ? $topic : 'Allgemeine Anfrage';

$lines = [];
$lines[] = 'Neue Anfrage über bayerwald-it.com';
$lines[] = '----------------------------------';
$lines[] = 'Name:    ' . $name;
if ($company !== '') $lines[] = 'Firma:   ' . $company;
$lines[] = 'E-Mail:  ' . $email;
if ($phone !== '')   $lines[] = 'Telefon: ' . $phone;
$lines[] = 'Thema:   ' . $topicSafe;
$lines[] = '';
$lines[] = 'Nachricht:';
$lines[] = $message;
$lines[] = '';
$lines[] = '---';
$lines[] = 'Eingegangen: ' . date('Y-m-d H:i:s');
$lines[] = 'IP:          ' . $ip;
$bodyText = implode("\n", $lines);
$bodyHtml = nl2br(htmlspecialchars($bodyText, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'));

// ─── Versand via PHPMailer + SMTP ────────────────────────────────
$smtp = $config['smtp'] ?? [];
$mail = new PHPMailer(true);

try {
    // Verbindung
    $mail->isSMTP();
    $mail->Host          = (string)($smtp['host'] ?? 'smtp.strato.de');
    $mail->Port          = (int)($smtp['port'] ?? 465);
    $mail->SMTPAuth      = true;
    $mail->Username      = (string)($smtp['username'] ?? '');
    $mail->Password      = (string)($smtp['password'] ?? '');
    $mail->SMTPSecure    = (string)($smtp['encryption'] ?? 'ssl') === 'tls'
                              ? PHPMailer::ENCRYPTION_STARTTLS
                              : PHPMailer::ENCRYPTION_SMTPS;
    $mail->Timeout       = (int)($smtp['timeout'] ?? 15);
    $mail->SMTPDebug     = (int)($smtp['debug']   ?? 0);
    $mail->CharSet       = 'UTF-8';
    $mail->Encoding      = 'base64';

    // Absender / Empfänger
    $fromEmail = (string)($config['from_email'] ?? $mail->Username);
    $fromName  = (string)($config['from_name']  ?? 'Website');
    $toEmail   = (string)($config['to_email']   ?? $fromEmail);

    $mail->setFrom($fromEmail, clean_header_value($fromName));
    $mail->addAddress($toEmail);
    // Reply-To = Absender aus dem Formular → bequemes Antworten direkt aus dem Mail-Client
    $mail->addReplyTo($email, clean_header_value($name));

    // Inhalt
    $mail->Subject = clean_header_value('[Bayerwald IT] Kontaktformular: ' . $topicSafe);
    $mail->isHTML(true);
    $mail->Body    = '<html><body style="font-family:Arial,sans-serif;line-height:1.5">' . $bodyHtml . '</body></html>';
    $mail->AltBody = $bodyText;

    $mail->send();
    maillog($config, 'OK', 'Mail versendet von ' . $email . ' (Thema: ' . $topicSafe . ')');
    echo json_encode(['ok' => true]);

} catch (Exception $e) {
    // PHPMailer-spezifische Exception
    maillog($config, 'ERR', 'PHPMailer: ' . $mail->ErrorInfo);
    json_fail(502, 'E-Mail konnte nicht versendet werden. Bitte versuchen Sie es später erneut oder schreiben Sie direkt an info@bayerwald-it.com.');
} catch (\Throwable $t) {
    // Sonstige Fehler (z.B. Konfig-Probleme)
    maillog($config, 'ERR', 'Throwable: ' . $t->getMessage());
    json_fail(500, 'Unerwarteter Fehler. Bitte versuchen Sie es später erneut.');
}
