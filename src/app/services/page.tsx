import type { Metadata } from "next";
import Link from "next/link";
import { photos, site } from "@/content/site";
import { menuLabel, servicePages, servicesIndex, type ServicePage } from "@/content/services";
import { cardBySlug, kindOf, overview, partnerBySlug } from "@/content/service-layouts";
import { Photo } from "@/components/Photo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { ContactForm } from "@/components/home/ContactForm";
import { ProposalButton } from "@/components/ProposalButton";
import { ChatMock, Chip, PartnerBadge, PhotoBand, PlatformTile, SectionHead, Tick, TickList, TierCards } from "@/components/services/parts";

export const metadata: Metadata = {
  title: servicesIndex.metaTitle,
  description: servicesIndex.metaDescription,
  alternates: { canonical: "/services" },
  openGraph: { title: `${servicesIndex.metaTitle} | ${site.name}`, description: servicesIndex.metaDescription, url: "/services" },
};

const byKind = (k: ReturnType<typeof kindOf>) => servicePages.filter((s) => kindOf(s) === k);
const customOrder = ["nextjs-development", "react-development", "vuejs-development", "laravel-development", "nodejs-development"];

const groups = {
  websites: byKind("website"),
  stores: byKind("store"),
  custom: customOrder.map((slug) => servicePages.find((s) => s.slug === slug)!).filter(Boolean),
  ai: byKind("ai"),
  crm: byKind("crm"),
  grow: [...byKind("seo"), ...byKind("smm")],
};

const jump = [
  { label: "Websites", href: "#cms", count: groups.websites.length },
  { label: "Online stores", href: "#stores", count: groups.stores.length },
  { label: "Custom builds", href: "#custom", count: groups.custom.length },
  { label: "AI", href: "#ai", count: groups.ai.length },
  { label: "CRM & ERP", href: "#crm", count: groups.crm.length },
  { label: "SEO & Social", href: "#seo", count: groups.grow.length },
  { label: "Pricing", href: "#bundle" },
];

const href = (s: ServicePage) => `/services/${s.slug}`;
const price = (s: ServicePage) => {
  const p = cardBySlug[s.slug]?.price;
  return p ? (
    <>
      From <strong>{p}</strong>
    </>
  ) : (
    "Custom quote"
  );
};

/** Platform card on cream (websites and stores). */
function PlatformCard({ s }: { s: ServicePage }) {
  const c = cardBySlug[s.slug];
  return (
    <li className="flex flex-col rounded-3xl border border-hairline bg-white p-6 shadow-[0_1px_1px_rgb(0_0_0/0.04)]">
      {c?.tile && <PlatformTile tile={c.tile} />}
      <h3 className="mt-5 text-2xl font-bold">{menuLabel(s)}</h3>
      {c?.bestFor && <p className="mt-1 text-xs font-semibold text-[var(--brand-ink)]">Best for: {c.bestFor}</p>}
      <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-dim">{c?.body ?? s.lead}</p>
      <div className="mt-5 flex items-center justify-between border-t border-hairline pt-4 text-sm">
        <span>{price(s)}</span>
        <Link href={href(s)} className="font-semibold text-[var(--brand-ink)] hover:underline">
          View {menuLabel(s)} →
        </Link>
      </div>
    </li>
  );
}

function Dots({ n }: { n: number }) {
  return (
    <span role="img" aria-label={`${n} of 3`} className="inline-flex gap-1">
      {[0, 1, 2].map((i) => (
        <span key={i} className={`size-2.5 rounded-full ${i < n ? "bg-[#222]" : "bg-[#d4d4cc]"}`} />
      ))}
    </span>
  );
}

