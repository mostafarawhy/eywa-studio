"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TestimonialCard from "./TestimonialCard";
import type { Testimonial } from "@/sanity/types";

export default function TestimonialsClient({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const [page, setPage] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);
  const [perPage, setPerPage] = useState(3);

  useEffect(() => {
    function update() {
      setPerPage(window.innerWidth < 768 ? 1 : 3);
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const totalPages = Math.ceil(testimonials.length / perPage);
  const visible = testimonials.slice(page * perPage, page * perPage + perPage);

  function goTo(next: number) {
    setDirection(next > page ? 1 : -1);
    setPage(next);
    setHovered(null);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="relative min-h-[280px] md:min-h-[320px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={page}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {visible.map((t, i) => (
              <TestimonialCard
                key={t._id}
                testimonial={t}
                hovered={hovered}
                index={i}
                onHoverStart={() => setHovered(i)}
                onHoverEnd={() => setHovered(null)}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={() => goTo(page - 1)}
            disabled={page === 0}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-text-muted transition-all hover:border-accent hover:text-accent disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ←
          </button>

          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className="transition-all duration-300"
              >
                <div
                  className={`rounded-full transition-all duration-300 ${
                    i === page
                      ? "h-2 w-6 bg-accent"
                      : "h-2 w-2 bg-border hover:bg-text-muted"
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            onClick={() => goTo(page + 1)}
            disabled={page === totalPages - 1}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-text-muted transition-all hover:border-accent hover:text-accent disabled:opacity-30 disabled:cursor-not-allowed"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
