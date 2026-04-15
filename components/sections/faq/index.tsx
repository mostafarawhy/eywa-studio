import FAQHeader from "./FAQHeader";
import FAQClient from "./FAQClient";
import { client } from "@/sanity/client";
import { faqQuery } from "@/sanity/queries";
import type { FAQ } from "@/sanity/types";

export default async function FAQ() {
  const faqs: FAQ[] = await client.fetch(faqQuery);

  return (
    <section className="bg-bg px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <FAQHeader />
        <FAQClient faqs={faqs} />
      </div>
    </section>
  );
}