export default function ServicesPage() {
  const cmp = overview.compare;
  const sec = overview.sections;
  return (
    <>
      {/* Hero */}
      <section aria-labelledby="services-title" className="relative isolate bg-black pt-32 pb-10 sm:pt-36">
        <div aria-hidden="true" className="wash-hero absolute inset-0 -z-10" />
        <div className="container-x grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16">
          <div>
            <Breadcrumbs items={[{ name: "Services", href: "/services" }]} />
            <h1 id="services-title" className="mt-7 text-[clamp(2.75rem,11vw,4.5rem)] leading-[1.02] font-bold tracking-tight lg:text-[5rem]">
              {servicesIndex.h1.before} <span className="accent">{servicesIndex.h1.accent}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">{overview.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ProposalButton>Get my free proposal →</ProposalButton>
              <Link href="/website-calculator" className="btn-ghost">
                Estimate my cost in 60s
              </Link>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
              {overview.bullets.map((b) => (
                <li key={b.before} className="flex items-center gap-2">
                  <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
                  {b.before} {b.strong && <strong className="text-white">{b.strong}</strong>}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[1.6rem] border border-white/10 bg-[linear-gradient(160deg,#141414,#0a0a0a)] p-7 sm:p-8">
            <h2 className="font-display text-xl font-bold">Every plan includes</h2>
            <ul className="mt-5 divide-y divide-white/10">
              {overview.includes.map((i) => (
                <li key={i} className="flex items-center gap-3 py-3 text-white/85">
                  <Tick /> {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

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
          <div className="mt-11 overflow-x-auto rounded-3xl border border-hairline bg-white">
            <table className="w-full min-w-[44rem] text-left text-sm">
              <thead className="bg-[#0b0b0b] text-white">
                <tr>
                  <td className="p-5" />
                  {cmp.platforms.map((p) => (
                    <th key={p} scope="col" className="p-5 font-display text-base font-bold">
                      {p}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                <tr>
                  <th scope="row" className="p-5 font-normal">
                    Best for
                  </th>
                  {cmp.bestFor.map((b, i) => (
                    <td key={i} className="p-5">
                      {b}
                    </td>
                  ))}
                </tr>
                {cmp.rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row" className="p-5 font-normal">
                      {r.label}
                    </th>
                    {r.dots.map((n, i) => (
                      <td key={i} className="p-5">
                        <Dots n={n} />
                        {r.notes?.[i] && <span className="ml-2 text-xs text-dim">{r.notes[i]}</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Websites */}
      <section id="cms" aria-labelledby="cms-title" className="theme-cream scroll-mt-40 pb-13 md:pb-16">
        <div className="container-x">
          <SectionHead id="cms-title" sub={sec.websites.sub}>
            {sec.websites.title}
          </SectionHead>
          <div className="mt-10">
            <PhotoBand>
              <Photo id={sec.websites.photo} alt="" sizes="(min-width: 1280px) 1216px, 100vw" />
            </PhotoBand>
          </div>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {groups.websites.map((s) => (
              <PlatformCard key={s.slug} s={s} />
            ))}
            <li className="flex flex-col justify-between rounded-3xl bg-[#0b0b0b] p-6 text-white">
              <div>
                <h3 className="text-2xl font-bold">Not sure which platform?</h3>
                <p className="mt-3 text-white/70">Tell us how you sell and who updates the site. We&apos;ll recommend the right platform on a free 15-minute call.</p>
              </div>
              <ProposalButton className="btn-primary mt-6 self-start">Get a recommendation</ProposalButton>
            </li>
          </ul>
        </div>
      </section>

      {/* Online stores */}
      <section id="stores" aria-labelledby="stores-title" className="theme-cream scroll-mt-40 pb-13 md:pb-16">
        <div className="container-x">
          <SectionHead id="stores-title" sub={sec.stores.sub}>
            {sec.stores.title}
          </SectionHead>
          <div className="mt-10">
            <PhotoBand>
              <Photo id={sec.stores.photo} alt="" sizes="(min-width: 1280px) 1216px, 100vw" />
            </PhotoBand>
          </div>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {groups.stores.map((s) => (
              <PlatformCard key={s.slug} s={s} />
            ))}
          </ul>
        </div>
      </section>

      {/* Custom builds */}
      <section id="custom" aria-labelledby="custom-title" className="section scroll-mt-40 bg-[#070707]">
        <div className="container-x">
          <SectionHead id="custom-title" sub={sec.custom.sub}>
            {sec.custom.title}
          </SectionHead>
          <div className="mt-10">
            <PhotoBand>
              <Photo id={sec.custom.photo} alt="" sizes="(min-width: 1280px) 1216px, 100vw" />
            </PhotoBand>
          </div>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {groups.custom.map((s) => {
              const c = cardBySlug[s.slug];
              return (
                <li key={s.slug} className="flex flex-col rounded-3xl border border-white/10 bg-[#0e0e0e] p-6">
                  <div className="flex flex-wrap gap-1.5">
                    {c?.tags?.map((t) => (
                      <Chip key={t} className="border-white/15 text-white/70">
                        {t}
                      </Chip>
                    ))}
                  </div>
                  <h3 className="mt-4 text-2xl leading-tight font-bold">{c?.title ?? s.name}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-dim">{c?.body ?? s.lead}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
                    <span>Quoted after a call</span>
                    <Link href={href(s)} className="font-semibold text-brand hover:underline">
                      {menuLabel(s)} development →
                    </Link>
                  </div>
                </li>
              );
            })}
            <li className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0e0e0e] p-6">
              <div>
                <h3 className="text-2xl font-bold">Not sure what you need?</h3>
                <p className="mt-3 text-dim">Tell us the problem. We&apos;ll suggest the simplest build that solves it, with a fixed quote.</p>
              </div>
              <Link href="/contact" className="btn-primary mt-6 self-start">
                Book a 15-min call
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* AI */}
      <section id="ai" aria-labelledby="ai-title" className="theme-cream section scroll-mt-40">
        <div className="container-x">
          <SectionHead id="ai-title" sub={sec.ai.sub}>
            {sec.ai.before} <span className="accent">{sec.ai.accent}</span>
          </SectionHead>
          <div className="mt-10">
            <PhotoBand>
              <Photo id={sec.ai.photo} alt="" sizes="(min-width: 1280px) 1216px, 100vw" />
            </PhotoBand>
          </div>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <li className="sm:col-span-2 lg:col-span-1 lg:row-span-2">
              <ChatMock className="h-full" />
            </li>
            {groups.ai.map((s) => (
              <li key={s.slug} className="flex flex-col rounded-3xl border border-hairline bg-white p-6">
                <h3 className="text-2xl font-bold">{s.name}</h3>
                <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-dim">{cardBySlug[s.slug]?.body ?? s.lead}</p>
                <Link href={href(s)} className="mt-5 border-t border-hairline pt-4 text-sm font-semibold text-[var(--brand-ink)] hover:underline">
                  View {s.name} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CRM & ERP */}
      <section id="crm" aria-labelledby="crm-title" className="section scroll-mt-40 bg-[#070707]">
        <div className="container-x">
          <SectionHead id="crm-title" sub={sec.crm.sub}>
            {sec.crm.title}
          </SectionHead>
          <div className="mt-10">
            <PhotoBand>
              <Photo id={sec.crm.photo} alt="" sizes="(min-width: 1280px) 1216px, 100vw" />
            </PhotoBand>
          </div>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {groups.crm.map((s) => (
              <li key={s.slug} className="flex flex-col rounded-3xl border border-white/10 bg-[#0e0e0e] p-6">
                <div className="h-7">{partnerBySlug[s.slug] && <PartnerBadge label={partnerBySlug[s.slug]} />}</div>
                <h3 className="mt-4 text-2xl font-bold">{menuLabel(s)}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-dim">{cardBySlug[s.slug]?.body ?? s.lead}</p>
                <Link href={href(s)} className="mt-5 border-t border-white/10 pt-4 text-sm font-semibold text-brand hover:underline">
                  View {menuLabel(s)} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SEO & Social */}
      <section id="seo" aria-labelledby="seo-title" className="theme-cream section scroll-mt-40">
        <div className="container-x">
          <SectionHead id="seo-title" sub={sec.grow.sub}>
            {sec.grow.before} <span className="accent">{sec.grow.accent}</span>
          </SectionHead>
          <ul className="mt-11 grid gap-5 lg:grid-cols-2">
            {groups.grow.map((s) => {
              const c = cardBySlug[s.slug];
              return (
                <li key={s.slug} id={kindOf(s) === "smm" ? "smm" : undefined} className="flex scroll-mt-40 flex-col rounded-3xl border border-hairline bg-white p-6 sm:p-7">
                  <div className="relative h-48 overflow-hidden rounded-2xl sm:h-56">
                    <Photo id={kindOf(s) === "smm" ? photos.phoneApps : photos.analytics} alt="" sizes="(min-width: 1024px) 40vw, 100vw" />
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
                    <Link href={href(s)} className="font-semibold text-[var(--brand-ink)] hover:underline">
                      View {kindOf(s) === "smm" ? "Social" : "SEO"} →
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Calculator promo */}
      <section aria-labelledby="calc-title" className="theme-cream pb-13 md:pb-16">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-8 rounded-[2rem] bg-[linear-gradient(110deg,var(--brand-tint),#0b0b0b_55%)] p-8 text-white sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 id="calc-title" className="font-display text-3xl font-bold sm:text-4xl">
                Not sure what it <span className="font-serif font-normal text-[var(--color-brand)] italic">will cost?</span>
              </h2>
              <p className="mt-3 text-lg text-white/70">Pick your pages and features and get an instant estimate in your currency.</p>
            </div>
            <Link href="/website-calculator" className="btn-primary">
              Open the calculator →
            </Link>
          </div>
        </div>
      </section>

      {/* Closing CTA with form */}
      <section aria-labelledby="cta-title" className="section bg-black">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">
          <div>
            <h2 id="cta-title" className="font-display text-4xl leading-[1.05] font-bold sm:text-5xl lg:text-6xl">
              Ready for a website that <span className="accent">brings customers?</span>
            </h2>
            <p className="mt-5 max-w-md text-lg text-dim">Tell us about your business. You&apos;ll get a free proposal with a fixed, itemised quote.</p>
            <TickList items={overview.ctaPoints} className="mt-8 text-white/85" />
          </div>
          <ContactForm />
        </div>
      </section>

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
