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
      <FAQAnswerPanel active={active} setActive={setActive} faqs={faqs} />
    </motion.div>
  );
}
