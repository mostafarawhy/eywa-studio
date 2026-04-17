"use client";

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

      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle, #C4AE88 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />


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
        <div className="hidden lg:flex items-center justify-center relative h-[480px] w-full">

          {/* Diagonal background panel */}
          <div
            className="absolute inset-0 rounded-3xl overflow-hidden"
            style={{
              background: "linear-gradient(145deg, #EDE0CC 0%, #E8E0D0 100%)",
              clipPath: "polygon(8% 0%, 100% 0%, 100% 100%, 0% 100%)"
            }}
          />

          {/* Card 1 — Projects Delivered — top left of panel */}
          <motion.div
            className="absolute top-12 left-[8%] bg-bg-card rounded-2xl p-5 shadow-xl w-[180px]"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="h-0.5 w-8 bg-accent mb-3" />
            <div className="text-[10px] font-bold tracking-[0.15em] uppercase text-text-muted mb-1">
              Projects Delivered
            </div>
            <div className="text-3xl font-black text-text-primary font-serif">
              120<span className="text-accent">+</span>
            </div>
            <div className="text-[11px] text-text-muted mt-1">Branding, web & motion</div>
          </motion.div>

          {/* Card 2 — Client Rating — right side */}
          <motion.div
            className="absolute top-[38%] right-[6%] bg-bg-card rounded-2xl p-5 shadow-xl w-[172px]"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          >
            <div className="h-0.5 w-8 bg-accent mb-3" />
            <div className="text-[10px] font-bold tracking-[0.15em] uppercase text-text-muted mb-1">
              Client Rating
            </div>
            <div className="text-accent text-base mb-1">★★★★★</div>
            <div className="text-3xl font-black text-text-primary font-serif">5.0</div>
            <div className="flex mt-2 gap-[-4px]">
              {["#BF0413","#1A1612","#403A2E"].map((bg, i) => (
                <div
                  key={i}
                  className="h-6 w-6 rounded-full border-2 border-bg-card text-[8px] font-black text-white flex items-center justify-center"
                  style={{ background: bg, marginLeft: i === 0 ? 0 : -6, zIndex: 3 - i, position: "relative" }}
                />
              ))}
            </div>
          </motion.div>

          {/* Card 3 — Current Project — bottom center */}
          <motion.div
            className="absolute bottom-10 left-[14%] bg-bg-card rounded-2xl p-5 shadow-xl w-[190px]"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
          >
            <div className="h-0.5 w-8 bg-accent mb-3" />
            <div className="text-[10px] font-bold tracking-[0.15em] uppercase text-text-muted mb-1">
              Current Project
            </div>
            <div className="text-base font-black text-text-primary font-serif">
              Brand Identity
            </div>
            <div className="text-[11px] text-text-muted mt-1">Nexus Studio · In Progress</div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
