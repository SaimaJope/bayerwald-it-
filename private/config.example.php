<?php
/**
 * Bayerwald IT-Solutions - Kontaktformular Konfiguration
 *
 * Copy this file to private/config.php on the server and fill in the real
 * SMTP password there. Do not commit private/config.php.
 */

if (!defined('BAYERWALD_APP')) {
    http_response_code(403);
    exit('Forbidden');
}

return [
    'to_email'   => 'info@bayerwald-it.com',
    'from_email' => 'info@bayerwald-it.com',
    'from_name'  => 'Bayerwald IT-Solutions',

    'smtp' => [
        'host'       => 'smtp.strato.de',
        'port'       => 465,
        'encryption' => 'ssl',
        'username'   => 'info@bayerwald-it.com',
        'password'   => 'CHANGE_ME',
        'timeout'    => 15,
        'debug'      => 0,
    ],

    'allowed_hosts' => [
        'bayerwald-it.com',
        'www.bayerwald-it.com',
    ],

    'log_file' => __DIR__ . '/maillog.txt',
    'log_max_bytes' => 1048576,
];
