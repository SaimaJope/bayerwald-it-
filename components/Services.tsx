import {
  Headphones,
  Monitor,
  Lightbulb,
  Award,
  Network,
  ShieldCheck,
} from "lucide-react";

const services = [
  {
    icon: Headphones,
    title: "IT-Support",
    description:
      "Schnelle Problemlösung per Fernwartung oder vor Ort. Wir sind für Sie da, wenn es darauf ankommt.",
  },
  {
    icon: Monitor,
    title: "Systeme & Wartung",
    description:
      "Einrichtung und Betreuung von Arbeitsplätzen, Servern und Spezialsoftware. Updates und Pflege inklusive.",
  },
  {
    icon: Lightbulb,
    title: "IT-Beratung",
    description:
      "Unabhängige Beratung zu Strategie, Tools, Prozessen und Architektur. Gemeinsam finden wir die beste Lösung.",
  },
  {
    icon: Award,
    title: "TISAX-Zertifizierung",
    description:
      "Unterstützung bei TISAX-Compliance: Maßnahmenplan, Umsetzung, Dokumentation und Audit-Vorbereitung.",
  },
  {
    icon: Network,
    title: "Netzwerk & Infrastruktur",
    description:
      "LAN/WLAN, Standortvernetzung, VPN und Segmentierung. Sichere und performante Netzwerke.",
  },
  {
    icon: ShieldCheck,
    title: "IT-Sicherheit & Backup",
    description:
      "Schutz vor Angriffen, Patch-Management, Endpoint-Security und getestete Backup-Strategien.",
  },
];

export function Services() {
  return (
    <section className="py-20 sm:py-24 bg-gray-50" id="services">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-accent text-sm font-semibold uppercase tracking-wider mb-3">
            Unsere Leistungen
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
            Alles aus einer Hand
          </h2>
          <p className="text-gray-500">
            Von der täglichen Unterstützung bis zur strategischen Beratung –
            wir begleiten Sie bei allen IT-Themen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8"
            >
              <service.icon size={24} className="text-accent mb-4" />
              <h3 className="text-lg font-bold text-navy mb-2">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
