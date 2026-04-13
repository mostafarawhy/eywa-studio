"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "How long does a project take?",
    a: "Most branding projects take 2–4 weeks. Web design and development ranges from 3–8 weeks depending on scope. We move fast without cutting corners — every deadline we set is one we keep.",
    num: "01",
  },
  {
    q: "Do you work with startups?",
    a: "Yes — many of our best projects are with early-stage startups who need to look established from day one. We understand the pressure of launch and we work within it.",
    num: "02",
  },
  {
    q: "What's your pricing like?",
    a: "Projects start at $2,500. We offer fixed-price scopes so you always know what you are paying upfront. No surprise invoices, no scope creep without your approval.",
    num: "03",
  },
  {
    q: "Do you offer ongoing support?",
    a: "Yes. After delivery we offer monthly retainers for updates, new pages, and continuous motion work. Most clients stay with us long after the initial project.",
    num: "04",
  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.1, ease: [0.25, 0.1, 0.25, 1] } as const,
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
};

export default function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-bg px-6 py-24">
      <div className="mx-auto max-w-6xl">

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
            FAQ
          </motion.p>
          <motion.h2 variants={fadeIn} className="text-5xl text-text-primary">
            Common questions.
          </motion.h2>
        </motion.div>


        <motion.div
          className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >

          <motion.div variants={fadeIn} className="flex flex-col">
            {faqs.map((f, i) => (
              <button
                key={f.q}
                onClick={() => setActive(i)}
                className={`group flex items-start gap-5 border-b py-5 text-left transition-all duration-300 first:border-t ${
                  active === i ? "border-[rgba(191,4,19,0.2)]" : "border-border"
                }`}
              >
                <span
                  className={`mt-0.5 text-xs font-black tabular-nums transition-colors duration-300 ${
                    active === i ? "text-accent" : "text-text-muted"
                  }`}
                >
                  {f.num}
                </span>
                <div className="flex flex-1 items-center justify-between gap-4">
                  <h3
                    className={`text-base font-bold transition-colors duration-300 ${
                      active === i
                        ? "text-accent"
                        : "text-text-primary group-hover:text-accent"
                    }`}
                  >
                    {f.q}
                  </h3>
                  <motion.span
                    animate={{ rotate: active === i ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    className={`text-xl font-light transition-colors duration-300 ${
                      active === i ? "text-accent" : "text-text-muted"
                    }`}
                  >
                    +
                  </motion.span>
                </div>
              </button>
            ))}
          </motion.div>


          <motion.div
            variants={fadeIn}
            className="relative flex flex-col justify-between rounded-2xl border border-border bg-bg-card p-8 md:p-10"
          >

            <div className="absolute left-0 right-0 top-0 h-[3px] rounded-t-2xl bg-accent" />

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
                className="flex flex-col gap-6"
              >

                <span className="text-xs font-black uppercase tracking-widest text-accent">
                  {faqs[active].num} / {faqs.length.toString().padStart(2, "0")}
                </span>


                <h3 className="text-2xl font-black leading-snug text-text-primary">
                  {faqs[active].q}
                </h3>


                <div className="h-px w-12 bg-accent opacity-40" />


                <p className="text-base leading-relaxed text-text-secondary">
                  {faqs[active].a}
                </p>
              </motion.div>
            </AnimatePresence>


            <button
              onClick={() => setActive((active + 1) % faqs.length)}
              className="mt-8 flex items-center gap-2 text-xs font-bold text-text-muted transition-colors duration-300 hover:text-accent"
            >
              Next question
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                →
              </motion.span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
