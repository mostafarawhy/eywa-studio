"use client";

import { motion, AnimatePresence } from "framer-motion";

import { fadeIn } from "./variants";
import type { FAQ } from "@/sanity/types";

interface Props {
  active: number;
  setActive: (i: number) => void;
  faqs: FAQ[];
}

export default function FAQAnswerPanel({ active, setActive, faqs }: Props) {
  return (
    <motion.div
      variants={fadeIn}
      className="relative flex flex-col justify-between rounded-2xl border border-border bg-bg-card p-8 md:p-10 h-[368px]"
    >
      <div className="absolute left-0 right-0 top-0 h-[3px] rounded-t-2xl bg-accent" />

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
          transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col gap-6"
        >
          <span className="text-xs font-black uppercase tracking-widest text-accent">
            {faqs[active].num} / {faqs.length.toString().padStart(2, "0")}
          </span>

          <h3 className="text-2xl font-black leading-snug text-text-primary">
            {faqs[active].question}
          </h3>

          <div className="h-px w-12 bg-accent opacity-40" />

          <p className="text-base leading-relaxed text-text-secondary overflow-y-auto">
            {faqs[active].answer}
          </p>
        </motion.div>
      </AnimatePresence>

      <button
        onClick={() => setActive((active + 1) % faqs.length)}
        className="mt-8 flex items-center gap-2 text-xs font-bold text-text-muted transition-colors duration-300 hover:text-accent"
      >
        Next question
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
      </button>
    </motion.div>
  );
}
