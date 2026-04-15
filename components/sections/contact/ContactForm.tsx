"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ContactSuccess from "./ContactSuccess";
import { fadeIn, stagger, fieldVariant } from "./variants";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", "8c9c6096-c29b-4d00-aee7-ebcc6dbfa9ba");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });

      const json = await res.json();

      if (json.success) {
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1.1, ease: [0.25, 0.1, 0.25, 1] }}
      viewport={{ once: true, amount: 0.2 }}
      className="relative min-h-[420px] rounded-2xl border border-border bg-bg-card p-5 md:p-8 shadow-xl shadow-[rgba(191,4,19,0.06)]"
    >
      <div className="absolute left-0 right-0 top-0 h-[3px] rounded-t-2xl bg-accent" />

      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-5"
            onSubmit={handleSubmit}
          >
            <motion.p
              variants={fadeIn}
              className="mb-1 text-xs font-black uppercase tracking-widest text-accent"
            >
              Send us a message
            </motion.p>

            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 gap-5 sm:grid-cols-2"
            >
              <motion.div variants={fieldVariant}>
                <label className="mb-2 block text-xs font-black uppercase tracking-widest text-text-muted">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Mostafa Rawhy"
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused(null)}
                  className="w-full rounded-xl border bg-input-bg px-4 py-3.5 text-sm text-text-primary outline-none transition-all duration-300"
                  style={{
                    borderColor: focused === "name" ? "#BF0413" : "#D9C8B0",
                    boxShadow:
                      focused === "name"
                        ? "0 0 0 3px rgba(191,4,19,0.1)"
                        : "none",
                  }}
                />
              </motion.div>

              <motion.div variants={fieldVariant}>
                <label className="mb-2 block text-xs font-black uppercase tracking-widest text-text-muted">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  className="w-full rounded-xl border bg-input-bg px-4 py-3.5 text-sm text-text-primary outline-none transition-all duration-300"
                  style={{
                    borderColor: focused === "email" ? "#BF0413" : "#D9C8B0",
                    boxShadow:
                      focused === "email"
                        ? "0 0 0 3px rgba(191,4,19,0.1)"
                        : "none",
                  }}
                />
              </motion.div>
            </motion.div>

            <motion.div variants={fieldVariant}>
              <label className="mb-2 block text-xs font-black uppercase tracking-widest text-text-muted">
                Tell Us About Your Project
              </label>
              <textarea
                rows={4}
                name="message"
                required
                placeholder="We need a new brand identity and website..."
                onFocus={() => setFocused("project")}
                onBlur={() => setFocused(null)}
                className="w-full rounded-xl border bg-input-bg px-4 py-3.5 text-sm text-text-primary outline-none transition-all duration-300"
                style={{
                  borderColor: focused === "project" ? "#BF0413" : "#D9C8B0",
                  boxShadow:
                    focused === "project"
                      ? "0 0 0 3px rgba(191,4,19,0.1)"
                      : "none",
                  resize: "none",
                }}
              />
            </motion.div>

            {error && <p className="text-xs font-black text-accent">{error}</p>}

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-4 text-sm font-black text-white shadow-lg shadow-[rgba(191,4,19,0.25)] transition-all hover:opacity-90 disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send a Message"}
              {!loading && (
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  →
                </motion.span>
              )}
            </motion.button>
          </motion.form>
        ) : (
          <ContactSuccess onReset={() => setSubmitted(false)} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
