import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum der Bayerwald IT-Solutions – Felix Segl & Sandro Winkels GbR",
};

export default function ImpressumPage() {
  return (
    <section className="pt-32 pb-24 bg-bg-darkest min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold text-text-primary mb-12">
            Impressum
          </h1>

          <div className="prose prose-invert max-w-none">
            <div className="space-y-8">
              {/* Angaben gemäß § 5 DDG */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  Angaben gemäß § 5 DDG
                </h2>
                <div className="text-text-secondary space-y-1">
                  <p className="font-semibold text-text-primary">
                    Felix Segl & Sandro Winkels GbR
                  </p>
                  <p>Bayerwaldblick 29</p>
                  <p>94116 Hutthurm</p>
                  <p>Deutschland</p>
                </div>
              </div>

              {/* Vertreten durch */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  Vertreten durch
                </h2>
                <div className="text-text-secondary">
                  <p>Sandro Winkels</p>
                  <p>Felix Segl</p>
                </div>
              </div>

              {/* Kontakt */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  Kontakt
                </h2>
                <div className="text-text-secondary">
                  <p>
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

              {/* Umsatzsteuer-ID */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  Umsatzsteuer-ID
                </h2>
                <div className="text-text-secondary">
                  <p>
                    Umsatzsteuer-Identifikationsnummer gemäß § 27 a
                    Umsatzsteuergesetz:
                  </p>
                  <p className="font-mono mt-2">DE458156856</p>
                </div>
              </div>

              {/* Streitschlichtung */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  Streitschlichtung
                </h2>
                <div className="text-text-secondary space-y-4">
                  <p>
                    Die Europäische Kommission stellt eine Plattform zur
                    Online-Streitbeilegung (OS) bereit:{" "}
                    <a
                      href="https://ec.europa.eu/consumers/odr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-forest-400 hover:underline"
                    >
                      https://ec.europa.eu/consumers/odr
                    </a>
                  </p>
                  <p>
                    Wir sind nicht bereit oder verpflichtet, an
                    Streitbeilegungsverfahren vor einer
                    Verbraucherschlichtungsstelle teilzunehmen.
                  </p>
                </div>
              </div>

              {/* Haftung für Inhalte */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  Haftung für Inhalte
                </h2>
                <div className="text-text-secondary space-y-4">
                  <p>
                    Als Diensteanbieter sind wir gemäß § 7 Abs.1 DDG für eigene
                    Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
                    verantwortlich. Nach §§ 8 bis 10 DDG sind wir als
                    Diensteanbieter jedoch nicht verpflichtet, übermittelte oder
                    gespeicherte fremde Informationen zu überwachen oder nach
                    Umständen zu forschen, die auf eine rechtswidrige Tätigkeit
                    hinweisen.
                  </p>
                  <p>
                    Verpflichtungen zur Entfernung oder Sperrung der Nutzung von
                    Informationen nach den allgemeinen Gesetzen bleiben hiervon
                    unberührt. Eine diesbezügliche Haftung ist jedoch erst ab
                    dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung
                    möglich. Bei Bekanntwerden von entsprechenden
                    Rechtsverletzungen werden wir diese Inhalte umgehend
                    entfernen.
                  </p>
                </div>
              </div>

              {/* Haftung für Links */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  Haftung für Links
                </h2>
                <div className="text-text-secondary space-y-4">
                  <p>
                    Unser Angebot enthält Links zu externen Websites Dritter,
                    auf deren Inhalte wir keinen Einfluss haben. Deshalb können
                    wir für diese fremden Inhalte auch keine Gewähr übernehmen.
                    Für die Inhalte der verlinkten Seiten ist stets der
                    jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
                  </p>
                  <p>
                    Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung
                    auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte
                    waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine
                    permanente inhaltliche Kontrolle der verlinkten Seiten ist
                    jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung
                    nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen
                    werden wir derartige Links umgehend entfernen.
                  </p>
                </div>
              </div>

              {/* Urheberrecht */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  Urheberrecht
                </h2>
                <div className="text-text-secondary space-y-4">
                  <p>
                    Die durch die Seitenbetreiber erstellten Inhalte und Werke
                    auf diesen Seiten unterliegen dem deutschen Urheberrecht.
                    Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art
                    der Verwertung außerhalb der Grenzen des Urheberrechtes
                    bedürfen der schriftlichen Zustimmung des jeweiligen Autors
                    bzw. Erstellers.
                  </p>
                  <p>
                    Downloads und Kopien dieser Seite sind nur für den privaten,
                    nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte
                    auf dieser Seite nicht vom Betreiber erstellt wurden, werden
                    die Urheberrechte Dritter beachtet. Insbesondere werden
                    Inhalte Dritter als solche gekennzeichnet.
                  </p>
                </div>
              </div>

              {/* Bildnachweise */}
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  Bildnachweise
                </h2>
                <div className="text-text-secondary">
                  <p>
                    Bilder von Unsplash: Andreas Rasmussen, Samule Sun, Linh Le,
                    Copernico, Petr Magera, Crew, Uneebo Office Design.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
