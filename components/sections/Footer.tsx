"use client";

import { motion } from "framer-motion";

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
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

export default function Footer() {
  return (
    <motion.footer
      className="border-t border-border bg-footer-bg px-6 py-6 md:py-8"
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="mx-auto flex flex-col gap-3 items-center text-center md:flex-row md:text-left md:justify-between max-w-6xl">
        <motion.div
          variants={fadeIn}
          className="text-sm font-black text-text-primary"
        >
          Nova<span className="text-accent">.</span>
        </motion.div>
        <motion.p variants={fadeIn} className="text-xs text-text-muted">
          © 2025 Nova Studio. All rights reserved.
        </motion.p>
      </div>
    </motion.footer>
  );
}
