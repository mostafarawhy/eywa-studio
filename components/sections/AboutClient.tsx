"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { About } from "@/sanity/types";
import { urlFor } from "@/sanity/lib/image";
import SectionWrapper from "@/components/ui/SectionWrapper";

const fadeIn = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, ease: [0.25, 0.1, 0.25, 1] } as const,
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
};

const slideLeft = {
  hidden: { opacity: 0, x: 40 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.1, ease: [0.25, 0.1, 0.25, 1] } as const,
  },
};

export default function AboutClient({ about }: { about: About }) {
  return (
    <section id="about" className="bg-bg px-6 py-16 md:py-24">
      <SectionWrapper className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 md:grid-cols-2">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.p
            variants={fadeIn}
            className="mb-3 text-xs font-black uppercase tracking-widest text-accent"
          >
            About Us
          </motion.p>
          <motion.h2
            variants={fadeIn}
            className="mb-6 text-3xl md:text-5xl text-text-primary"
          >
            {about.heading}
          </motion.h2>
          <motion.p variants={fadeIn} className="mb-4 text-text-secondary">
            {about.paragraph1}
          </motion.p>
          <motion.p variants={fadeIn} className="mb-8 text-text-secondary">
            {about.paragraph2}
          </motion.p>
          <motion.div variants={fadeIn}>
            <Link
              href="#contact"
              className="text-sm font-bold text-accent hover:underline"
            >
              Meet the team →
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          variants={slideLeft}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="relative h-64 md:h-80 overflow-hidden rounded-2xl"
          style={{
            background: "linear-gradient(135deg, #EDE0CC, #F5F0E8)",
          }}
        >
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-accent" />
          {about.image ? (
            <Image
              src={urlFor(about.image).width(800).height(600).url()}
              alt={about.heading}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm font-medium text-text-muted">
              Team Photo
            </div>
          )}
        </motion.div>
      </SectionWrapper>
    </section>
  );
}
