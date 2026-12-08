import { Hero } from "@/components/home/Hero";
import { Intro, Marquee, Process, Services, WhyUs, Work } from "@/components/home/Sections";
import { Contact, Faq, Pricing, Testimonials } from "@/components/home/Sections2";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Intro />
      <Services />
      <WhyUs />
      <Process />
      <Work />
      <Pricing />
      <Testimonials />
      <Faq />
      <Contact />
      <JsonLd data={faqSchema()} />
    </>
  );
}
