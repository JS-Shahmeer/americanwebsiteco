import type { Metadata } from "next";
import { visuals } from "@/content/visuals";
import Link from "next/link";
import { photos, site } from "@/content/site";
import { serviceGroups, servicePages, servicesIndex } from "@/content/services";
import { cardBySlug, kindOf, overview } from "@/content/service-layouts";
import { categories, categoryPages, type Category } from "@/content/service-categories";
import { Photo } from "@/components/Photo";
import { JsonLd } from "@/components/JsonLd";
import { Chip, PhotoBand, SectionHead, TierCards } from "@/components/services/parts";
import { CalcPromo, CompareTable, CtaForm, HubHero, ServiceCards } from "@/components/services/TemplateD";

export const metadata: Metadata = {
  title: servicesIndex.metaTitle,
  description: servicesIndex.metaDescription,
  alternates: { canonical: "/services" },
  openGraph: { title: `${servicesIndex.metaTitle} | ${site.name}`, description: servicesIndex.metaDescription, url: "/services" },
};

const cat = (group: string) => categories.find((c) => c.group === group)!;
const grow = [...servicePages.filter((s) => kindOf(s) === "seo"), ...servicePages.filter((s) => kindOf(s) === "smm")];
const count = (id: string) => serviceGroups.find((g) => g.id === id)?.pages.length;

const jump = [
  { label: "Websites", href: "#cms", count: count("cms") },
  { label: "Online stores", href: "#stores", count: count("stores") },
  { label: "Custom builds", href: "#custom", count: count("custom") },
  { label: "AI", href: "#ai", count: count("ai") },
  { label: "CRM & ERP", href: "#crm", count: count("crm") },
  { label: "SEO & Social", href: "#seo", count: grow.length },
  { label: "Pricing", href: "#bundle" },
];

