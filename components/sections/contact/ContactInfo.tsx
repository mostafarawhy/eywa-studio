"use client";

import { motion } from "framer-motion";
import { trustItems } from "./data";
import { fadeIn, stagger } from "./variants";

export default function ContactInfo() {
  return (
    <motion.div
      className="pt-4"
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.p
        variants={fadeIn}
        className="mb-3 text-xs font-black uppercase tracking-widest text-accent"
      >
        Get In Touch
      </motion.p>
      <motion.h2
        variants={fadeIn}
        className="mb-6 text-3xl md:text-5xl text-text-primary"
      >
        Let&apos;s build
        <br />
        something great.
      </motion.h2>
      <motion.p
        variants={fadeIn}
        className="mb-8 text-base md:text-lg text-text-secondary"
      >
        Create your account and tell us about your project. We&apos;ll get back
        to you within 24 hours — then you can track everything from your
        dashboard.
      </motion.p>

      <motion.div variants={stagger} className="flex flex-col gap-4">
        {trustItems.map((item) => (
          <motion.div
            key={item.text}
            variants={fadeIn}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(191,4,19,0.08)]">
              <span className="text-sm text-accent">{item.icon}</span>
            </div>
            <span className="text-sm text-text-secondary">{item.text}</span>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        variants={fadeIn}
        className="mt-10 rounded-2xl border border-[rgba(191,4,19,0.2)] bg-[rgba(191,4,19,0.04)] p-5"
      >
        <p className="mb-1 text-xs font-black uppercase tracking-widest text-accent">
          Client Portal
        </p>
        <p className="text-sm text-text-secondary">
          After submitting you&apos;ll get access to your personal dashboard —
          track project status, messages, deliverables, and invoices all
          in one place.
        </p>
      </motion.div>
    </motion.div>
  );
}
