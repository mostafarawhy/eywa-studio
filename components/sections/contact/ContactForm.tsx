"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ContactSuccess from "./ContactSuccess";
import { fadeIn, stagger, fieldVariant } from "./variants";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
      transition={{ duration: 1.1, ease: [0.25, 0.1, 0.25, 1] }}
      viewport={{ once: true, amount: 0.2 }}
      className="relative rounded-2xl border border-border bg-bg-card p-5 md:p-8 shadow-xl shadow-[rgba(191,4,19,0.06)]"
    >
      <div className="absolute left-0 right-0 top-0 h-[3px] rounded-t-2xl bg-accent" />

      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "blur(4px)" }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-5"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <motion.p
              variants={fadeIn}
              className="mb-1 text-xs font-black uppercase tracking-widest text-accent"
            >
              Create your account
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

            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 gap-5 sm:grid-cols-2"
            >
              <motion.div variants={fieldVariant}>
                <label className="mb-2 block text-xs font-black uppercase tracking-widest text-text-muted">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  onFocus={() => setFocused("password")}
                  onBlur={() => setFocused(null)}
                  className="w-full rounded-xl border bg-input-bg px-4 py-3.5 text-sm text-text-primary outline-none transition-all duration-300"
                  style={{
                    borderColor:
                      focused === "password" ? "#BF0413" : "#D9C8B0",
                    boxShadow:
                      focused === "password"
                        ? "0 0 0 3px rgba(191,4,19,0.1)"
                        : "none",
                  }}
                />
              </motion.div>

              <motion.div variants={fieldVariant}>
                <label className="mb-2 block text-xs font-black uppercase tracking-widest text-text-muted">
                  Confirm Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  onFocus={() => setFocused("confirm")}
                  onBlur={() => setFocused(null)}
                  className="w-full rounded-xl border bg-input-bg px-4 py-3.5 text-sm text-text-primary outline-none transition-all duration-300"
                  style={{
                    borderColor:
                      focused === "confirm" ? "#BF0413" : "#D9C8B0",
                    boxShadow:
                      focused === "confirm"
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
                placeholder="We need a new brand identity and website..."
                onFocus={() => setFocused("project")}
                onBlur={() => setFocused(null)}
                className="w-full rounded-xl border bg-input-bg px-4 py-3.5 text-sm text-text-primary outline-none transition-all duration-300"
                style={{
                  borderColor:
                    focused === "project" ? "#BF0413" : "#D9C8B0",
                  boxShadow:
                    focused === "project"
                      ? "0 0 0 3px rgba(191,4,19,0.1)"
                      : "none",
                  resize: "none",
                }}
              />
            </motion.div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-4 text-sm font-black text-white shadow-lg shadow-[rgba(191,4,19,0.25)] transition-all hover:opacity-90"
            >
              Create Account & Send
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
            </motion.button>

            <p className="text-center text-xs text-text-muted">
              Already have an account?{" "}
              <span className="cursor-pointer font-bold text-accent hover:underline">
                Sign in
              </span>
            </p>
          </motion.form>
        ) : (
          <ContactSuccess onReset={() => setSubmitted(false)} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
