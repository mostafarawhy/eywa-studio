"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        className={`sticky top-0 z-50 border-b border-border bg-[rgba(245,240,232,0.88)] backdrop-blur-md ${scrolled ? "py-2.5" : "py-4"}`}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
          <Link
            href="/"
            className="text-[15px] font-black tracking-tight text-text-primary"
          >
            Eywa<span className="text-accent">.</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-[11px] uppercase tracking-[0.12em] text-text-muted transition-colors hover:text-text-primary"
              >
                <span className="relative">
                  {link.label}
                  <span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
                </span>
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[rgba(191,4,19,0.2)] transition-all hover:opacity-90 md:flex"
          >
            Start a Project
          </a>

          <button
            className="flex flex-col gap-1.5 md:hidden"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <span
              className="block h-0.5 w-5 bg-text-primary transition-all duration-300"
              style={{
                transform: isOpen ? "rotate(45deg) translateY(3px)" : "none",
              }}
            />
            <span
              className="block h-0.5 w-5 bg-text-primary transition-all duration-300"
              style={{
                transform: isOpen ? "rotate(-45deg) translateY(-3px)" : "none",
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
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-3xl font-black text-text-primary transition-colors hover:text-accent"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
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
    </>
  );
}
