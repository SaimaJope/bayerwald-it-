import Link from "next/link";
import { ArrowRight } from "lucide-react";

const highlights = [
  "Fachinformatiker für Systemintegration",
  "Erfolgreiche TISAX-Zertifizierung (V6.02)",
  "Langjährige Erfahrung in Niederbayern",
  "Persönliche Betreuung statt Callcenter",
];

export function AboutPreview() {
  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <p className="text-accent text-sm font-semibold uppercase tracking-wider mb-3">
              Über uns
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-5 leading-tight">
              Zwei IT-Profis aus Niederbayern
            </h2>
            <p className="text-gray-500 text-base mb-6 leading-relaxed">
              Bayerwald IT-Solutions wurde von{" "}
              <strong className="text-navy">Sandro Winkels</strong> und{" "}
              <strong className="text-navy">Felix Segl</strong> gegründet –
              zwei IT-Fachleute aus der Region, die seit Jahren zusammenarbeiten.
              Unser Fokus liegt auf nachhaltigen Lösungen statt schnellen Fixes.
            </p>
            <Link
              href="/ueber-uns"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-5 py-2.5 rounded text-sm font-semibold transition-colors"
            >
              Mehr über uns
              <ArrowRight size={16} />
            </Link>
          </div>

          <div>
            <ul className="space-y-0 divide-y divide-gray-200">
              {highlights.map((highlight, index) => (
                <li key={index} className="flex items-center gap-4 py-5">
                  <span className="text-sm font-bold text-accent w-6">
                    0{index + 1}
                  </span>
                  <span className="text-gray-700 text-sm font-medium">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
