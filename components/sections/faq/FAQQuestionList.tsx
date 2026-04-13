"use client";

import { motion } from "framer-motion";
import { faqs } from "./data";
import { fadeIn } from "./variants";

interface Props {
  active: number;
  setActive: (i: number) => void;
}

export default function FAQQuestionList({ active, setActive }: Props) {
  return (
    <motion.div variants={fadeIn} className="flex flex-col">
      {faqs.map((f, i) => (
        <button
          key={f.q}
          onClick={() => setActive(i)}
          className={`group flex items-start gap-5 border-b py-5 text-left transition-all duration-300 first:border-t ${
            active === i ? "border-[rgba(191,4,19,0.2)]" : "border-border"
          }`}
        >
          <span
            className={`mt-0.5 text-xs font-black tabular-nums transition-colors duration-300 ${
              active === i ? "text-accent" : "text-text-muted"
            }`}
          >
            {f.num}
          </span>
          <div className="flex flex-1 items-center justify-between gap-4">
            <h3
              className={`text-base font-bold transition-colors duration-300 ${
                active === i
                  ? "text-accent"
                  : "text-text-primary group-hover:text-accent"
              }`}
            >
              {f.q}
            </h3>
            <motion.span
              animate={{ rotate: active === i ? 45 : 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className={`text-xl font-light transition-colors duration-300 ${
                active === i ? "text-accent" : "text-text-muted"
              }`}
            >
              +
            </motion.span>
          </div>
        </button>
      ))}
    </motion.div>
  );
}
