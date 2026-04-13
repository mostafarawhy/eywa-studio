import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/hero/index";
import Marquee from "@/components/sections/Marquee";
import Services from "@/components/sections/services/index";
import Stats from "@/components/sections/Stats";
import About from "@/components/sections/About";
import Testimonials from "@/components/sections/testimonials/index";
import FAQ from "@/components/sections/faq/index";
import Contact from "@/components/sections/contact/index";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <Stats />
      <About />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
