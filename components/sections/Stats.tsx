"use client";

import { motion } from "framer-motion";

const stats = [
  {
    num: "120+",
    label: "Projects Delivered",
    desc: "Across branding, web, and motion",
  },
  {
    num: "98%",
    label: "Client Satisfaction",
    desc: "Based on post-project surveys",
  },
  {
    num: "5★",
    label: "Average Review",
    desc: "On Upwork and direct clients",
  },
];

const statVariant = {
  hidden: { opacity: 0, x: -20, filter: "blur(4px)" },
  show: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 1.1, ease: [0.25, 0.1, 0.25, 1] } as const,
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.18, delayChildren: 0.05 },
  },
};

export default function Stats() {
  return (
    <section className="bg-stats-bg px-6 py-8 md:py-6">
      <motion.div
        className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {stats.map((s) => (
          <motion.div
            key={s.label}
            variants={statVariant}
            className="border-t border-white/10 pt-6 first:border-t-0 first:pt-0 md:border-t-0 md:pt-0 md:border-l-2 md:pl-6 md:first:pl-0 md:first:border-l-0 text-center md:text-left"
          >
            <div className="mb-1 text-2xl md:text-3xl font-black text-bg">
              {s.num}
            </div>
            <div className="mb-0.5 text-sm font-bold text-bg opacity-80">
              {s.label}
            </div>
            <div className="text-xs text-text-muted">{s.desc}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
