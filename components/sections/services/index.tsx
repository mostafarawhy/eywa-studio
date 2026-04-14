import ServicesHeader from "./ServicesHeader";
import ServicesList from "./ServicesList";

export default function Services() {
  return (
    <section id="services" className="bg-bg-card px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <ServicesHeader />
        <ServicesList />
      </div>
    </section>
  );
}
