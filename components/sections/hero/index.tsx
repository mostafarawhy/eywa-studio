"use client";

import React from "react";
import { motion } from "framer-motion";
import HeroText from "./HeroText";

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.13, delayChildren: 0.1 },
  },
};

export default function Hero() {
  return (
    <section
      className="grain-overlay relative overflow-hidden px-6 py-16 md:py-0 min-h-[calc(90vh-73px)] flex flex-col justify-center bg-bg"
      style={{
        background:
          "linear-gradient(135deg, #EDE0CC 0%, #F5F0E8 45%, #EDE8DC 100%)",
      }}
    >
      <motion.div
        className="pointer-events-none absolute -right-40 -top-40 h-[700px] w-[700px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(191,4,19,0.14) 0%, rgba(191,4,19,0.05) 40%, transparent 70%)",
        }}
        animate={{ y: [0, -24, 0], x: [0, 12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="pointer-events-none absolute -bottom-20 -left-20 h-[500px] w-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(64,58,46,0.12) 0%, transparent 65%)",
        }}
        animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="pointer-events-none absolute right-[15%] top-[30%] h-[400px] w-[400px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(191,4,19,0.06) 0%, transparent 65%)",
        }}
        animate={{ y: [0, 16, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <HeroText />
        <div className="hidden lg:flex items-center justify-center relative h-[520px] w-full">

          {/* Card 1 — Motion Preview */}
          <motion.div
            className="absolute top-8 left-[4%] bg-bg-card rounded-2xl shadow-xl w-[210px] overflow-hidden"
            style={{ border: "1px solid rgba(217,200,176,0.5)" }}
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="p-4 pb-3">
              <div className="h-[1.5px] w-[22px] bg-accent mb-2" />
              <div className="text-[7px] font-bold tracking-[0.18em] uppercase text-text-muted mb-3">Motion Preview</div>
              <div className="rounded-lg overflow-hidden bg-[#1A1612] h-[80px] flex items-center justify-center relative mb-3">
                <MotionShapes />
                <div className="absolute w-7 h-7 rounded-full border border-white/30 bg-white/10 flex items-center justify-center">
                  <div style={{ width: 0, height: 0, borderTop: "5px solid transparent", borderBottom: "5px solid transparent", borderLeft: "8px solid white", marginLeft: "2px" }} />
                </div>
              </div>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[8px] font-bold text-text-primary">Brand Intro — v3</span>
                <span className="text-[7px] font-bold text-accent">0:24s</span>
              </div>
              <div className="h-[3px] bg-bg-alt rounded-full overflow-hidden relative">
                <motion.div
                  className="absolute top-0 left-0 h-full bg-accent rounded-full"
                  animate={{ width: ["15%", "82%", "15%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
              <div className="flex justify-between mt-1">
                {["0:00", "0:06", "0:12", "0:24"].map(t => (
                  <span key={t} className="text-[7px] text-text-muted font-bold" style={{ fontFamily: "monospace" }}>{t}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 2 — Typography */}
          <motion.div
            className="absolute top-[42%] right-[3%] bg-bg-card rounded-2xl shadow-xl w-[190px]"
            style={{ border: "1px solid rgba(217,200,176,0.5)" }}
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          >
            <div className="p-4">
              <div className="h-[1.5px] w-[22px] bg-accent mb-2" />
              <div className="text-[7px] font-bold tracking-[0.18em] uppercase text-text-muted mb-3">Typography</div>
              <div className="bg-bg rounded-lg p-3 mb-3">
                <div className="font-serif text-[28px] font-black text-text-primary leading-none tracking-tight mb-2 flex items-center gap-[1px]">
                  <TypingText />
                  <motion.span
                    className="inline-block w-[2px] h-6 bg-accent align-middle"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                  />
                </div>
                <div className="h-px bg-border mb-2" />
                <div className="text-[10px] font-bold text-text-secondary">DM Sans — Body</div>
                <div className="text-[8px] text-text-muted tracking-[0.06em]">ABCDEFG · 123456</div>
              </div>
              <div className="flex justify-between">
                <span className="text-[7px] text-text-muted font-bold">2 typefaces</span>
                <span className="text-[7px] font-bold text-accent">Approved ✓</span>
              </div>
            </div>
          </motion.div>

          {/* Card 3 — Logo System */}
          <motion.div
            className="absolute bottom-8 left-[16%] bg-bg-card rounded-2xl shadow-xl w-[175px]"
            style={{ border: "1px solid rgba(217,200,176,0.5)" }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
          >
            <div className="p-4">
              <div className="h-[1.5px] w-[22px] bg-accent mb-2" />
              <div className="text-[7px] font-bold tracking-[0.18em] uppercase text-text-muted mb-3">Logo System</div>
              <div className="bg-[#1A1612] rounded-lg h-[88px] flex items-center justify-center mb-3">
                <LogoReveal />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-bold text-text-primary">Eywa Studio</span>
                <span className="text-[7px] font-bold text-accent bg-accent-tint px-2 py-0.5 rounded-full" style={{ border: "1px solid rgba(191,4,19,0.15)" }}>Drawing…</span>
              </div>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}

function MotionShapes() {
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

function TypingText() {
  const words = ["Eywa", "Brand", "Motion", "Eywa"];
  const [index, setIndex] = React.useState(0);
  const [displayed, setDisplayed] = React.useState("");
  const [deleting, setDeleting] = React.useState(false);

  React.useEffect(() => {
    const target = words[index % words.length];
    if (!deleting && displayed.length < target.length) {
      const t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 120);
      return () => clearTimeout(t);
    } else if (!deleting && displayed.length === target.length) {
      const t = setTimeout(() => setDeleting(true), 1200);
      return () => clearTimeout(t);
    } else if (deleting && displayed.length > 0) {
      const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 80);
      return () => clearTimeout(t);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIndex(i => i + 1);
    }
  }, [displayed, deleting, index]);

  return <span>{displayed}</span>;
}

function LogoReveal() {
  return (
    <svg width="70" height="70" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <motion.rect
        x="15" y="15" width="40" height="40" rx="8"
        fill="#BF0413"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", times: [0, 0.4, 0.6, 0.85, 1] }}
      />
      <motion.path
        d="M20 50 L35 20 L50 50 M27 38 L43 38"
        stroke="#BF0413"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={{ pathLength: 0, opacity: 0.3 }}
        animate={{ pathLength: [0, 1, 1, 0], opacity: [0.3, 1, 1, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", times: [0, 0.5, 0.85, 1] }}
      />
      <motion.path
        d="M20 50 L35 20 L50 50 M27 38 L43 38"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", times: [0, 0.4, 0.6, 0.85, 1] }}
      />
    </svg>
  );
}
