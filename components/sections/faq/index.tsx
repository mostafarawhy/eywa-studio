"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import FAQHeader from "./FAQHeader";
import FAQQuestionList from "./FAQQuestionList";
import FAQAnswerPanel from "./FAQAnswerPanel";
import { stagger } from "./variants";

export default function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-bg px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <FAQHeader />

        <motion.div
          className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <FAQQuestionList active={active} setActive={setActive} />
          <FAQAnswerPanel active={active} setActive={setActive} />
        </motion.div>
      </div>
    </section>
  );
}
