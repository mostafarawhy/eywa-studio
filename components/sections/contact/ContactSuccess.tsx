"use client";

import { motion } from "framer-motion";

interface Props {
  onReset: () => void;
}

export default function ContactSuccess({ onReset }: Props) {
  return (
    <motion.div
      key="success"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className="flex flex-col items-center gap-6 py-12 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-[rgba(191,4,19,0.1)]"
      >
        <span className="text-2xl text-accent">✓</span>
      </motion.div>
      <div>
        <h3 className="mb-2 text-2xl font-black text-text-primary">
          Message sent.
        </h3>
        <p className="text-text-secondary">
          We&apos;ll review your project brief and reach out within 24 hours.
        </p>
      </div>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onReset}
        className="rounded-xl bg-accent px-8 py-3 text-sm font-black text-white shadow-lg shadow-[rgba(191,4,19,0.25)]"
      >
        Send another →
      </motion.button>
    </motion.div>
  );
}
