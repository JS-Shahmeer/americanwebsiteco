import Link from "next/link";
import { site } from "@/content/site";
import { menuLabel, serviceGroups } from "@/content/services";
import { categoryPages, type Category } from "@/content/service-categories";
import { Photo } from "@/components/Photo";
import { JsonLd } from "@/components/JsonLd";
import { FaqList } from "./shared";
import { BundleStrip, PhotoBand, SectionHead, TierCards } from "./parts";
import { CalcPromo, CompareTable, CtaForm, HubHero, ServiceCards } from "./TemplateD";

/**
 * Template D category page (Figma "Services – Redesign", light mix): hero with what's
 * included, photo, the group's service cards, comparison table, packages, FAQ,
 * bundle strip, calculator promo and a closing enquiry form.
 */
export function CategoryPage({ c }: { c: Category }) {
  const pages = categoryPages(c);
  const darkCards = c.cards.style === "custom" || c.cards.style === "crm";
  const url = `${site.url}/services/${c.slug}`;
  const form = serviceGroups.find((g) => g.id === c.group)?.form;
  return (
    <>
      <HubHero
        crumbs={[
          { name: "Services", href: "/services" },
          { name: c.name, href: `/services/${c.slug}` },
        ]}
        title={
          <>
            {c.h1.before} <span className="accent">{c.h1.accent}</span>
          </>
        }
        lead={c.lead}
        bullets={c.bullets}
        includes={c.includes}
      />

      <div className="bg-black pb-13 md:pb-16">
        <div className="container-x">
          <PhotoBand>
            <Photo id={c.photo} alt="" sizes="(min-width: 1280px) 1216px, 100vw" priority />
          </PhotoBand>
        </div>
      </div>

      {/* Services in this category */}
      <section aria-labelledby="services-list-title" className={`section ${darkCards ? "bg-[#070707]" : "theme-cream"}`}>
        <div className="container-x">
          <SectionHead id="services-list-title" sub={c.cards.sub}>
            {c.cards.title.before} {c.cards.title.accent && <span className="accent">{c.cards.title.accent}</span>}
          </SectionHead>
          <div className="mt-11">
            <ServiceCards style={c.cards.style} pages={pages} />
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section aria-labelledby="compare-title" className="theme-cream section">
        <div className="container-x">
          <SectionHead id="compare-title" sub={c.compare.sub}>
            {c.compare.title.before} <span className="accent">{c.compare.title.accent}</span>
          </SectionHead>
          <div className="mt-11">
            <CompareTable cmp={c.compare} />
          </div>
          <p className="mt-4 text-sm text-dim">Dots show our general guidance, from one to three. Every business is different, so we confirm the fit on a free call.</p>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" aria-labelledby="packages-title" className="bg-brand py-13 text-on-brand md:py-16">
        <div className="container-x">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 id="packages-title" className="font-display text-4xl leading-[1.02] font-bold sm:text-5xl lg:text-6xl">
              {c.tiers.title.before} <span className="font-serif font-normal italic">{c.tiers.title.accent}</span>
            </h2>
            <p className="max-w-md text-lg opacity-80 lg:text-right">{c.tiers.sub}</p>
          </div>
          <div className="mt-11">
            <TierCards tiers={c.tiers.items} tone="dark" idPrefix="pkg" />
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-3 text-sm">
            Not sure?
            <Link href="/website-calculator" className="font-semibold underline decoration-2 underline-offset-4">
              Estimate my cost →
            </Link>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="theme-cream section">
        <div className="container-x grid gap-10 lg:grid-cols-[0.75fr_1.6fr] lg:gap-16">
          <div>
            <h2 id="faq-title" className="font-display text-4xl leading-[1.05] font-bold sm:text-5xl">
              {c.name} <span className="accent">questions</span>
            </h2>
            <p className="mt-4 text-lg text-dim">Can&apos;t find your answer? Ask us on a free 15-minute call.</p>
            <Link href="/contact" className="btn-primary mt-6">
              Book a call
            </Link>
          </div>
          <FaqList faqs={c.faqs} variant="cards" />
        </div>
      </section>

      <BundleStrip />
      <CalcPromo />
      <CtaForm before={c.cta.before} accent={c.cta.accent} service={form} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": `${url}#page`,
              name: c.metaTitle,
              description: c.metaDescription,
              url,
              inLanguage: "en-US",
              mainEntity: {
                "@type": "ItemList",
                itemListElement: pages.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: menuLabel(s), url: `${site.url}/services/${s.slug}` })),
              },
            },
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
          ],
        }}
      />
    </>
  );
}