/** One group of services on the overview, with a link to its category page. */
function Group({ id, c, title, sub, dark, photo }: { id: string; c: Category; title: React.ReactNode; sub: string; dark?: boolean; photo: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`section scroll-mt-40 ${dark ? "bg-[#070707]" : "theme-cream"}`}>
      <div className="container-x">
        <SectionHead id={`${id}-title`} sub={sub}>
          {title}
        </SectionHead>
        <div className="mt-10">
          <PhotoBand>
            <Photo id={photo} alt="" sizes="(min-width: 1280px) 1216px, 100vw" />
          </PhotoBand>
        </div>
        <div className="mt-5">
          <ServiceCards style={c.cards.style} pages={categoryPages(c)} />
        </div>
        <Link href={`/services/${c.slug}`} className={`mt-6 inline-flex font-semibold hover:underline ${dark ? "text-brand" : "text-[var(--brand-ink)]"}`}>
          Compare all {c.name.toLowerCase()} options →
        </Link>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  const sec = overview.sections;
  return (
    <>
      <HubHero
        crumbs={[{ name: "Services", href: "/services" }]}
        title={
          <>
            {servicesIndex.h1.before} <span className="accent">{servicesIndex.h1.accent}</span>
          </>
        }
        lead={overview.lead}
        bullets={overview.bullets.map((b) => (
          <>
            {b.before} {b.strong && <strong className="text-white">{b.strong}</strong>}
          </>
        ))}
        includes={overview.includes}
      />

      <div className="bg-black pb-8">
        <div className="container-x">
          <PhotoBand>
            <Photo id={photos.teamDiverse} alt="Small business owners in their shop" sizes="(min-width: 1280px) 1216px, 100vw" priority />
          </PhotoBand>
        </div>
      </div>

      {/* Jump chips */}
      <nav aria-label="Service categories" className="sticky top-20 z-30 bg-black/85 py-3 backdrop-blur sm:top-24">
        <div className="container-x">
          <ul className="flex gap-1 overflow-x-auto rounded-full border border-white/10 bg-[#0b0b0b] p-1.5 [scrollbar-width:none]">
            {jump.map((j) => (
              <li key={j.href} className="shrink-0">
                <a href={j.href} className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm whitespace-nowrap text-white/85 transition hover:bg-brand hover:text-on-brand">
                  {j.label}
                  {j.count !== undefined && <span className="text-xs opacity-50">{j.count}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Bundle plans */}
      <section id="bundle" aria-labelledby="bundle-title" className="scroll-mt-40 bg-brand py-13 text-on-brand md:py-16">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-16">
            <h2 id="bundle-title" className="font-display text-4xl leading-[1.02] font-bold sm:text-5xl lg:text-6xl">
              Website + SEO + Social, <span className="font-serif font-normal italic">one plan</span>
            </h2>
            <p className="text-lg leading-relaxed opacity-80">
              Most businesses juggle a web designer, an SEO agency and a social media freelancer. We bundle all three, so your website, rankings and social channels work together and you
              have one team to call.
            </p>
          </div>
          <div className="mt-11">
            <TierCards tiers={overview.plans} tone="dark" unit="/month" idPrefix="bundle" />
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-3 text-sm">
            Not sure?
            <Link href="/website-calculator" className="font-semibold underline decoration-2 underline-offset-4">
              Estimate my website cost →
            </Link>
          </p>
        </div>
      </section>

      {/* Platform comparison */}
      <section aria-labelledby="compare-title" className="theme-cream section">
        <div className="container-x">
          <SectionHead id="compare-title" sub="Most owners can't tell Wix from WordPress. Here's the short version. Still unsure? We'll recommend one on your free call.">
            Which platform is <span className="accent">right for me?</span>
          </SectionHead>
          <div className="mt-11">
            <CompareTable cmp={overview.compare} />
          </div>
        </div>
      </section>

      <Group id="cms" c={cat("cms")} title={sec.websites.title} sub={sec.websites.sub} photo={sec.websites.photo} />
      <Group id="stores" c={cat("stores")} title={sec.stores.title} sub={sec.stores.sub} photo={sec.stores.photo} />
      <Group id="custom" c={cat("custom")} title={sec.custom.title} sub={sec.custom.sub} photo={sec.custom.photo} dark />
      <Group
        id="ai"
        c={cat("ai")}
        title={
          <>
            {sec.ai.before} <span className="accent">{sec.ai.accent}</span>
          </>
        }
        sub={sec.ai.sub}
        photo={sec.ai.photo}
      />
      <Group id="crm" c={cat("crm")} title={sec.crm.title} sub={sec.crm.sub} photo={sec.crm.photo} dark />

      {/* SEO & Social */}
      <section id="seo" aria-labelledby="seo-title" className="theme-cream section scroll-mt-40">
        <div className="container-x">
          <SectionHead id="seo-title" sub={sec.grow.sub}>
            {sec.grow.before} <span className="accent">{sec.grow.accent}</span>
          </SectionHead>
          <ul className="mt-11 grid gap-5 lg:grid-cols-2">
            {grow.map((s) => {
              const c = cardBySlug[s.slug];
              const smm = kindOf(s) === "smm";
              return (
                <li key={s.slug} id={smm ? "smm" : undefined} className="flex scroll-mt-40 flex-col rounded-3xl border border-hairline bg-white p-6 sm:p-7">
                  <div className="relative h-48 overflow-hidden rounded-2xl sm:h-56">
                    <Photo id={smm ? visuals["home-card-social-media"] : visuals["services-category-get-found"]} alt="" sizes="(min-width: 1024px) 40vw, 100vw" />
                  </div>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {c?.tags?.map((t) => (
                      <Chip key={t} className="border-[#cfcfc6] text-[#333]">
                        {t}
                      </Chip>
                    ))}
                  </div>
                  <h3 className="mt-4 text-3xl font-bold">{s.name}</h3>
                  <p className="mt-2 flex-1 text-lg leading-relaxed text-dim">{c?.body ?? s.lead}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4 text-sm">
                    <span>Monthly plans</span>
                    <Link href={`/services/${s.slug}`} className="font-semibold text-[var(--brand-ink)] hover:underline">
                      View {smm ? "Social" : "SEO"} →
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CalcPromo />
      <CtaForm before="Ready for a website that" accent="brings customers?" />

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
