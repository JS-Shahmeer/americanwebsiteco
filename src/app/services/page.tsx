import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { servicePages, servicesIndex } from "@/content/services";
import { Photo } from "@/components/Photo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { CtaBand } from "@/components/inner/CtaBand";
import { TestimonialSlider } from "@/components/inner/TestimonialSlider";
import { ArrowUpRight } from "@/components/services/shared";

export const metadata: Metadata = {
  title: servicesIndex.metaTitle,
  description: servicesIndex.metaDescription,
  alternates: { canonical: "/services" },
  openGraph: { title: `${servicesIndex.metaTitle} | ${site.name}`, description: servicesIndex.metaDescription, url: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section aria-labelledby="services-title" className="theme-light relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 md:pb-28">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-70" />
        <div className="container-x">
          <Breadcrumbs items={[{ name: "Services", href: "/services" }]} />
          <h1 id="services-title" className="mt-8 max-w-5xl text-5xl leading-[1.02] font-bold sm:text-6xl lg:text-[5.5rem]">
            {servicesIndex.h1.before} <span className="accent">{servicesIndex.h1.accent}</span>
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-dim">{servicesIndex.lead}</p>
        </div>
      </section>

      {/* Service list */}
      <section aria-labelledby="list-title" className="section bg-black">
        <div className="container-x">
          <h2 id="list-title" className="h2">
            Our <span className="accent">services</span>
          </h2>
          <ol className="mt-14 border-t border-hairline">
            {servicePages.map((s, i) => (
              <li key={s.slug} className="border-b border-hairline">
                <Link
                  href={`/services/${s.slug}`}
                  className="group grid items-center gap-6 py-8 transition sm:grid-cols-[4rem_1fr_auto] md:grid-cols-[4rem_1.1fr_1fr_10rem_auto] md:py-10"
                >
                  <span className="font-display text-lg font-semibold text-dim">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display text-3xl font-bold transition group-hover:text-brand sm:text-4xl lg:text-5xl">{s.name}</h3>
                  <p className="hidden leading-relaxed text-dim md:block">{s.lead}</p>
                  <span className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl md:block">
                    <Photo id={s.heroPhoto} alt="" sizes="160px" className="transition duration-500 group-hover:scale-110" />
                  </span>
                  <span className="grid size-14 place-items-center rounded-full border border-hairline transition group-hover:rotate-45 group-hover:border-brand group-hover:bg-brand group-hover:text-on-brand">
                    <ArrowUpRight />
                    <span className="sr-only">View {s.name}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Calculator promo */}
      <section aria-labelledby="calc-title" className="bg-band py-20">
        <div className="container-x flex flex-col items-start justify-between gap-8 rounded-[2rem] border border-hairline p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 id="calc-title" className="font-display text-3xl font-bold sm:text-4xl">
              Not sure what it will <span className="accent">cost?</span>
            </h2>
            <p className="mt-4 text-lg text-dim">Pick your pages and features in our website calculator and get an instant estimate in your currency.</p>
          </div>
          <Link href="/website-calculator" className="btn-primary">
            Open the calculator <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </section>

      <TestimonialSlider />
      <CtaBand before="Have a project" accent="in mind?" link="Let's talk" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: servicesIndex.metaTitle,
          description: servicesIndex.metaDescription,
          url: `${site.url}/services`,
          inLanguage: "en-US",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: servicePages.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: `${site.url}/services/${s.slug}` })),
          },
        }}
      />
    </>
  );
}
