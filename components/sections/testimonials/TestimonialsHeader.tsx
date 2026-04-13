"use client";

import { motion } from "framer-motion";
import { fadeIn, stagger } from "./variants";

export default function TestimonialsHeader() {
  return (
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
  );
}
