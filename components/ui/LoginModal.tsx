"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [focused, setFocused] = useState<string | null>(null);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-[rgba(26,22,18,0.55)] backdrop-blur-md"
            onClick={onClose}
          />

          <motion.div
            className="relative z-10 w-full max-w-md rounded-2xl bg-bg-card p-8 shadow-2xl shadow-[rgba(0,0,0,0.2)]"
            initial={{ opacity: 0, scale: 0.88, y: 24, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.95, y: 8, filter: "blur(4px)" }}
            transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute left-0 right-0 top-0 h-[3px] rounded-t-2xl bg-accent" />

            <button
              aria-label="Close"
              onClick={onClose}
              className="absolute right-4 top-4 text-sm font-bold text-text-muted transition-colors hover:text-text-primary"
            >
              ✕
            </button>

            <p className="mb-1 text-xs font-black uppercase tracking-widest text-accent">
              Welcome Back
            </p>
            <h2 className="mb-1 text-2xl font-black text-text-primary">
              Sign in to Nova.
            </h2>
            <p className="mb-6 text-sm text-text-muted">
              Access your client dashboard and project updates.
            </p>
            <div className="mb-6 h-[2px] w-12 bg-accent" />

            <div className="flex flex-col gap-4">
              <div>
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
              </div>

              <div>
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
                    borderColor: focused === "password" ? "#BF0413" : "#D9C8B0",
                    boxShadow:
                      focused === "password"
                        ? "0 0 0 3px rgba(191,4,19,0.1)"
                        : "none",
                  }}
                />
              </div>

              <div className="mt-[-8px] text-right">
                <span className="cursor-pointer text-xs font-bold text-accent hover:underline">
                  Forgot password?
                </span>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-4 text-sm font-black text-white shadow-lg shadow-[rgba(191,4,19,0.25)] transition-all hover:opacity-90"
              >
                Sign In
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

              <p className="mt-2 text-center text-xs text-text-muted">
                Don&apos;t have an account?{" "}
                <span
                  className="cursor-pointer font-bold text-accent hover:underline"
                  onClick={() => {
                    onClose();
                    setTimeout(
                      () =>
                        document
                          .getElementById("contact")
                          ?.scrollIntoView({ behavior: "smooth" }),
                      300,
                    );
                  }}
                >
                  Start a project →
                </span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
