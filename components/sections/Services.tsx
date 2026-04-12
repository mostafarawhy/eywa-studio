"use client";

import { motion } from "framer-motion";

const services = [
  {
    num: "01",
    title: "Brand Identity",
    desc: "Logo, color systems, typography, and brand guidelines that make you instantly recognizable.",
    tag: "Strategy + Design",
  },
  {
    num: "02",
    title: "Web Design & Development",
    desc: "Responsive, fast, and conversion-focused websites built on modern stacks.",
    tag: "Design + Dev",
  },
  {
    num: "03",
    title: "Motion Design",
    desc: "Animations, explainer videos, and micro-interactions that bring your brand to life.",
    tag: "Animation",
  },
  {
    num: "04",
    title: "Digital Strategy",
    desc: "Data-driven roadmaps for positioning, growth, and digital presence.",
    tag: "Consulting",
  },
];

const headerFade = {
  hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.1, ease: [0.25, 0.1, 0.25, 1] } as const,
  },
};

const headerStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const rowVariant = {
  hidden: { opacity: 0, x: 60, filter: "blur(6px)" },
  show: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] } as const,
  },
};

const rowStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.05 } },
};

export default function Services() {
  return (
    <section id="services" className="bg-bg px-6 py-24">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
          variants={headerStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div>
            <motion.p
              variants={headerFade}
              className="mb-3 text-xs font-black uppercase tracking-widest text-accent"
            >
              What We Do
            </motion.p>
            <motion.h2
              variants={headerFade}
              className="text-5xl text-text-primary"
            >
              Services built
              <br />
              for growth.
            </motion.h2>
          </div>
          <motion.p
            variants={headerFade}
            className="max-w-xs text-text-secondary"
          >
            Every service is designed to move the needle — not just look good.
          </motion.p>
        </motion.div>

        {/* Rows */}
        <motion.div
          className="divide-y divide-[rgba(191,4,19,0.15)]"
          variants={rowStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((s) => (
            <motion.div
              key={s.num}
              variants={rowVariant}
              className="group flex cursor-pointer items-center gap-8 py-8 transition-all duration-300 hover:pl-2"
            >
              <span className="min-w-[40px] text-sm font-black text-[rgba(191,4,19,0.3)] transition-colors duration-300 group-hover:text-accent">
                {s.num}
              </span>
              <div className="flex-1">
                <h3 className="mb-1.5 text-2xl font-black text-text-primary transition-colors duration-300 group-hover:text-accent">
                  {s.title}
                </h3>
                <p className="text-text-secondary">{s.desc}</p>
              </div>
              <span className="hidden rounded-full border border-[rgba(191,4,19,0.25)] bg-[rgba(191,4,19,0.06)] px-3 py-1 text-xs font-bold text-accent md:block">
                {s.tag}
              </span>
              <span className="text-xl text-[rgba(191,4,19,0.3)] transition-all duration-300 group-hover:translate-x-2 group-hover:text-accent">
                →
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
