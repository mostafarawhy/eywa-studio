"use client";

import { motion } from "framer-motion";
import HeroText from "./HeroText";
import BlobCanvas from "./BlobCanvas";

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.13, delayChildren: 0.1 },
  },
};

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden px-6 min-h-[calc(90vh-73px)] flex flex-col justify-center bg-bg"
      style={{
        background:
          "linear-gradient(135deg, #EDE0CC 0%, #F5F0E8 45%, #EDE8DC 100%)",
      }}
    >
      {/* Dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle, #C4AE88 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Crimson orb top right */}
      <motion.div
        className="pointer-events-none absolute -right-40 -top-40 h-[700px] w-[700px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(191,4,19,0.14) 0%, rgba(191,4,19,0.05) 40%, transparent 70%)",
        }}
        animate={{ y: [0, -24, 0], x: [0, 12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Warm orb bottom left */}
      <motion.div
        className="pointer-events-none absolute -bottom-20 -left-20 h-[500px] w-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(64,58,46,0.12) 0%, transparent 65%)",
        }}
        animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Center orb */}
      <motion.div
        className="pointer-events-none absolute right-[15%] top-[30%] h-[400px] w-[400px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(191,4,19,0.06) 0%, transparent 65%)",
        }}
        animate={{ y: [0, 16, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Content grid */}
      <motion.div
        className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <HeroText />
        <div className="hidden lg:flex items-center justify-center">
          <BlobCanvas />
        </div>
      </motion.div>
    </section>
  );
}
