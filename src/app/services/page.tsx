import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { menuLabel, serviceGroups, servicePages, servicesIndex } from "@/content/services";
import { BundleBand } from "@/components/services/BundleBand";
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

      <BundleBand />

      {/* Service groups */}
      {serviceGroups.map((g, gi) => (
        <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className={`section scroll-mt-24 ${gi % 2 ? "bg-band" : "bg-black"}`}>
          <div className="container-x">
            <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
              <div>
                <p className="font-display text-lg font-semibold text-dim">{String(gi + 1).padStart(2, "0")}</p>
                <h2 id={`${g.id}-title`} className="h2 mt-2">{g.title}</h2>
              </div>
              <p className="text-lg text-dim lg:text-right">{g.blurb}</p>
            </div>
            <ul className={`mt-12 grid gap-4 sm:grid-cols-2 ${g.pages.length > 2 ? "lg:grid-cols-4" : ""}`}>
              {g.pages.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex h-full flex-col rounded-3xl border border-hairline bg-card p-6 transition hover:-translate-y-1 hover:border-brand/50"
                  >
                    <span className="relative mb-6 block aspect-[16/10] overflow-hidden rounded-2xl">
                      <Photo id={s.heroPhoto} alt="" sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" className="transition duration-500 group-hover:scale-105" />
                    </span>
                    <h3 className="font-display text-2xl font-bold transition group-hover:text-brand">{menuLabel(s)}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-dim">{s.lead}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                      View {menuLabel(s)} <ArrowUpRight className="size-4 transition group-hover:rotate-45" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      {/* Calculator promo */}
      <section aria-labelledby="calc-title" className="bg-black py-13 md:py-16">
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
      <CtaBand before="Ready for a website that" accent="brings customers?" link="Let's talk" />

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
