"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Award,
  Target,
  Users,
  Clock,
  FileCheck,
} from "lucide-react";
import { CTA } from "@/components/CTA";

const values = [
  {
    icon: Target,
    title: "Nachhaltige Lösungen",
    description:
      "Wir setzen auf durchdachte Konzepte statt schneller Fixes. Strukturierte Planung und klare Dokumentation sind unser Standard.",
  },
  {
    icon: Users,
    title: "Persönliche Betreuung",
    description:
      "Bei uns sprechen Sie direkt mit den Machern. Kein Callcenter, keine Warteschleifen – echte Ansprechpartner.",
  },
  {
    icon: Clock,
    title: "Kostenbewusst",
    description:
      "Wir vermeiden überflüssige Komplexität und finden praktische Lösungen, die zu Ihrem Budget passen.",
  },
  {
    icon: FileCheck,
    title: "Transparente Kommunikation",
    description:
      "Klare Sprache, ehrliche Einschätzungen und nachvollziehbare Empfehlungen. Ohne IT-Fachchinesisch.",
  },
];

const qualifications = [
  "Fachinformatiker für Systemintegration",
  "TISAX-Zertifizierung (Version 6.02) – ohne Abweichungen",
  "Langjährige Erfahrung in mittelständischen Unternehmen",
  "Head of IT bei Fertigungsunternehmen in der Region Passau",
  "Aufbau kompletter IT-Strukturen von Grund auf",
  "Remote-Support für Kunden deutschlandweit",
];

export function UeberUnsContent() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-bg-darkest relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/30 to-transparent" />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-forest-600/5 rounded-full blur-[128px]" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl"
          >
            <span className="text-forest-400 text-sm font-medium uppercase tracking-wider mb-4 block">
              Über uns
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6 leading-tight">
              IT-Expertise aus dem{" "}
              <span className="gradient-text">Bayerischen Wald</span>
            </h1>
            <p className="text-xl text-text-secondary leading-relaxed max-w-2xl">
              Zwei IT-Profis, ein gemeinsames Ziel: Technologie, die
              funktioniert und Ihr Unternehmen wirklich weiterbringt.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-24 bg-bg-dark relative">
        <div className="absolute inset-0 bg-grid opacity-30" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Story */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-text-primary mb-6">
                Unsere Geschichte
              </h2>
              <div className="space-y-4 text-text-secondary leading-relaxed">
                <p>
                  Bayerwald IT-Solutions wurde von{" "}
                  <strong className="text-text-primary">Sandro Winkels</strong>{" "}
                  und <strong className="text-text-primary">Felix Segl</strong>{" "}
                  gegründet – zwei IT-Fachleute aus Niederbayern, die seit
                  Jahren zusammenarbeiten.
                </p>
                <p>
                  Sandro war schnell vom Mitarbeiter zum Leiter IT in einem
                  mittelständischen Fertigungsunternehmen in der Region Passau
                  aufgestiegen. Seine Aufgaben umfassten den Aufbau von
                  IT-Strukturen, strategische Entscheidungen, die Umsetzung von
                  Projekten und den stabilen Betrieb auch in kritischen
                  Situationen.
                </p>
                <p>
                  Gemeinsam haben wir erfolgreich eine TISAX-Zertifizierung
                  (Version 6.02) mit vollständiger praktischer und
                  organisatorischer Integration umgesetzt –{" "}
                  <strong className="text-forest-400">ohne Abweichungen</strong>
                  .
                </p>
              </div>
            </motion.div>

            {/* Qualifications */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-text-primary mb-6">
                Qualifikationen
              </h2>
              <ul className="space-y-4">
                {qualifications.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={20}
                      className="text-forest-400 shrink-0 mt-0.5"
                    />
                    <span className="text-text-secondary">{item}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 p-6 bg-bg-card rounded-2xl border border-forest-800/50">
                <div className="flex items-center gap-3 mb-3">
                  <Award size={24} className="text-forest-400" />
                  <span className="font-semibold text-text-primary">
                    TISAX zertifiziert
                  </span>
                </div>
                <p className="text-text-muted text-sm">
                  Version 6.02 – erfolgreich abgeschlossen ohne jegliche
                  Abweichungen
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-bg-darkest">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-forest-400 text-sm font-medium uppercase tracking-wider mb-4 block">
              Unsere Werte
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-6">
              Was uns antreibt
            </h2>
            <p className="text-text-secondary text-lg">
              Wir glauben an nachhaltige IT-Lösungen, klare Kommunikation und
              echte Partnerschaft mit unseren Kunden.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 bg-bg-card rounded-2xl border border-forest-900/30 hover:border-forest-700/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-forest-900/30 flex items-center justify-center mb-6">
                  <value.icon size={24} className="text-forest-400" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-3">
                  {value.title}
                </h3>
                <p className="text-text-muted leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Market */}
      <section className="py-24 bg-bg-dark">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-6">
              Für wen wir arbeiten
            </h2>
            <p className="text-text-secondary text-lg mb-8 leading-relaxed">
              Wir betreuen kleine Unternehmen, Freiberufler und Privatpersonen –
              hauptsächlich in Niederbayern, aber auch per Remote-Support
              deutschlandweit. Unser Fokus liegt auf persönlicher Betreuung und
              Lösungen, die wirklich passen.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                "Kleine Unternehmen",
                "Selbstständige",
                "Freiberufler",
                "Privatpersonen",
              ].map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 bg-bg-card rounded-lg text-text-secondary border border-forest-900/30"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <CTA />
    </>
  );
}
