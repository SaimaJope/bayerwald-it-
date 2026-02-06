"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Clock } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

const contactInfo = [
  {
    icon: Mail,
    title: "E-Mail",
    content: "info@bayerwald-it.com",
    href: "mailto:info@bayerwald-it.com",
  },
  {
    icon: MapPin,
    title: "Adresse",
    content: "Bayerwaldblick 29\n94116 Hutthurm",
    href: null,
  },
  {
    icon: Clock,
    title: "Erreichbarkeit",
    content: "Mo-Fr: 8:00 - 18:00\nSamstag nach Vereinbarung",
    href: null,
  },
];

export function KontaktContent() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-bg-darkest relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/30 to-transparent" />
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-forest-600/5 rounded-full blur-[128px]" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl"
          >
            <span className="text-forest-400 text-sm font-medium uppercase tracking-wider mb-4 block">
              Kontakt
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6 leading-tight">
              Lassen Sie uns{" "}
              <span className="gradient-text">sprechen</span>
            </h1>
            <p className="text-xl text-text-secondary leading-relaxed max-w-2xl">
              Haben Sie Fragen oder möchten Sie ein unverbindliches Gespräch?
              Wir freuen uns auf Ihre Nachricht.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-bg-dark relative">
        <div className="absolute inset-0 bg-grid opacity-30" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2"
            >
              <h2 className="text-2xl font-bold text-text-primary mb-8">
                Kontaktdaten
              </h2>

              <div className="space-y-8">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-forest-900/30 flex items-center justify-center shrink-0">
                      <item.icon size={22} className="text-forest-400" />
                    </div>
                    <div>
                      <h3 className="font-medium text-text-primary mb-1">
                        {item.title}
                      </h3>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-text-muted hover:text-forest-400 transition-colors whitespace-pre-line"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <p className="text-text-muted whitespace-pre-line">
                          {item.content}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Quick info */}
              <div className="mt-12 p-6 bg-bg-card rounded-2xl border border-forest-800/50">
                <h3 className="font-semibold text-text-primary mb-3">
                  Schnelle Antwort garantiert
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  Wir antworten in der Regel innerhalb von 24 Stunden auf Ihre
                  Anfrage. Bei dringenden Anliegen erreichen Sie uns auch
                  telefonisch.
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-3"
            >
              <div className="bg-bg-card rounded-2xl border border-forest-900/30 p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-2">
                  Nachricht senden
                </h2>
                <p className="text-text-muted mb-8">
                  Füllen Sie das Formular aus und wir melden uns bei Ihnen.
                </p>
                <ContactForm />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map or additional info section */}
      <section className="py-16 bg-bg-darkest">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-2xl font-bold text-text-primary mb-4">
              Vor-Ort-Service in der Region
            </h2>
            <p className="text-text-secondary">
              Wir betreuen Kunden hauptsächlich in Niederbayern – Passau,
              Hutthurm und Umgebung. Remote-Support ist deutschlandweit möglich.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
