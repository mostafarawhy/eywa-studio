"use client";

import { motion } from "framer-motion";
import MotionShapes from "./MotionShapes";
import TypingText from "./TypingText";
import LogoReveal from "./LogoReveal";

export default function HeroCards() {
  return (
    <div className="hidden lg:flex items-center justify-center relative h-[520px] w-full">

      {/* Card 1 — Motion Preview */}
      <motion.div
        className="absolute top-8 left-[4%]"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <motion.div
          className="bg-bg-card rounded-2xl shadow-xl w-[210px] overflow-hidden"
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
      </motion.div>

      {/* Card 2 — Typography */}
      <motion.div
        className="absolute top-[42%] right-[3%]"
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <motion.div
          className="bg-bg-card rounded-2xl shadow-xl w-[190px]"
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
      </motion.div>

      {/* Card 3 — Logo System */}
      <motion.div
        className="absolute bottom-8 left-[16%]"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <motion.div
          className="bg-bg-card rounded-2xl shadow-xl w-[175px]"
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
      </motion.div>

    </div>
  );
}
