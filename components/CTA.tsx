import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20 sm:py-24 bg-navy">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Bereit für bessere IT?
          </h2>
          <p className="text-gray-400 mb-8">
            Lassen Sie uns gemeinsam herausfinden, wie wir Ihre IT-Infrastruktur
            optimieren können. Unverbindlich und kostenlos.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white px-6 py-2.5 rounded text-sm font-semibold transition-colors"
            >
              Kontakt aufnehmen
              <ArrowRight size={16} />
            </Link>
            <a
              href="mailto:info@bayerwald-it.com"
              className="inline-flex items-center justify-center border border-white/20 text-white/70 hover:text-white hover:border-white/40 px-6 py-2.5 rounded text-sm font-medium transition-colors"
            >
              info@bayerwald-it.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
