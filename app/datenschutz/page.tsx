import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description:
    "Datenschutzerklärung der Bayerwald IT-Solutions – Informationen zur Verarbeitung Ihrer personenbezogenen Daten.",
};

export default function DatenschutzPage() {
  return (
    <section className="pt-32 pb-24 bg-bg-darkest min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold text-text-primary mb-12">
            Datenschutzerklärung
          </h1>

          <div className="prose prose-invert max-w-none">
            <div className="space-y-10">
              {/* 1. Allgemeine Hinweise */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  1. Allgemeine Hinweise
                </h2>
                <div className="text-text-secondary space-y-4">
                  <p>
                    Die folgenden Hinweise geben einen einfachen Überblick
                    darüber, was mit Ihren personenbezogenen Daten passiert,
                    wenn Sie diese Website besuchen. Personenbezogene Daten sind
                    alle Daten, mit denen Sie persönlich identifiziert werden
                    können.
                  </p>
                  <p>
                    Wir verarbeiten personenbezogene Daten nur insoweit, als
                    dies für die Bereitstellung der Website und der vertraglichen
                    Abwicklung erforderlich ist.
                  </p>
                </div>
              </div>

              {/* 2. Verantwortliche Stelle */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  2. Verantwortliche Stelle
                </h2>
                <div className="text-text-secondary space-y-2">
                  <p className="font-semibold text-text-primary">
                    Felix Segl & Sandro Winkels GbR
                  </p>
                  <p>Bayerwaldblick 29</p>
                  <p>94116 Hutthurm</p>
                  <p>Deutschland</p>
                  <p className="mt-4">
                    E-Mail:{" "}
                    <a
                      href="mailto:info@bayerwald-it.com"
                      className="text-forest-400 hover:underline"
                    >
                      info@bayerwald-it.com
                    </a>
                  </p>
                </div>
              </div>

              {/* 3. Rechtsgrundlagen */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  3. Rechtsgrundlagen
                </h2>
                <div className="text-text-secondary space-y-4">
                  <p>
                    Die Verarbeitung personenbezogener Daten erfolgt auf
                    Grundlage von:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>
                      <strong>Art. 6 Abs. 1 lit. a DSGVO</strong> – Einwilligung
                    </li>
                    <li>
                      <strong>Art. 6 Abs. 1 lit. b DSGVO</strong> –
                      Vertragserfüllung
                    </li>
                    <li>
                      <strong>Art. 6 Abs. 1 lit. f DSGVO</strong> – Berechtigtes
                      Interesse
                    </li>
                  </ul>
                </div>
              </div>

              {/* 4. Hosting */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  4. Hosting und Server-Logs
                </h2>
                <div className="text-text-secondary space-y-4">
                  <p>
                    Diese Website wird bei STRATO gehostet. Der Server erfasst
                    automatisch Informationen in sogenannten Server-Log-Dateien,
                    die Ihr Browser automatisch übermittelt:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Browsertyp und Browserversion</li>
                    <li>Verwendetes Betriebssystem</li>
                    <li>Referrer URL</li>
                    <li>Hostname des zugreifenden Rechners</li>
                    <li>Uhrzeit der Serveranfrage</li>
                    <li>IP-Adresse</li>
                  </ul>
                  <p>
                    Diese Daten werden für die technische Bereitstellung der
                    Website, für Stabilität und Sicherheit benötigt.
                    Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.
                  </p>
                </div>
              </div>

              {/* 5. SSL/TLS-Verschlüsselung */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  5. SSL/TLS-Verschlüsselung
                </h2>
                <div className="text-text-secondary">
                  <p>
                    Diese Website nutzt aus Sicherheitsgründen eine SSL- bzw.
                    TLS-Verschlüsselung. Dadurch werden Daten, die Sie an uns
                    übermitteln, verschlüsselt und können nicht von Dritten
                    mitgelesen werden.
                  </p>
                </div>
              </div>

              {/* 6. Cookies */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  6. Cookies
                </h2>
                <div className="text-text-secondary space-y-4">
                  <p>
                    <strong>
                      Wir verwenden keine Analyse- oder Marketing-Cookies.
                    </strong>
                  </p>
                  <p>
                    Es werden ausschließlich technisch notwendige Cookies
                    verwendet, die für den Betrieb der Website erforderlich
                    sind. Die Rechtsgrundlage hierfür ist Art. 6 Abs. 1 lit. f
                    DSGVO (berechtigtes Interesse).
                  </p>
                </div>
              </div>

              {/* 7. Kontaktformular */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  7. Kontaktformular
                </h2>
                <div className="text-text-secondary space-y-4">
                  <p>
                    Wenn Sie uns über das Kontaktformular kontaktieren, werden
                    folgende Daten verarbeitet:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Name</li>
                    <li>E-Mail-Adresse</li>
                    <li>Inhalt Ihrer Nachricht</li>
                  </ul>
                  <p>
                    Diese Daten werden zur Bearbeitung Ihrer Anfrage verwendet
                    und nach Abschluss gelöscht, sofern keine gesetzlichen
                    Aufbewahrungspflichten bestehen. Rechtsgrundlage ist Art. 6
                    Abs. 1 lit. b DSGVO (Vertragsanbahnung) bzw. Art. 6 Abs. 1
                    lit. a DSGVO (Einwilligung).
                  </p>
                </div>
              </div>

              {/* 8. Auftragsverarbeiter */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  8. Auftragsverarbeiter
                </h2>
                <div className="text-text-secondary">
                  <p>
                    Wir setzen folgende Dienstleister ein, die in unserem
                    Auftrag Daten verarbeiten:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
                    <li>
                      <strong>STRATO AG</strong> – Webhosting
                    </li>
                  </ul>
                </div>
              </div>

              {/* 9. Datenübermittlung */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  9. Datenübermittlung in Drittländer
                </h2>
                <div className="text-text-secondary">
                  <p>
                    Eine Datenübermittlung in Länder außerhalb der EU/des EWR
                    findet nicht statt, sofern nicht weitere Drittanbieter
                    eingebunden werden.
                  </p>
                </div>
              </div>

              {/* 10. Ihre Rechte */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  10. Ihre Rechte
                </h2>
                <div className="text-text-secondary space-y-4">
                  <p>Sie haben jederzeit das Recht auf:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>
                      <strong>Auskunft</strong> über Ihre bei uns gespeicherten
                      Daten (Art. 15 DSGVO)
                    </li>
                    <li>
                      <strong>Berichtigung</strong> unrichtiger Daten (Art. 16
                      DSGVO)
                    </li>
                    <li>
                      <strong>Löschung</strong> Ihrer Daten (Art. 17 DSGVO)
                    </li>
                    <li>
                      <strong>Einschränkung</strong> der Verarbeitung (Art. 18
                      DSGVO)
                    </li>
                    <li>
                      <strong>Datenübertragbarkeit</strong> (Art. 20 DSGVO)
                    </li>
                    <li>
                      <strong>Widerspruch</strong> gegen die Verarbeitung (Art.
                      21 DSGVO)
                    </li>
                    <li>
                      <strong>Widerruf</strong> einer erteilten Einwilligung
                    </li>
                  </ul>
                  <p>
                    Für die Ausübung dieser Rechte wenden Sie sich bitte an:{" "}
                    <a
                      href="mailto:info@bayerwald-it.com"
                      className="text-forest-400 hover:underline"
                    >
                      info@bayerwald-it.com
                    </a>
                  </p>
                </div>
              </div>

              {/* 11. Beschwerderecht */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  11. Beschwerderecht
                </h2>
                <div className="text-text-secondary">
                  <p>
                    Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer Daten
                    gegen das Datenschutzrecht verstößt, haben Sie das Recht,
                    sich bei einer Aufsichtsbehörde zu beschweren (Art. 77
                    DSGVO). Die zuständige Aufsichtsbehörde ist:
                  </p>
                  <div className="mt-4 p-4 bg-bg-card rounded-lg border border-forest-900/30">
                    <p className="font-semibold text-text-primary">
                      Bayerisches Landesamt für Datenschutzaufsicht (BayLDA)
                    </p>
                    <p>Promenade 18</p>
                    <p>91522 Ansbach</p>
                  </div>
                </div>
              </div>

              {/* Stand */}
              <div className="pt-8 border-t border-forest-900/30">
                <p className="text-text-muted text-sm">
                  Stand: Februar 2026
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
