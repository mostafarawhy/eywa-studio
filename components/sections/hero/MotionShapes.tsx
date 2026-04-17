"use client";

import { motion } from "framer-motion";

export default function MotionShapes() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-2 pointer-events-none">
      <motion.div
        className="w-7 h-7 rounded-full bg-accent"
        animate={{ scale: [1, 1.3, 0.8, 1], x: [0, 8, -4, 0], opacity: [1, 0.7, 1, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="w-5 h-5 bg-bg-alt rounded-sm"
        animate={{ rotate: [0, 45, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
      />
      <motion.div
        className="w-[2px] h-8 bg-text-muted"
        animate={{ scaleY: [1, 0.4, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      />
    </div>
  );
}
