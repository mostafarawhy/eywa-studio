"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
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
        <Link
          href="#contact"
          className="rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[rgba(191,4,19,0.2)] transition-all hover:opacity-90"
        >
          Start a Project
        </Link>
      </div>
    </motion.nav>
  );
}
