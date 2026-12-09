import { Hero } from "@/components/home/Hero";
import { About, CoreValues, Intro, RollBand, Services, Strategies, WhyUs } from "@/components/home/SectionsA";
import { CaseStudies, Contact, Counters, Faq, Process, Testimonials } from "@/components/home/SectionsB";
import { Capabilities, Pricing } from "@/components/home/Interactive";
import { Work } from "@/components/home/WorkScroll";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";

export default function HomePage() {
  return (
    <>
      <Hero />
      <RollBand />
      <Intro />
      <About />
      <Services />
      <CoreValues />
      <WhyUs />
      <Strategies />
      <Process />
      <Counters />
      <Capabilities />
      <Work />
      <CaseStudies />
      <Pricing />
      <Testimonials />
      <Faq />
      <Contact />
      <JsonLd data={faqSchema()} />
    </>
  );
}
