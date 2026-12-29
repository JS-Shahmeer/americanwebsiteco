import Link from "next/link";
import type { ServiceC } from "@/content/services";
import { menuLabel } from "@/content/services";
import { kindOf, layoutC } from "@/content/service-layouts";
import { Photo } from "@/components/Photo";
import { pageVisuals } from "@/content/visuals";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { serviceCrumbs } from "@/content/service-categories";
import { RelatedArticles } from "@/components/inner/RelatedArticles";
import { ProposalButton } from "@/components/ProposalButton";
import { Icon } from "./Icon";
import { FaqList, ServiceSchema } from "./shared";
import { BundleStrip, Chip, FinalCta, IconTile, PhotoBand, SectionHead, TierCards } from "./parts";
import { VisibilityCheck } from "./VisibilityCheck";

/** Search results illustration for the SEO hero. */
function SearchMock() {
  return (
    <figure className="grid gap-4">
      <div className="rounded-2xl bg-white p-5 text-[#0b0b0b] shadow-2xl shadow-black/40">
        <p className="text-[0.7rem] font-semibold tracking-wide text-[#5b5b55] uppercase">Google · “dentist near me”</p>
        <div className="mt-3 grid gap-2">
          <div className="flex items-center justify-between rounded-xl bg-[var(--brand-tint)] px-4 py-3 text-white ring-2 ring-brand">
            <div>
              <p className="font-semibold">Your business</p>
              <p className="text-xs text-white/70">Open now · 0.8 mi</p>
            </div>
            <Icon name="map" className="size-5 text-brand" />
          </div>
          {["Map pack result", "Map pack result"].map((r, i) => (
            <div key={i} aria-hidden="true" className="flex items-center gap-3 rounded-xl bg-black/[0.04] px-4 py-3">
              <span className="h-2.5 w-28 rounded bg-black/15" />
              <span className="h-2.5 w-12 rounded bg-black/10" />
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-2xl bg-[#0b0b0b] p-5 text-white ring-1 ring-white/10 sm:ml-10">
        <p className="text-[0.7rem] font-semibold tracking-wide text-white/50 uppercase">ChatGPT · “best dentist in Austin?”</p>
        <p className="mt-2 font-semibold text-brand">Recommends your business</p>
        <p className="mt-1 text-sm text-white/70">“...known for same-day appointments and friendly staff...”</p>
      </div>
      <figcaption className="text-xs text-white/40">Illustration of the goal, not a real result</figcaption>
    </figure>
  );
}

/** Social post illustration for the social media hero. */
function SocialMock() {
  return (
    <figure className="grid gap-4">
      <div className="overflow-hidden rounded-2xl bg-white text-[#0b0b0b] shadow-2xl shadow-black/40">
        <div className="flex items-center gap-3 p-4">
          <span aria-hidden="true" className="size-9 rounded-full bg-[conic-gradient(#f9ce34,#ee2a7b,#6228d7,#f9ce34)] p-0.5">
            <span className="block size-full rounded-full bg-white" />
          </span>
          <div>
            <p className="text-sm font-semibold">yourbrand</p>
            <p className="text-xs text-[#5b5b55]">Sponsored · Austin, TX</p>
          </div>
        </div>
        <div className="relative h-44">
          <Photo id={layoutC.smm.photo} alt="" sizes="(min-width: 1024px) 30vw, 90vw" />
        </div>
        <div className="flex items-center justify-between p-4 text-sm">
          <span className="font-semibold">New season menu is here</span>
          <span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-on-brand">Book now</span>
        </div>
      </div>
      <div className="rounded-2xl bg-[#0b0b0b] p-5 text-white ring-1 ring-white/10 sm:ml-10">
        <p className="text-[0.7rem] font-semibold tracking-wide text-white/50 uppercase">Direct message</p>
        <p className="mt-2 font-semibold text-brand">“Do you have a table for 4 on Friday?”</p>
        <p className="mt-1 text-sm text-white/70">Answered and sent to your booking page.</p>
      </div>
      <figcaption className="text-xs text-white/40">Illustration of the goal, not a real result</figcaption>
    </figure>
  );
}

/**
 * Layout C, "Marketing & Retainer" (Figma light mix): SEO and social media pages.
 * Dark hero with a free-check form and illustration, facts, photo, cream feature bento,
 * timeline, reporting, monthly plans, why us, FAQ, bundle strip and closing CTA with the check form.
 */
export function LayoutC({ svc }: { svc: ServiceC }) {
  const name = menuLabel(svc);
  const d = layoutC[kindOf(svc) === "smm" ? "smm" : "seo"];
  const top = svc.features[d.mostRequested];
  const rest = svc.features.filter((_, i) => i !== d.mostRequested);
  const v = pageVisuals(svc.slug);
  const bento = v.feature ?? v.cta ?? svc.ctaCard.photo;
  const ctaPhoto = v.feature ? v.cta : undefined;

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="svc-title" className="relative isolate bg-black pt-32 pb-13 sm:pt-36 md:pb-16">
        <div aria-hidden="true" className="wash-hero absolute inset-0 -z-10" />
        <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-14">
          <div>
            <Breadcrumbs items={serviceCrumbs(svc)} />
            <h1 id="svc-title" className="mt-7 text-[clamp(2.6rem,10vw,4.25rem)] leading-[1.02] font-bold tracking-tight lg:text-[4.6rem]">
              {svc.intro.before} <span className="accent">{svc.intro.accent}</span> {svc.intro.after.replace(/\.$/, "")}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">{svc.lead}</p>
            <div className="mt-8 max-w-xl rounded-3xl border border-white/10 bg-[#0e0e0e] p-5 sm:p-6">
              <p className="font-display text-xl font-bold">{d.check.title}</p>
              <div className="mt-4">
                <VisibilityCheck label={d.check.title} placeholder={d.check.placeholder} button={d.check.button} />
              </div>
              <p className="mt-3 text-sm text-white/60">{d.check.note}</p>
            </div>
          </div>
          {kindOf(svc) === "smm" ? <SocialMock /> : <SearchMock />}
        </div>
      </section>

      {/* Facts + intro + photo */}
      <section aria-labelledby="intro-title" className="bg-black pb-13 md:pb-16">
        <div className="container-x">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.4rem] bg-white/10 lg:grid-cols-4">
            {svc.facts.map((f) => (
              <div key={f.value} className="bg-[#0b0b0b] p-6">
                <dt className="font-display text-2xl font-bold text-brand sm:text-3xl">{f.value}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-white/70">{f.label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-16">
            <h2 id="intro-title" className="font-display text-3xl leading-tight font-bold sm:text-4xl">
              {svc.h1.before} <span className="accent">{svc.h1.accent}</span>: {svc.intro.sub}
            </h2>
            <p className="leading-relaxed text-dim">{svc.intro.body}</p>
          </div>
          <div className="mt-10">
            <PhotoBand>
              <Photo id={v.hero ?? svc.intro.photo} alt="" sizes="(min-width: 1280px) 1216px, 100vw" />
            </PhotoBand>
          </div>
        </div>
      </section>

      {/* Feature bento */}
      <section aria-labelledby="features-title" className="theme-cream section">
        <div className="container-x">
          <SectionHead id="features-title" sub={d.featuresSub}>
            {svc.featuresTitle}
          </SectionHead>
          <ul className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <li className="overflow-hidden rounded-3xl border border-hairline bg-white md:col-span-2 lg:row-span-2">
              <div className="relative h-52 lg:h-64">
                <Photo id={bento} alt="" sizes="(min-width: 1024px) 40vw, 100vw" />
              </div>
              <div className="p-7">
                <span className="rounded-md bg-brand px-2.5 py-1 text-[0.7rem] font-bold tracking-wide text-on-brand uppercase">Most requested</span>
                <h3 className="mt-4 text-3xl font-bold">{top.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-dim">{top.body}</p>
              </div>
            </li>
            {rest.map((f) => (
              <li key={f.title} className="rounded-3xl border border-hairline bg-white p-7">
                <IconTile name={f.icon} />
                <h3 className="mt-5 text-2xl leading-tight font-bold">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-dim">{f.body}</p>
              </li>
            ))}
            <li className="flex flex-col justify-between gap-4 rounded-3xl bg-[#0b0b0b] p-7 text-white sm:flex-row sm:items-center md:col-span-2 lg:col-span-3">
              <h3 className="text-2xl font-bold">Not sure where to start?</h3>
              <ProposalButton className="text-left font-semibold text-[var(--color-brand)] underline-offset-4 hover:underline">
                The {d.check.title.toLowerCase()} tells you in a day →
              </ProposalButton>
            </li>
          </ul>
        </div>
      </section>

      {/* What to expect, when */}
      <section aria-labelledby="blueprint-title" className="theme-cream pb-13 md:pb-16">
        <div className="container-x">
          <SectionHead id="blueprint-title" sub={d.expectSub}>
            What to expect, <span className="accent">when</span>
          </SectionHead>
          <ol className="mt-11 grid border-t border-[#cfcfc6] sm:grid-cols-2 lg:grid-cols-5">
            {svc.blueprint.steps.map((s, i) => (
              <li key={s.tab} className="relative pt-8 pr-6 pb-4">
                <span aria-hidden="true" className="absolute -top-1.5 left-0 size-3 rounded-full bg-[var(--brand-ink)]" />
                <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-2xl">
                  <Photo id={v.process?.[i] ?? s.photo} alt="" sizes="(min-width: 1024px) 18vw, (min-width: 640px) 45vw, 90vw" />
                </div>
                <p className="text-xs font-bold tracking-[0.12em] text-[var(--brand-ink)] uppercase">{d.when[i]}</p>
                <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
                <p className="mt-1.5 leading-relaxed text-dim">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Reporting */}
      <section aria-labelledby="report-title" className="section bg-black">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.3fr] lg:items-center lg:gap-16">
          <div>
            <p className="text-sm font-semibold tracking-[0.12em] text-brand uppercase">Reporting</p>
            <h2 id="report-title" className="mt-4 font-display text-4xl leading-[1.05] font-bold sm:text-5xl">
              Reports in <span className="accent">plain English</span>
            </h2>
            <p className="mt-4 text-lg text-dim">Every month: what we did, what moved, and what&apos;s next.</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {d.report.chips.map((c) => (
                <li key={c}>
                  <Chip className="border-white/15 text-white/85">{c}</Chip>
                </li>
              ))}
            </ul>
          </div>
          <figure className="rounded-[1.6rem] border border-white/10 bg-[#0e0e0e] p-6">
            <div className="flex items-center justify-between">
              <p className="font-semibold">{d.report.chart}</p>
              <span className="text-xs text-white/40">Sample report layout</span>
            </div>
            <div aria-hidden="true" className="mt-6 flex h-40 items-end gap-2">
              {[28, 34, 30, 42, 47, 45, 56, 61, 66, 72, 78, 88].map((h, i) => (
                <span key={i} className="flex-1 rounded-t-md bg-brand/80" style={{ height: `${h}%`, opacity: 0.35 + i * 0.055 }} />
              ))}
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {d.report.metrics.map((m) => (
                <li key={m} className="rounded-xl bg-white/[0.04] p-3 text-sm text-white/70">
                  <span aria-hidden="true" className="mb-2 block h-2 w-10 rounded bg-brand/60" />
                  {m}
                </li>
              ))}
            </ul>
            <figcaption className="sr-only">Sample layout of the monthly report, without client data</figcaption>
          </figure>
        </div>
      </section>

      {/* Monthly plans */}
      <section aria-labelledby="plans-title" className="theme-cream section">
        <div className="container-x">
          <SectionHead id="plans-title" sub="Fixed monthly scope. No lock-in contracts.">
            Monthly <span className="accent">plans</span>
          </SectionHead>
          <div className="mt-11">
            <TierCards tiers={d.plans} tone="light" unit="/month" idPrefix="plan" />
          </div>
        </div>
      </section>

      {/* Why us */}
      <section aria-labelledby="why-title" className="section bg-black">
        <div className="container-x">
          <h2 id="why-title" className="h2">
            Why <span className="accent">us</span>
          </h2>
          <ul className="mt-11 grid gap-5 md:grid-cols-3">
            {svc.why.map((w, i) => (
              <li key={w.title} className="rounded-3xl border border-white/10 bg-[#0e0e0e] p-7">
                <span aria-hidden="true" className="grid size-12 place-items-center rounded-2xl bg-brand text-on-brand">
                  <Icon name={["sparkle", "doc", "shield"][i] ?? "star"} className="size-6" />
                </span>
                <h3 className="mt-5 text-2xl leading-tight font-bold">
                  {w.title} <span className="text-brand">{w.accent}</span>
                </h3>
                <p className="mt-2 leading-relaxed text-dim">{w.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="theme-cream section">
        <div className="container-x grid gap-10 lg:grid-cols-[0.75fr_1.6fr] lg:gap-16">
          <div>
            <h2 id="faq-title" className="font-display text-4xl font-bold sm:text-5xl">
              <span className="accent">Questions</span>
            </h2>
            <p className="mt-4 text-lg text-dim">Can&apos;t find your answer? Ask us on a free 15-minute call.</p>
            <Link href="/contact" className="btn-primary mt-6">
              Book a call
            </Link>
          </div>
          <FaqList faqs={svc.faqs} variant="cards" />
        </div>
      </section>

      <BundleStrip />
      <RelatedArticles href={`/services/${svc.slug}`} className="theme-cream" />

      <FinalCta before={svc.cta.before} accent={svc.cta.accent} sub={`Start with a ${d.check.title.toLowerCase()}. No obligation.`} photo={ctaPhoto}>
        <div className="w-full max-w-xl text-left">
          <VisibilityCheck label={d.check.title} placeholder={d.check.placeholder} button={d.check.button} tone="light" />
        </div>
      </FinalCta>

      <ServiceSchema svc={svc} items={svc.features.map((f) => f.title)} />
    </>
  );
}
