"use client";

import { motion } from "framer-motion";
import { headerFade, headerStagger } from "./variants";

export default function ServicesHeader() {
  return (
    <motion.div
      className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
      variants={headerStagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div>
        <motion.div
          variants={headerFade}
          className="flex items-center gap-3 mb-3"
        >
          <span className="text-xs font-black uppercase tracking-widest text-accent">
            What We Do
          </span>
        </motion.div>
        <motion.h2
          variants={headerFade}
          className="font-serif text-5xl text-text-primary"
        >
          Services built
          <br />
          for growth.
        </motion.h2>
      </div>
      <motion.p variants={headerFade} className="max-w-xs text-text-secondary">
        Every service is designed to move the needle — not just look good.
      </motion.p>
    </motion.div>
  );
}
