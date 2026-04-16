"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import FAQQuestionList from "./FAQQuestionList";
import FAQAnswerPanel from "./FAQAnswerPanel";
import { stagger } from "./variants";
import { FAQ } from "@/sanity/types";

export default function FAQClient({ faqs }: { faqs: FAQ[] }) {
  const [active, setActive] = useState(0);

  return (
    <motion.div
      className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16"
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <FAQQuestionList active={active} setActive={setActive} faqs={faqs} />

      <div className="flex flex-col gap-4">
        <FAQAnswerPanel active={active} faqs={faqs} />
        <button
          onClick={() => setActive((active + 1) % faqs.length)}
          className="flex items-center gap-2 text-xs font-bold text-text-muted transition-colors duration-300 hover:text-accent"
        >
          Next question
          <motion.span
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            →
          </motion.span>
        </button>
      </div>
    </motion.div>
  );
}
