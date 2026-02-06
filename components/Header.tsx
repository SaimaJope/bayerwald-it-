"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Mail, Phone } from "lucide-react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/#services", label: "Leistungen" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-navy text-white/70 text-xs hidden sm:block">
        <div className="container mx-auto px-6 py-2 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="mailto:info@bayerwald-it.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail size={12} />
              info@bayerwald-it.com
            </a>
            <span className="flex items-center gap-1.5">
              <Phone size={12} />
              Auf Anfrage
            </span>
          </div>
          <span>IT-Dienstleister aus Niederbayern</span>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-10 h-10">
              <Image
                src="/Bayerwald_logo_green.png"
                alt="Bayerwald IT-Solutions"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold text-navy leading-tight">
                Bayerwald
              </span>
              <span className="text-[11px] font-semibold text-accent leading-tight">
                IT-Solutions
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-gray-600 hover:text-navy transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/kontakt"
              className="bg-accent hover:bg-accent-dark text-white px-5 py-2 rounded text-sm font-semibold transition-colors"
            >
              Jetzt anfragen
            </Link>
          </nav>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-navy"
            aria-label="Menü"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <nav className="container mx-auto px-6 py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-gray-600 hover:text-navy py-2.5 text-sm font-medium"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/kontakt"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-accent text-white px-5 py-2.5 rounded text-sm font-semibold text-center mt-2"
              >
                Jetzt anfragen
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
