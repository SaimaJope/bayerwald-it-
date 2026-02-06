import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div>
            <p className="text-accent text-sm font-semibold mb-4 uppercase tracking-wider">
              IT-Dienstleister aus Niederbayern
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-navy leading-[1.15] mb-5">
              IT Solutions für
              <br />
              Ihr Unternehmen
            </h1>
            <p className="text-gray-500 text-base mb-8 max-w-md leading-relaxed">
              Betreuung für Unternehmen und Selbstständige rund um das Thema IT –
              von der Einrichtung moderner Arbeitsplätze bis zur laufenden
              Betreuung im Alltag.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-6 py-2.5 rounded text-sm font-semibold transition-colors"
              >
                Kostenlos beraten lassen
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/ueber-uns"
                className="inline-flex items-center gap-2 border border-gray-300 text-navy hover:border-navy px-6 py-2.5 rounded text-sm font-semibold transition-colors"
              >
                Mehr erfahren
              </Link>
            </div>
          </div>

          {/* Right: Info Block */}
          <div className="hidden lg:block">
            <div className="bg-navy rounded-lg p-10">
              <div className="flex justify-center mb-8">
                <div className="relative w-16 h-16">
                  <Image
                    src="/Bayerwald_logo.png"
                    alt="Bayerwald IT"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-6 text-center mb-8">
                <div>
                  <div className="text-2xl font-bold text-white">2</div>
                  <div className="text-xs text-gray-400 mt-1">Gründer</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">100%</div>
                  <div className="text-xs text-gray-400 mt-1">Persönlich</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent">TISAX</div>
                  <div className="text-xs text-gray-400 mt-1">Zertifiziert</div>
                </div>
              </div>
              <div className="border-t border-white/10 pt-6">
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                    Zuverlässig
                  </li>
                  <li className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                    Verständlich
                  </li>
                  <li className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                    Sicher
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
