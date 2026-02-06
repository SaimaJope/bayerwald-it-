import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy border-t border-white/5 text-gray-400">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="relative w-8 h-8">
                <Image
                  src="/Bayerwald_logo.png"
                  alt="Bayerwald IT-Solutions"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold leading-tight text-sm">Bayerwald</span>
                <span className="text-accent text-[10px] font-semibold leading-tight">IT-Solutions</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed">
              Ihr IT-Partner aus dem Bayerischen Wald.
            </p>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/ueber-uns" className="hover:text-white transition-colors">Über uns</Link></li>
              <li><Link href="/#services" className="hover:text-white transition-colors">Leistungen</Link></li>
              <li><Link href="/kontakt" className="hover:text-white transition-colors">Kontakt</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Rechtliches</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/impressum" className="hover:text-white transition-colors">Impressum</Link></li>
              <li><Link href="/datenschutz" className="hover:text-white transition-colors">Datenschutz</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Kontakt</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={14} className="text-accent mt-0.5 shrink-0" />
                <span>Bayerwaldblick 29<br />94116 Hutthurm</span>
              </li>
              <li>
                <a href="mailto:info@bayerwald-it.com" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Mail size={14} className="text-accent shrink-0" />
                  info@bayerwald-it.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Felix Segl & Sandro Winkels GbR. Alle Rechte vorbehalten.</p>
          <p>USt-IdNr.: DE458156856</p>
        </div>
      </div>
    </footer>
  );
}
