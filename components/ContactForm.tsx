"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

type FormStatus = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    consent: false,
  });
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    // Simulate form submission
    // In production, replace with actual API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus("success");
      setFormData({ name: "", email: "", message: "", consent: false });
    } catch {
      setStatus("error");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-bg-card border border-forest-700/50 rounded-2xl p-8 text-center"
      >
        <div className="w-16 h-16 rounded-full bg-forest-600/20 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={32} className="text-forest-400" />
        </div>
        <h3 className="text-2xl font-semibold text-text-primary mb-3">
          Nachricht gesendet!
        </h3>
        <p className="text-text-muted mb-6">
          Vielen Dank für Ihre Anfrage. Wir melden uns schnellstmöglich bei Ihnen.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-forest-400 hover:text-forest-300 font-medium transition-colors"
        >
          Weitere Nachricht senden
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-text-primary mb-2"
        >
          Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-xl bg-bg-card border border-forest-900/50 text-text-primary placeholder-text-muted focus:border-forest-600 focus:ring-1 focus:ring-forest-600 transition-colors outline-none"
          placeholder="Ihr Name"
        />
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-text-primary mb-2"
        >
          E-Mail *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-xl bg-bg-card border border-forest-900/50 text-text-primary placeholder-text-muted focus:border-forest-600 focus:ring-1 focus:ring-forest-600 transition-colors outline-none"
          placeholder="ihre@email.de"
        />
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-text-primary mb-2"
        >
          Nachricht *
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          className="w-full px-4 py-3 rounded-xl bg-bg-card border border-forest-900/50 text-text-primary placeholder-text-muted focus:border-forest-600 focus:ring-1 focus:ring-forest-600 transition-colors outline-none resize-none"
          placeholder="Wie können wir Ihnen helfen?"
        />
      </div>

      {/* Consent */}
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="consent"
          name="consent"
          checked={formData.consent}
          onChange={handleChange}
          required
          className="mt-1 w-5 h-5 rounded border-forest-900/50 bg-bg-card text-forest-600 focus:ring-forest-600 focus:ring-offset-0 cursor-pointer"
        />
        <label htmlFor="consent" className="text-sm text-text-muted cursor-pointer">
          Ich bin damit einverstanden, dass meine Daten zum Zweck der
          Kontaktaufnahme gespeichert und verarbeitet werden. Weitere
          Informationen finden Sie in unserer{" "}
          <a href="/datenschutz" className="text-forest-400 hover:underline">
            Datenschutzerklärung
          </a>
          . *
        </label>
      </div>

      {/* Error message */}
      {status === "error" && (
        <div className="flex items-center gap-2 text-red-400 text-sm">
          <AlertCircle size={16} />
          <span>
            Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.
          </span>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full inline-flex items-center justify-center gap-2 bg-forest-600 hover:bg-forest-500 disabled:bg-forest-800 disabled:cursor-not-allowed text-white px-8 py-4 rounded-xl text-lg font-medium transition-all duration-200 hover:shadow-xl hover:shadow-forest-600/25"
      >
        {status === "loading" ? (
          <>
            <Loader2 size={20} className="animate-spin" />
            Wird gesendet...
          </>
        ) : (
          <>
            <Send size={20} />
            Nachricht senden
          </>
        )}
      </button>
    </form>
  );
}
