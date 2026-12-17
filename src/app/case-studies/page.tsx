import type { Metadata } from "next";
import { site } from "@/content/site";
import { caseStudies, caseStudiesPage as page } from "@/content/case-studies";
import { JsonLd } from "@/components/JsonLd";
import { organizationId } from "@/lib/schema";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { CaseStudyGrid } from "@/components/inner/CaseStudyGrid";
import { CtaBand } from "@/components/inner/CtaBand";
import { BundleBand } from "@/components/services/BundleBand";

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  alternates: { canonical: "/case-studies" },
  openGraph: { title: `${page.metaTitle} | ${site.name}`, description: page.metaDescription, url: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <section aria-labelledby="cases-title" className="relative isolate overflow-hidden pt-32 pb-14 sm:pt-40 md:pb-20">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-40" />
        <div className="container-x">
          <Breadcrumbs items={[{ name: "Case Studies", href: "/case-studies" }]} />
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
            <h1 id="cases-title" className="font-display text-[clamp(3.5rem,18vw,6rem)] leading-[0.9] font-bold tracking-tight sm:text-[8rem] lg:text-[9rem]">
              {page.h1.before} <span className="accent">{page.h1.accent}</span>
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-dim lg:pb-6">{page.lead}</p>
          </div>
        </div>
      </section>

      <section aria-label="Projects" className="pb-24 md:pb-32">
        <div className="container-x">
          <CaseStudyGrid studies={caseStudies} />
          <p className="mt-14 text-xs text-dim">{page.note}</p>
        </div>
      </section>

      <BundleBand />
      <CtaBand before="Want results like these for" accent="your business?" link="Let's talk" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${site.url}/case-studies#page`,
          url: `${site.url}/case-studies`,
          name: page.metaTitle,
          description: page.metaDescription,
          publisher: { "@id": organizationId },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: caseStudies.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: `${site.url}/case-studies#${s.slug}` })),
          },
        }}
      />
    </>
  );
}
