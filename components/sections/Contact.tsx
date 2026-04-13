"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.1, ease: [0.25, 0.1, 0.25, 1] } as const,
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
};

const fieldVariant = {
  hidden: { opacity: 0, x: 24, filter: "blur(4px)" },
  show: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } as const,
  },
};

const trustItems = [
  { icon: "✉", text: "hello@novastudio.co" },
  { icon: "⚡", text: "Response within 24 hours" },
  { icon: "★", text: "5★ rated on Upwork" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  return (
    <section id="contact" className="bg-bg-card px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-start gap-16 md:grid-cols-2">

          <motion.div
            className="pt-4"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p
              variants={fadeIn}
              className="mb-3 text-xs font-black uppercase tracking-widest text-accent"
            >
              Get In Touch
            </motion.p>
            <motion.h2
              variants={fadeIn}
              className="mb-6 text-5xl text-text-primary"
            >
              Let's build
              <br />
              something great.
            </motion.h2>
            <motion.p
              variants={fadeIn}
              className="mb-8 text-lg text-text-secondary"
            >
              Create your account and tell us about your project. We'll get back
              to you within 24 hours — then you can track everything from your
              dashboard.
            </motion.p>

            <motion.div variants={stagger} className="flex flex-col gap-4">
              {trustItems.map((item) => (
                <motion.div
                  key={item.text}
                  variants={fadeIn}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(191,4,19,0.08)]">
                    <span className="text-sm text-accent">{item.icon}</span>
                  </div>
                  <span className="text-sm text-text-secondary">
                    {item.text}
                  </span>
                </motion.div>
              ))}
            </motion.div>


            <motion.div
              variants={fadeIn}
              className="mt-10 rounded-2xl border border-[rgba(191,4,19,0.2)] bg-[rgba(191,4,19,0.04)] p-5"
            >
              <p className="mb-1 text-xs font-black uppercase tracking-widest text-accent">
                Client Portal
              </p>
              <p className="text-sm text-text-secondary">
                After submitting you'll get access to your personal dashboard —
                track project status, messages, deliverables, and invoices all
                in one place.
              </p>
            </motion.div>
          </motion.div>


          <motion.div
            initial={{ opacity: 0, x: 40, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true, amount: 0.2 }}
            className="relative rounded-2xl border border-border bg-bg-card p-8 shadow-xl shadow-[rgba(191,4,19,0.06)]"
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
                          borderColor:
                            focused === "name" ? "#BF0413" : "#D9C8B0",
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
                          borderColor:
                            focused === "email" ? "#BF0413" : "#D9C8B0",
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
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95, filter: "blur(4px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                  className="flex flex-col items-center gap-6 py-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-[rgba(191,4,19,0.1)]"
                  >
                    <span className="text-2xl text-accent">✓</span>
                  </motion.div>
                  <div>
                    <h3 className="mb-2 text-2xl font-black text-text-primary">
                      You're in.
                    </h3>
                    <p className="text-text-secondary">
                      Account created. We'll review your project brief and reach
                      out within 24 hours. Check your dashboard for updates.
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSubmitted(false)}
                    className="rounded-xl bg-accent px-8 py-3 text-sm font-black text-white shadow-lg shadow-[rgba(191,4,19,0.25)]"
                  >
                    Go to Dashboard →
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
