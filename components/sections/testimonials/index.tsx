import { client } from "@/sanity/client";
import { testimonialsQuery } from "@/sanity/queries";
import type { Testimonial } from "@/sanity/types";
import TestimonialsHeader from "./TestimonialsHeader";
import TestimonialsClient from "./TestimonialsClient";
import SectionWrapper from "@/components/ui/SectionWrapper";

export default async function Testimonials() {
  const all: Testimonial[] = await client.fetch(testimonialsQuery);
  const testimonials = all.slice(0, 7);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-bg-card px-6 py-10 md:py-16"
    >
      <SectionWrapper className="mx-auto max-w-6xl">
        <TestimonialsHeader />
        <TestimonialsClient testimonials={testimonials} />
      </SectionWrapper>
    </section>
  );
}
