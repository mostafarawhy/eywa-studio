"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import LoginModal from "@/components/ui/LoginModal";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <motion.nav
        className="sticky top-0 z-50 border-b border-border bg-[rgba(245,240,232,0.88)] backdrop-blur-md"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-[15px] font-black tracking-tight text-text-primary"
          >
            Nova<span className="text-accent">.</span>
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="#services"
              className="text-sm text-text-muted transition-colors hover:text-text-primary"
            >
              Services
            </Link>
            <Link
              href="#about"
              className="text-sm text-text-muted transition-colors hover:text-text-primary"
            >
              About
            </Link>
            <Link
              href="#testimonials"
              className="text-sm text-text-muted transition-colors hover:text-text-primary"
            >
              Work
            </Link>
            <Link
              href="#contact"
              className="text-sm text-text-muted transition-colors hover:text-text-primary"
            >
              Contact
            </Link>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={() => setLoginOpen(true)}
              className="rounded-xl border border-border px-5 py-2.5 text-sm font-bold text-text-secondary transition-all hover:border-accent hover:text-accent"
            >
              Login
            </button>
            <a
              href="#contact"
              className="rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[rgba(191,4,19,0.2)] transition-all hover:opacity-90"
            >
              Start a Project
            </a>
          </div>
          <button
            className="flex flex-col gap-1.5 md:hidden"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <span
              className="block h-0.5 w-5 bg-text-primary transition-all duration-300"
              style={{
                transform: isOpen
                  ? "rotate(45deg) translateY(3px)"
                  : "none",
              }}
            />
            <span
              className="block h-0.5 w-5 bg-text-primary transition-all duration-300"
              style={{
                transform: isOpen
                  ? "rotate(-45deg) translateY(-3px)"
                  : "none",
              }}
            />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-10 bg-[rgba(245,240,232,0.97)] backdrop-blur-md"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <a
              href="#services"
              className="text-3xl font-black text-text-primary transition-colors hover:text-accent"
              onClick={() => setIsOpen(false)}
            >
              Services
            </a>
            <a
              href="#about"
              className="text-3xl font-black text-text-primary transition-colors hover:text-accent"
              onClick={() => setIsOpen(false)}
            >
              About
            </a>
            <a
              href="#testimonials"
              className="text-3xl font-black text-text-primary transition-colors hover:text-accent"
              onClick={() => setIsOpen(false)}
            >
              Work
            </a>
            <a
              href="#contact"
              className="text-3xl font-black text-text-primary transition-colors hover:text-accent"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>
            <button
              onClick={() => { setLoginOpen(true); setIsOpen(false); }}
              className="rounded-xl border border-border px-8 py-3 text-sm font-bold text-text-secondary transition-all hover:border-accent hover:text-accent"
            >
              Login
            </button>
            <a
              href="#contact"
              className="rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[rgba(191,4,19,0.2)] transition-all hover:opacity-90"
              onClick={() => setIsOpen(false)}
            >
              Start a Project
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}
