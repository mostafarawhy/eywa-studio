"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ContactSuccess from "./ContactSuccess";
import ContactFields from "./ContactFields";
import { fadeIn } from "./variants";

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

            <ContactFields
              focused={focused}
              setFocused={setFocused}
              loading={loading}
              error={error}
            />
          </motion.form>
        ) : (
          <ContactSuccess onReset={() => setSubmitted(false)} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
