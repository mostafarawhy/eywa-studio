"use client";

import { motion } from "framer-motion";
import { Service } from "@/sanity/types";
import { rowVariant, rowStagger } from "./variants";

interface ServicesListProps {
  services: Service[];
}

export default function ServicesList({ services }: ServicesListProps) {
  return (
    <motion.div
      className="divide-y divide-[rgba(191,4,19,0.15)]"
      variants={rowStagger}
      initial="hidden"
      whileInView="show"
      onClick={() =>
        document
          .getElementById("contact")
          ?.scrollIntoView({ behavior: "smooth" })
      }
      viewport={{ once: true, amount: 0.1 }}
    >
      {services.map((s) => (
        <motion.div
          key={s._id}
          variants={rowVariant}
          className="group flex cursor-pointer items-center gap-8 py-4 md:py-6 transition-all duration-300 hover:pl-2"
        >
          <span className="min-w-[40px] text-sm font-black text-[rgba(191,4,19,0.3)] transition-colors duration-300 group-hover:text-accent">
            {s.num}
          </span>
          <div className="flex-1">
            <h3 className="mb-1.5 text-xl md:text-2xl font-black text-text-primary transition-colors duration-300 group-hover:text-accent">
              {s.title}
            </h3>
            <p className="text-text-secondary">{s.description}</p>
          </div>
          <span className="hidden rounded-full border border-[rgba(191,4,19,0.25)] bg-[rgba(191,4,19,0.06)] px-3 py-1 text-xs font-bold text-accent md:block">
            {s.tag}
          </span>
          <span className="text-xl text-[rgba(191,4,19,0.3)] transition-all duration-300 group-hover:translate-x-2 group-hover:text-accent">
            →
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
}
