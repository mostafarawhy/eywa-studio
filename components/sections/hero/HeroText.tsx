"use client";

import { motion } from "framer-motion";

const wordContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const word = {
  hidden: { opacity: 0, y: "110%", clipPath: "inset(0 0 100% 0)" },
  show: {
    opacity: 1,
    y: "0%",
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const fadeIn = {
  hidden: { opacity: 0, y: 12, filter: "blur(3px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.1, ease: [0.25, 0.1, 0.25, 1] } as const,
  },
};

const avatars = [
  { initials: "AK", bg: "#BF0413" },
  { initials: "MR", bg: "#1A1612" },
  { initials: "SL", bg: "#403A2E" },
  { initials: "TW", bg: "#A89880" },
];

export default function HeroText() {
  return (
    <div className="flex flex-col gap-6">
      <motion.div variants={fadeIn} className="flex items-center gap-3">
        <span className="block h-px w-8 bg-accent" />
        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-accent">
          Digital Branding Agency
        </span>
      </motion.div>

      <motion.h1
        variants={wordContainer}
        initial="hidden"
        animate="show"
        className="font-serif max-w-xl text-4xl md:text-5xl lg:text-6xl font-black leading-[1.02] tracking-[-0.04em] text-text-primary"
      >
        {["We", "build"].map((w) => (
          <span
            key={w}
            style={{
              overflow: "hidden",
              display: "inline-block",
              marginRight: "0.25em",
            }}
          >
            <motion.span variants={word} style={{ display: "inline-block" }}>
              {w}
            </motion.span>
          </span>
        ))}
        <br />
        <em
          className="text-accent not-italic"
          style={{ overflow: "hidden", display: "inline-block" }}
        >
          <motion.span variants={word} style={{ display: "inline-block" }}>
            brands
          </motion.span>
        </em>
        <br />
        <span style={{ overflow: "hidden", display: "inline-block" }}>
          <motion.span variants={word} style={{ display: "inline-block" }}>
            that grow.
          </motion.span>
        </span>
      </motion.h1>

      <motion.p
        variants={fadeIn}
        className="max-w-lg text-base md:text-lg leading-relaxed text-text-secondary"
      >
        Strategy, design, and motion for businesses that want to lead their
        market — not follow it.
      </motion.p>

      <motion.div variants={fadeIn} className="flex flex-wrap gap-4">
        <a
          href="#contact"
          className="group flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-[rgba(191,4,19,0.25)] transition-all hover:opacity-90"
        >
          Start a Project
          <span className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </a>
        <a
          href="#services"
          className="flex items-center gap-2 rounded-full border border-border bg-white/70 px-7 py-3.5 text-sm font-bold text-text-secondary backdrop-blur-sm transition-all hover:border-accent hover:text-accent"
        >
          See Our Work
        </a>
      </motion.div>

      <motion.div variants={fadeIn} className="flex items-center gap-4">
        <div className="flex">
          {avatars.map((avatar, i) => (
            <div
              key={avatar.initials}
              className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-bg text-xs font-black text-white"
              style={{
                marginLeft: i === 0 ? 0 : -9,
                background: avatar.bg,
                zIndex: 4 - i,
                position: "relative",
              }}
            >
              {avatar.initials}
            </div>
          ))}
        </div>
        <div className="h-7 w-px bg-border" />
        <div>
          <div className="text-xs font-bold text-accent">★★★★★ 5.0</div>
          <div className="text-xs text-text-secondary">
            Trusted by{" "}
            <span className="font-bold text-text-primary">40+ clients</span>{" "}
            worldwide
          </div>
        </div>
      </motion.div>
    </div>
  );
}
