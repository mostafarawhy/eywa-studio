import { client } from "@/sanity/client";
import { servicesQuery } from "@/sanity/queries";
import { Service } from "@/sanity/types";
import ServicesHeader from "./ServicesHeader";
import ServicesList from "./ServicesList";
import SectionWrapper from "@/components/ui/SectionWrapper";

export default async function Services() {
  const services: Service[] = await client.fetch(servicesQuery);

  return (
    <section id="services" className="bg-bg-card px-6 py-10 md:py-18">
      <SectionWrapper className="mx-auto max-w-6xl">
        <ServicesHeader />
        <ServicesList services={services} />
      </SectionWrapper>
    </section>
  );
}
