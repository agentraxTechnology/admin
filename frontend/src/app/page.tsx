import Hero from "@/components/sections/Hero";
import TrustSection from "@/components/sections/TrustSection";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import Process from "@/components/sections/Process";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import AISolutions from "@/components/sections/AISolutions";
import Testimonials from "@/components/sections/Testimonials";
import ConsultationBooking from "@/components/sections/ConsultationBooking";
import FAQ from "@/components/sections/FAQ";
import BlogSection from "@/components/sections/BlogSection";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustSection />
      <Services />
      <Portfolio />
      <Process />
      <WhyChooseUs />
      <AISolutions />
      <Testimonials />
      <ConsultationBooking />
      <FAQ />
      <BlogSection />
      <Contact />
    </>
  );
}
