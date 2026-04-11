"use client";

import { useState } from "react";

const faqs = [
  {
    q: "How long does a project take?",
    a: "Most branding projects take 2–4 weeks. Web design and development ranges from 3–8 weeks depending on scope.",
  },
  {
    q: "Do you work with startups?",
    a: "Yes — many of our best projects are with early-stage startups who need to look established from day one.",
  },
  {
    q: "What's your pricing like?",
    a: "Projects start at $2,500. We offer fixed-price scopes so you always know what you are paying upfront.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#F5F3EE] px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-xs font-black uppercase tracking-widest text-[#1B3A1B]">
          FAQ
        </p>
        <h2 className="mb-10 text-5xl text-[#0D000D]">Common questions.</h2>
        <div className="divide-y divide-[#E5E0D5]">
          {faqs.map((f, i) => (
            <div key={f.q} className="py-5">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 text-left"
              >
                <h3 className="text-base font-bold text-[#0D000D]">{f.q}</h3>
                <span
                  className="text-xl font-light text-[#1B3A1B] transition-transform duration-200"
                  style={{
                    transform:
                      openIndex === i ? "rotate(45deg)" : "rotate(0deg)",
                  }}
                >
                  +
                </span>
              </button>
              {openIndex === i && (
                <p className="mt-3 text-sm leading-relaxed text-[#6C7363]">
                  {f.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
