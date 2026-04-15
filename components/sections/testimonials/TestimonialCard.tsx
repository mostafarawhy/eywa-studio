"use client";

import { motion } from "framer-motion";
import type { Testimonial } from "@/sanity/types";

interface Props {
  testimonial: Testimonial;
  hovered: number | null;
  index: number;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

export default function TestimonialCard({
  testimonial: t,
  hovered,
  index: i,
  onHoverStart,
  onHoverEnd,
}: Props) {
  return (
    <motion.div
      className="relative z-20 flex flex-1 cursor-pointer flex-col gap-2 rounded-2xl border border-border bg-bg p-4"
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
        filter: hovered !== null && hovered !== i ? "blur(3px)" : "blur(0px)",
        zIndex: hovered === i ? 30 : 20,
        boxShadow:
          hovered === i
            ? "0 32px 64px rgba(191,4,19,0.18), 0 8px 24px rgba(0,0,0,0.08)"
            : "0 0px 0px rgba(0,0,0,0)",
        borderColor: hovered === i ? "#BF0413" : "rgba(217,200,176,1)",
      }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      onHoverStart={onHoverStart}
      onHoverEnd={onHoverEnd}
    >
      <div className="text-[10px] font-bold tracking-widest text-accent">
        {"★".repeat(t.stars)}
      </div>

      <div
        className="font-serif text-2xl leading-none text-accent"
        style={{ opacity: 0.25 }}
      >
        &quot;
      </div>

      <p className="flex-1 text-sm italic leading-relaxed text-text-secondary">
        {t.quote}
      </p>

      <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
        <div className="flex items-center gap-2">
          <div
            className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-black text-white"
            style={{ background: t.color }}
          >
            {t.initials}
          </div>
          <div>
            <div className="text-sm font-bold text-text-primary">{t.name}</div>
            <div className="text-[10px] text-text-muted">{t.role}</div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 rounded-xl border border-[rgba(191,4,19,0.2)] bg-[rgba(191,4,19,0.05)] px-3 py-2">
          <div className="text-sm font-black text-accent">{t.metric}</div>
          <div className="text-[9px] font-bold uppercase tracking-widest text-text-muted">
            {t.metricLabel}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
