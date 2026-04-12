"use client";

import { motion } from "framer-motion";

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } as const,
  },
};

export default function Marquee() {
  const clients = [
    "Strive Digital",
    "Lumio Agency",
    "Vanta Co.",
    "Nexus Studio",
    "Orbit Media",
    "Acme Corp",
  ];

  return (
    <motion.div
      className="border-y border-border bg-bg-alt px-6 py-6"
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:gap-12">
          <motion.p
            variants={fadeUp}
            className="shrink-0 text-xs font-black uppercase tracking-widest text-text-muted"
          >
            Trusted by
          </motion.p>
          <div className="h-px w-full bg-border md:hidden" />
          <div className="flex flex-wrap items-center justify-center gap-8 md:justify-start">
            {clients.map((client) => (
              <motion.span
                key={client}
                variants={fadeUp}
                className="text-sm font-bold tracking-tight text-text-secondary transition-colors hover:text-accent"
              >
                {client}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
