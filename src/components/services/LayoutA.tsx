import Link from "next/link";
import type { ServiceA, ServiceB } from "@/content/services";
import { menuLabel, formOptionBySlug } from "@/content/services";
import { buildSteps, buildWeeks, fitBySlug, heroStats, kindOf, mockBySlug, partnerBySlug, tiersA } from "@/content/service-layouts";
import { Photo } from "@/components/Photo";
import { pageVisuals } from "@/content/visuals";
import { photos } from "@/content/site";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { serviceCrumbs } from "@/content/service-categories";
import { RelatedArticles } from "@/components/inner/RelatedArticles";
import { ContactForm } from "@/components/home/ContactForm";
import { ProposalButton } from "@/components/ProposalButton";
import { FaqList, ServiceSchema } from "./shared";
import { BundleStrip, Chip, FinalCta, IconTile, PartnerBadge, SectionHead, TierCards } from "./parts";

/**
 * Layout A, "Platform & Build" (Figma light mix): CMS websites, online stores and custom builds.
 * Dark hero with an inline proposal form, browser mock, cream service cards, fit check,
 * packages, build timeline, FAQ, bundle strip and closing CTA.
 */
export function LayoutA({ svc }: { svc: ServiceA | ServiceB }) {
  const name = menuLabel(svc);
  const kind = kindOf(svc);
  const cards = svc.template === "b" ? svc.platforms : svc.subServices;
  const tags = svc.template === "b" ? svc.offerings : svc.capabilities;
  const fitTitle = svc.template === "b" ? <>{svc.approachTitle}</> : <>{svc.solutionsTitle.before} <span className="accent">{svc.solutionsTitle.accent}</span></>;
  const fitBody = svc.template === "b" ? svc.approachBody : svc.solutionsBody;
  const fit = fitBySlug[svc.slug];
  const partner = partnerBySlug[svc.slug];
  const mock = mockBySlug(svc);
  const weeks = buildWeeks(svc);
  const steps = buildSteps.map((s, i) => ({ ...s, body: svc.template === "b" ? (svc.process[i]?.body ?? s.body) : s.body }));
  const noun = kind === "store" ? "store" : kind === "custom" ? "build" : "site";
  const v = pageVisuals(svc.slug);
  const stepFallback = [photos.stickyPlanning, photos.wireframe, photos.code, photos.highFive];
  const stepPhotos = v.process ? steps.map((_, i) => v.process?.[i] ?? stepFallback[i]) : null;

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="svc-title" className="relative isolate bg-black pt-32 pb-10 sm:pt-36">
        <div aria-hidden="true" className="wash-hero absolute inset-0 -z-10" />
        <div className="container-x grid gap-12 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
          <div>
            <Breadcrumbs items={serviceCrumbs(svc)} />
            {partner && (
              <p className="mt-6">
                <PartnerBadge label={partner} />
              </p>
            )}
            <h1 id="svc-title" className={`${partner ? "mt-4" : "mt-7"} text-[clamp(2.6rem,10vw,4.25rem)] leading-[1.02] font-bold tracking-tight lg:text-[4.6rem]`}>
              {svc.h1.before} <span className="accent">{svc.h1.accent}</span>
              {"after" in svc.h1 && svc.h1.after ? <> {svc.h1.after}</> : null}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">{svc.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ProposalButton>Get my free proposal →</ProposalButton>
              <Link href="/website-calculator" className="btn-ghost">
                Estimate my cost
              </Link>
            </div>
            <dl className="mt-9 flex flex-wrap gap-x-9 gap-y-5">
              {heroStats(svc).map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-[1.75rem] leading-tight font-bold">{s.value}</dd>
                  <dd className="text-sm text-white/70">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:pt-6">
            <ContactForm service={formOptionBySlug[svc.slug]} title={`Get a free ${name} proposal`} />
          </div>
        </div>
      </section>

      {/* Browser mock */}
      <div className="bg-black pb-13 md:pb-16">
        <div className="container-x">
          <div className="overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#0f0f0f]">
            <div aria-hidden="true" className="flex h-9 items-center gap-1.5 bg-[#161616] px-4">
              <span className="size-2.5 rounded-full bg-[#333]" />
              <span className="size-2.5 rounded-full bg-[#333]" />
              <span className="size-2.5 rounded-full bg-[#333]" />
              <span className="ml-3 text-xs text-[#666]">{mock.url}</span>
            </div>
            <div className="grid md:grid-cols-[0.8fr_1.2fr]">
              <div aria-hidden="true" className="flex flex-col justify-center p-8 lg:p-10">
                <p className="text-xs font-semibold tracking-[0.14em] text-brand uppercase">{mock.kicker}</p>
                <p className="mt-3 font-display text-3xl leading-tight font-bold lg:text-[2.6rem]">{mock.title}</p>
                <span className="mt-7 inline-flex h-11 w-40 items-center justify-center rounded-full bg-brand text-sm font-semibold text-on-brand">
                  {kind === "store" ? "Shop now" : kind === "custom" ? "Open dashboard" : "Book now"}
                </span>
              </div>
              <div className="p-3 md:p-5">
                <div className="relative h-60 overflow-hidden rounded-2xl sm:h-80 lg:h-[24rem]">
                  <Photo id={v.hero ?? svc.heroPhoto} alt={`Example ${name} ${noun}`} sizes="(min-width: 768px) 60vw, 100vw" priority />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* What we do */}
      <section aria-labelledby="intro-title" className="theme-cream section">
        <div className="container-x">
          <SectionHead id="intro-title" sub={`Pick one or combine them. Every ${noun} includes SEO basics, analytics and a mobile-first design.`}>
            What we do <span className="accent">on {name}</span>
          </SectionHead>
          <ul className={`mt-11 grid gap-5 sm:grid-cols-2 ${cards.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
            {cards.map((c) => (
              <li key={c.title} className="flex flex-col rounded-3xl border border-hairline bg-white p-7 shadow-[0_1px_1px_rgb(0_0_0/0.04)]">
                <IconTile name={c.icon} />
                <h3 className="mt-5 text-2xl leading-tight font-bold">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-dim">{c.body}</p>
              </li>
            ))}
          </ul>
          <ul aria-label={`${name} capabilities`} className="mt-6 flex flex-wrap gap-2">
            {tags.map((t) => (
              <li key={t}>
                <Chip className="border-[#cfcfc6] text-[#333]">{t}</Chip>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Is it right for you? */}
      <section aria-labelledby="solutions-title" className="section bg-[#070707]">
        <div className="container-x grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p className="text-sm font-semibold tracking-[0.12em] text-brand uppercase">Is {name} right for you?</p>
            <h2 id="solutions-title" className="mt-4 font-display text-4xl leading-[1.05] font-bold sm:text-5xl">
              {fitTitle}
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-dim">
              {fitBody.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </div>
          {(fit || v.feature) && (
            <div className="grid gap-3.5">
              {v.feature && (
                <div className="relative h-56 overflow-hidden rounded-3xl sm:h-64">
                  <Photo id={v.feature} alt="" sizes="(min-width: 1024px) 45vw, 100vw" />
                </div>
              )}
              {fit && (
                <>
              <div className="rounded-3xl border border-white/10 bg-[#0e0e0e] px-6 py-5">
                <p className="text-sm font-semibold text-brand">Great fit if</p>
                <p className="mt-1 text-white/85">{fit.good}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#0e0e0e] px-6 py-5">
                <p className="text-sm font-semibold text-white/60">Consider instead</p>
                <p className="mt-1 text-white/85">
                  {fit.instead.map((o, i) => (
                    <span key={o.name}>
                      {i > 0 && " · "}
                      <strong>{o.name}</strong> {o.why}
                    </span>
                  ))}
                </p>
              </div>
                </>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Packages + build timeline */}
      <section aria-labelledby="packages-title" className="theme-cream section">
        <div className="container-x">
          <SectionHead id="packages-title" sub="Fixed, itemised quotes. Exact price after a 15-minute call.">
            {name} <span className="accent">packages</span>
          </SectionHead>
          <div className="mt-11">
            <TierCards tiers={tiersA(svc)} tone="light" idPrefix="pkg" />
          </div>
        </div>
      </section>
      <section aria-labelledby="process-title" className="theme-cream pb-13 md:pb-16">
        <div className="container-x">
          <SectionHead id="process-title" sub="One dedicated contact and an update from us every week.">
            How we build <span className="accent">your {noun}</span>
          </SectionHead>
          <ol className="mt-11 grid border-t border-[#cfcfc6] sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="relative pt-8 pr-6 pb-6">
                <span aria-hidden="true" className="absolute -top-1.5 left-0 size-3 rounded-full bg-[var(--brand-ink)]" />
                {stepPhotos && (
                  <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-2xl">
                    <Photo id={stepPhotos[i]} alt="" sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" />
                  </div>
                )}
                <h3 className="text-2xl font-bold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-dim">{s.body}</p>
                <span className="mt-4 inline-flex rounded-full bg-brand px-3 py-1 text-[0.8rem] font-semibold text-on-brand">{weeks[i]}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="theme-cream section">
        <div className="container-x grid gap-10 lg:grid-cols-[0.75fr_1.6fr] lg:gap-16">
          <div>
            <h2 id="faq-title" className="font-display text-4xl leading-[1.05] font-bold sm:text-5xl">
              {name} <span className="accent">questions</span>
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

      <FinalCta before={svc.cta.before} accent={kind === "store" ? svc.cta.accent.replace("website", "store") : svc.cta.accent} sub="Free proposal with a fixed, itemised quote within 1 business day." />

      <ServiceSchema svc={svc} items={cards.map((c) => c.title)} />
    </>
  );
}
