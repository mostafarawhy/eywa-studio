"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import TestimonialsHeader from "./TestimonialsHeader";
import TestimonialCard from "./TestimonialCard";
import { testimonials } from "./data";

export default function Testimonials() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-bg-card px-6 py-16 md:py-24"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 bg-bg-card"
        animate={{
          opacity: hovered !== null ? 0.55 : 0,
          backdropFilter: hovered !== null ? "blur(6px)" : "blur(0px)",
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      />

      <div className="mx-auto max-w-6xl">
        <TestimonialsHeader />

        <div className="flex flex-col gap-6 md:flex-row md:items-stretch">
          {testimonials.map((t, i) => (
            <TestimonialCard
              key={t.name}
              testimonial={t}
              hovered={hovered}
              index={i}
              onHoverStart={() => setHovered(i)}
              onHoverEnd={() => setHovered(null)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
