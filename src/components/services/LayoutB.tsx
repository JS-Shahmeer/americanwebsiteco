import Link from "next/link";
import type { ServiceC } from "@/content/services";
import { menuLabel } from "@/content/services";
import { kindOf, layoutB, partnerBySlug } from "@/content/service-layouts";
import { Photo } from "@/components/Photo";
import { pageVisuals } from "@/content/visuals";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { serviceCrumbs } from "@/content/service-categories";
import { RelatedArticles } from "@/components/inner/RelatedArticles";
import { ProposalButton } from "@/components/ProposalButton";
import { Icon } from "./Icon";
import { FaqList, ServiceSchema } from "./shared";
import {
  BundleStrip,
  ChatMock,
  Chip,
  FinalCta,
  IconTile,
  LeadCard,
  PartnerBadge,
  PhotoBand,
  SectionHead,
} from "./parts";

/** Pipeline board mock for CRM pages. */
function PipelineMock({ system }: { system: string }) {
  const cols = [
    { name: "New", cards: ["Website form", "WhatsApp chat"] },
    { name: "Qualified", cards: ["Quote request"] },
    { name: "Booked", cards: ["Site visit"] },
    { name: "Won", cards: ["Online order"] },
  ];
  return (
    <figure className="rounded-[1.4rem] bg-[#0b0b0b] p-5 text-white ring-1 ring-white/10">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <p className="text-sm font-semibold">{system} pipeline</p>
        <span className="flex items-center gap-1.5 text-xs text-brand">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />{" "}
          Synced with your website
        </span>
      </div>
      <div
        aria-hidden="true"
        className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        {cols.map((c) => (
          <div key={c.name} className="rounded-xl bg-white/[0.04] p-2.5">
            <p className="text-[0.7rem] font-semibold tracking-wide text-white/50 uppercase">
              {c.name}
            </p>
            <div className="mt-2 grid gap-2">
              {c.cards.map((x) => (
                <span
                  key={x}
                  className="rounded-lg bg-white/[0.07] px-2.5 py-2 text-xs"
                >
                  {x}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-4 text-[0.7rem] text-white/40">
        Example pipeline for illustration
      </figcaption>
    </figure>
  );
}

/**
 * Layout B, "AI & Integrations" (Figma light mix): AI Solutions and CRM & ERP pages.
 * Dark hero with a product mock, stat strip, photo, how-it-works flow, cream features,
 * integrations, safety, free plan band, roadmap, FAQ, bundle strip and closing CTA.
 */
export function LayoutB({ svc }: { svc: ServiceC }) {
  const name = menuLabel(svc);
  const kind = kindOf(svc) === "crm" ? "crm" : "ai";
  const d = layoutB[kind];
  const partner = partnerBySlug[svc.slug];
  const system = svc.h1.before;
  const v = pageVisuals(svc.slug);
  const band = v.hero ?? v.feature ?? svc.intro.photo;
  const side = v.hero && v.feature ? v.feature : undefined;

  return (
    <>
      {/* Hero */}
      <section
        aria-labelledby="svc-title"
        className="relative isolate bg-black pt-32 pb-13 sm:pt-36 md:pb-16 lg:pb-28"
      >
        <div aria-hidden="true" className="wash-hero absolute inset-0 -z-10" />
        <div className="container-x grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-14">
          <div>
            <Breadcrumbs items={serviceCrumbs(svc)} />
            {partner && (
              <p className="mt-6">
                <PartnerBadge label={partner} />
              </p>
            )}
            <h1
              id="svc-title"
              className={`${partner ? "mt-4" : "mt-7"} text-[clamp(2.6rem,10vw,4.25rem)] leading-[1.02] font-bold tracking-tight lg:text-[4.6rem]`}
            >
              {svc.h1.before} <span className="accent">{svc.h1.accent}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
              {svc.lead}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ProposalButton>Get my free plan →</ProposalButton>
              <a href="#how-title" className="btn-ghost">
                See how it works ↓
              </a>
            </div>
          </div>
          <div className="relative">
            {kind === "ai" ? (
              <ChatMock className="lg:mr-24" />
            ) : (
              <PipelineMock system={system} />
            )}
            {kind === "ai" && (
              <LeadCard className="mt-4 lg:absolute lg:right-0 lg:-bottom-16 lg:mt-0 lg:w-72" />
            )}
          </div>
        </div>
      </section>

      {/* Stat strip */}
      <div className="bg-black pb-13 md:pb-16">
        <div className="container-x">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.4rem] bg-white/10 lg:grid-cols-4">
            {d.stats.map((s) => (
              <div key={s.value} className="bg-[#0b0b0b] p-6">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-bold text-brand">
                  {s.value}
                </dd>
                <dd className="mt-1 text-sm text-white/70">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Intro + photo */}
      <section
        aria-labelledby="intro-title"
        className="bg-black pb-13 md:pb-16"
      >
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
            <h2
              id="intro-title"
              className="font-display text-3xl leading-tight font-bold sm:text-4xl"
            >
              {svc.intro.before}{" "}
              <span className="accent">{svc.intro.accent}</span>{" "}
              {svc.intro.after}
            </h2>
            <p className="leading-relaxed text-dim">{svc.intro.body}</p>
          </div>
          <div className="mt-10">
            <PhotoBand>
              <Photo
                id={band}
                alt=""
                sizes="(min-width: 1280px) 1216px, 100vw"
              />
            </PhotoBand>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        aria-labelledby="how-title"
        className="theme-cream section scroll-mt-24"
      >
        <div className="container-x">
          <SectionHead id="how-title" sub={d.flowSub}>
            How it <span className="accent">works</span>
          </SectionHead>
          <ol className="mt-11 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {d.flow.map((s, i) => (
              <li
                key={s.title}
                className="relative rounded-3xl border border-hairline bg-white p-6"
              >
                <IconTile name={s.icon} className="size-11" />
                <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-dim">
                  {s.body}
                </p>
                {i < d.flow.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 -right-3 z-10 hidden size-6 -translate-y-1/2 place-items-center rounded-full bg-brand text-xs font-bold text-on-brand lg:grid"
                  >
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What's included */}
      <section
        aria-labelledby="features-title"
        className="theme-cream pb-13 md:pb-16"
      >
        <div className="container-x">
          <SectionHead id="features-title" sub={svc.featuresBody}>
            What&apos;s <span className="accent">included</span>
          </SectionHead>
          <p className="mt-3 text-lg font-semibold">{svc.featuresTitle}</p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {svc.features.map((f) => (
              <li
                key={f.title}
                className="rounded-3xl border border-hairline bg-white p-7"
              >
                <IconTile name={f.icon} />
                <h3 className="mt-5 text-2xl leading-tight font-bold">
                  {f.title}
                </h3>
                <p className="mt-2 leading-relaxed text-dim">{f.body}</p>
              </li>
            ))}
          </ul>
          {d.channels.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="mr-2 text-sm font-semibold">
                Works where your customers are
              </span>
              {d.channels.map((c) => (
                <Chip key={c} className="border-[#cfcfc6] bg-white text-[#333]">
                  {c}
                </Chip>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Integrations */}
      <section aria-labelledby="tools-title" className="section bg-black">
        <div className="container-x flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <h2
              id="tools-title"
              className="font-display text-4xl font-bold sm:text-5xl"
            >
              Plugs into <span className="accent">your tools</span>
            </h2>
            <p className="mt-3 text-lg text-dim">{d.toolsSub}</p>
          </div>
          <ul className="flex max-w-2xl flex-wrap gap-2.5 lg:justify-end">
            {d.tools.map((t) => (
              <li
                key={t}
                className="rounded-full border border-white/10 bg-[#0e0e0e] px-4 py-2 text-sm"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Safety */}
      <section
        aria-labelledby="safety-title"
        className="bg-black pb-13 md:pb-16"
      >
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.6fr] lg:gap-14">
          <div>
            <p className="text-sm font-semibold tracking-[0.12em] text-brand uppercase">
              Safe and under control
            </p>
            <h2
              id="safety-title"
              className="mt-4 font-display text-4xl leading-[1.05] font-bold sm:text-5xl"
            >
              {d.safety.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-dim">
              {d.safety.body}
            </p>
            {side && (
              <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-3xl lg:block">
                <Photo id={side} alt="" sizes="35vw" />
              </div>
            )}
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {d.safety.cards.map((c) => (
              <li
                key={c.title}
                className="rounded-3xl border border-white/10 bg-[#0e0e0e] p-6"
              >
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-xl bg-brand/15 text-brand"
                >
                  <Icon name="shield" className="size-5" />
                </span>
                <h3 className="mt-4 text-xl font-bold">{c.title}</h3>
                <p className="mt-1.5 leading-relaxed text-dim">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Free plan band */}
      <section
        aria-labelledby="offer-title"
        className="bg-brand py-13 text-on-brand md:py-16"
      >
        <div className="container-x flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <h2
              id="offer-title"
              className="font-display text-3xl leading-tight font-bold sm:text-5xl"
            >
              {svc.ctaCard.title}
            </h2>
            <p className="mt-4 text-lg opacity-80">{svc.ctaCard.body}</p>
          </div>
          <ProposalButton className="btn bg-on-brand px-7 py-3.5 text-brand hover:-translate-y-0.5">
            Get my free plan →
          </ProposalButton>
        </div>
      </section>

      {/* Roadmap */}
      <section
        aria-labelledby="blueprint-title"
        className="theme-cream section"
      >
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <div>
            <h2
              id="blueprint-title"
              className="font-display text-4xl leading-[1.05] font-bold sm:text-5xl"
            >
              {svc.blueprint.before}{" "}
              <span className="accent">{svc.blueprint.accent}</span>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-dim">
              {svc.blueprint.body}
            </p>
          </div>
          <ol className="relative grid gap-4 before:absolute before:top-4 before:bottom-4 before:left-[0.6875rem] before:w-px before:bg-[#cfcfc6]">
            {svc.blueprint.steps.map((s, i) => (
              <li key={s.tab} className="relative pl-10">
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-1 size-3.5 rounded-full bg-[var(--brand-ink)] ring-4 ring-[#f5f5ef]"
                />
                <div className="flex gap-5 rounded-3xl border border-hairline bg-white p-4 sm:p-5">
                  <div className="relative hidden aspect-square w-28 shrink-0 overflow-hidden rounded-2xl sm:block">
                    <Photo id={v.process?.[i] ?? s.photo} alt="" sizes="112px" />
                  </div>
                  <div className="self-center p-2 sm:p-0">
                    <h3 className="text-xl font-bold sm:text-2xl">{s.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-dim">{s.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="section bg-black">
        <div className="container-x grid gap-10 lg:grid-cols-[0.75fr_1.6fr] lg:gap-16">
          <div>
            <h2
              id="faq-title"
              className="font-display text-4xl font-bold sm:text-5xl"
            >
              <span className="accent">Questions</span>
            </h2>
            <p className="mt-4 text-lg text-dim">
              Can&apos;t find your answer? Ask us on a free 15-minute call.
            </p>
            <Link href="/contact" className="btn-primary mt-6">
              Book a call
            </Link>
          </div>
          <FaqList faqs={svc.faqs} variant="cards" />
        </div>
      </section>

      <BundleStrip className="theme-cream" />
      <RelatedArticles href={`/services/${svc.slug}`} />

      <FinalCta
        before={svc.cta.before}
        accent={svc.cta.accent}
        sub={`A free plan showing what ${name} would do for your business. No obligation.`}
        photo={v.cta}
      >
        <ProposalButton>Get my free plan →</ProposalButton>
        <Link href="/contact" className="btn-ghost">
          Book a 15-min call
        </Link>
      </FinalCta>

      <ServiceSchema svc={svc} items={svc.features.map((f) => f.title)} />
    </>
  );
}
