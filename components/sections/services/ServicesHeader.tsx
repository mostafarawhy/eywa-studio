"use client";

import { motion } from "framer-motion";
import { headerFade, headerStagger } from "./variants";

export default function ServicesHeader() {
  return (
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
  );
}
