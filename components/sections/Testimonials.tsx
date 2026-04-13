"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const testimonials = [
  {
    quote:
      "Nova Studio completely transformed how our brand shows up online. The results were immediate — more inquiries, better conversions, stronger positioning in a crowded market.",
    name: "Adam Khalil",
    role: "CEO, Strive Digital",
    initials: "AK",
    color: "#BF0413",
    metric: "+240%",
    metricLabel: "Traffic growth",
  },
  {
    quote:
      "Delivered ahead of schedule and the quality exceeded everything we expected. Our bounce rate was cut in half within weeks of launch.",
    name: "Sara Lennox",
    role: "Founder, Lumio Agency",
    initials: "SL",
    color: "#403A2E",
    metric: "−52%",
    metricLabel: "Bounce rate",
  },
  {
    quote:
      "The motion work for our launch campaign was unlike anything we'd seen. Clients keep asking who made it. Worth every penny.",
    name: "Tom Wright",
    role: "CMO, Nexus Studio",
    initials: "TW",
    color: "#1A1612",
    metric: "3×",
    metricLabel: "Engagement",
  },
];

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

export default function Testimonials() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-bg-card px-6 py-24"
    >

      <motion.div
        className="pointer-events-none absolute inset-0 z-10 bg-bg-card"
        animate={{
          opacity: hovered !== null ? 0.55 : 0,
          backdropFilter: hovered !== null ? "blur(6px)" : "blur(0px)",
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      />

      <div className="mx-auto max-w-6xl">

        <motion.div
          className="mb-16"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.p
            variants={fadeIn}
            className="mb-3 text-xs font-black uppercase tracking-widest text-accent"
          >
            Testimonials
          </motion.p>
          <motion.h2 variants={fadeIn} className="text-5xl text-text-primary">
            Clients who trust us.
          </motion.h2>
        </motion.div>


        <div className="flex flex-col gap-6 md:flex-row md:items-stretch">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="relative z-20 flex flex-1 cursor-pointer flex-col gap-3 rounded-2xl border border-border bg-bg p-6"
              initial={{ opacity: 0, y: 24, filter: "blur(5px)" }}
              whileInView={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: {
                  duration: 1,
                  delay: i * 0.15,
                  ease: [0.25, 0.1, 0.25, 1],
                },
              }}
              viewport={{ once: true, amount: 0.2 }}
              animate={{
                scale: hovered === i ? 1.06 : hovered !== null ? 0.96 : 1,
                filter:
                  hovered !== null && hovered !== i ? "blur(3px)" : "blur(0px)",
                zIndex: hovered === i ? 30 : 20,
                boxShadow:
                  hovered === i
                    ? "0 32px 64px rgba(191,4,19,0.18), 0 8px 24px rgba(0,0,0,0.08)"
                    : "0 0px 0px rgba(0,0,0,0)",
                borderColor: hovered === i ? "#BF0413" : "rgba(217,200,176,1)",
              }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              onHoverStart={() => setHovered(i)}
              onHoverEnd={() => setHovered(null)}
            >

              <div className="text-xs font-bold tracking-widest text-accent">
                ★★★★★
              </div>


              <div
                className="font-serif text-4xl leading-none text-accent"
                style={{ opacity: 0.25 }}
              >
                "
              </div>


              <p className="flex-1 text-base italic leading-relaxed text-text-secondary">
                {t.quote}
              </p>


              <div className="flex items-center gap-3 rounded-xl border border-[rgba(191,4,19,0.2)] bg-[rgba(191,4,19,0.05)] px-4 py-2.5">
                <div className="text-xl font-black text-accent">{t.metric}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-text-muted">
                  {t.metricLabel}
                </div>
              </div>


              <div className="flex items-center gap-3 border-t border-border pt-5">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-black text-white"
                  style={{ background: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="font-bold text-text-primary">{t.name}</div>
                  <div className="text-xs text-text-muted">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
