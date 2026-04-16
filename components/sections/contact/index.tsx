import { client } from "@/sanity/client";
import { contactQuery } from "@/sanity/queries";
import type { Contact } from "@/sanity/types";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";
import SectionWrapper from "@/components/ui/SectionWrapper";

export default async function Contact() {
  const contact: Contact = await client.fetch(contactQuery);

  return (
    <section id="contact" className="bg-bg-card px-6 py-16 md:py-20 ">
      <SectionWrapper className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-start gap-16 md:grid-cols-2">
          <ContactInfo contact={contact} />
          <ContactForm />
        </div>
      </SectionWrapper>
    </section>
  );
}
