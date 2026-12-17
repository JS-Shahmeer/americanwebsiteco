import Link from "next/link";
import type { ServiceA } from "@/content/services";
import { site } from "@/content/site";
import { Photo } from "@/components/Photo";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { CtaBand } from "@/components/inner/CtaBand";
import { Icon } from "./Icon";
import { BundleBand } from "./BundleBand";
import { ProposalButton } from "@/components/ProposalButton";
import { ArrowUpRight, FaqList, ServiceSchema } from "./shared";

/** Template 1: photo hero with a dark title box, sticky intro + 2x2 sub-services, photo band, solutions, circle facts, bundle band, dark FAQ. */
export function TemplateA({ svc }: { svc: ServiceA }) {
  return (
    <>
      {/* Hero: full-bleed photo with a dark title box */}
      <section aria-labelledby="svc-title" className="relative isolate flex min-h-[88svh] items-end overflow-hidden pt-32 pb-10 sm:pb-16">
        <div className="absolute inset-0 -z-10">
          <Photo id={svc.heroPhoto} alt="" sizes="100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />
        </div>
        <div className="container-x">
          <div className="max-w-4xl rounded-3xl bg-black/85 p-5 backdrop-blur-sm sm:rounded-[2rem] sm:p-12">
            <Breadcrumbs items={[{ name: "Services", href: "/services" }, { name: svc.name, href: `/services/${svc.slug}` }]} />
            <h1 id="svc-title" className="mt-6 text-4xl leading-[1.04] font-bold sm:text-6xl lg:text-7xl">
              {svc.h1.before} <span className="accent">{svc.h1.accent}</span> {svc.h1.after}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-dim sm:text-xl">{svc.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ProposalButton>
                Get a free quote <ArrowUpRight className="size-4" />
              </ProposalButton>
              <Link href="/website-calculator" className="btn-ghost">Estimate my cost</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Intro: sticky heading + sub-services */}
      <section aria-labelledby="intro-title" className="section theme-light">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 id="intro-title" className="h2">{svc.introTitle}</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-dim">
              Four ways we help, each available on its own or as part of one joined-up project.
            </p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-[2rem] border border-hairline bg-hairline sm:grid-cols-2">
            {svc.subServices.map((s) => (
              <li key={s.title} className="group flex flex-col bg-white p-8 transition hover:bg-card lg:p-10">
                <span className="grid size-16 place-items-center rounded-2xl bg-black text-brand transition group-hover:bg-brand group-hover:text-on-brand">
                  <Icon name={s.icon} />
                </span>
                <h3 className="mt-8 text-2xl font-bold">{s.title}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-dim">{s.body}</p>
                <ProposalButton className="mt-8 inline-flex items-center gap-2 self-start font-semibold">
                  Ask about this<span className="sr-only">: {s.title}</span> <ArrowUpRight className="size-4 transition group-hover:rotate-45" />
                </ProposalButton>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Photo band with a black heading box */}
      <section aria-labelledby="band-title" className="relative isolate overflow-hidden">
        <div className="relative h-[60svh] min-h-96 sm:h-[75svh]">
          <Photo id={svc.bandPhoto} alt={`${svc.name} work in progress`} sizes="100vw" />
        </div>
        <div className="container-x relative -mt-28 sm:-mt-40">
          <div className="max-w-3xl rounded-t-[2rem] bg-black px-7 pt-10 pb-4 sm:px-12 sm:pt-14">
            <h2 id="band-title" className="h2">
              {svc.bandTitle.before} <span className="accent">{svc.bandTitle.accent}</span>
            </h2>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section aria-labelledby="solutions-title" className="bg-black pt-12 pb-24 md:pb-32">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <h2 id="solutions-title" className="font-display text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">
            <span className="text-reveal">{`${svc.solutionsTitle.before} ${svc.solutionsTitle.accent}.`}</span>
          </h2>
          <div>
            <div className="space-y-5 text-lg leading-relaxed text-dim">
              {svc.solutionsBody.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
              {svc.capabilities.map((c) => (
                <li key={c} className="flex items-center gap-3 border-b border-hairline py-4 font-medium">
                  <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Facts in circles */}
      <section aria-label={`${svc.name} at a glance`} className="theme-light py-13 md:py-16">
        <dl className="container-x grid gap-6 sm:grid-cols-3">
          {svc.facts.map((f) => (
            <div key={f.label} className="relative mx-auto grid aspect-square w-full max-w-72 place-items-center rounded-full border border-hairline text-center">
              <div className="flex flex-col-reverse px-8">
                <dt className="mt-2 text-sm text-dim">{f.label}</dt>
                <dd className="font-display text-6xl font-bold sm:text-7xl">{f.value}</dd>
              </div>
              <span aria-hidden="true" className="absolute top-6 right-10 size-3 rounded-full bg-brand" />
            </div>
          ))}
        </dl>
      </section>

      <BundleBand />

      {/* Dark FAQ with a call-to-action column */}
      <section aria-labelledby="faq-title" className="section bg-band">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 id="faq-title" className="h2">
              Frequently asked <span className="accent">questions</span>
            </h2>
            <div className="mt-10 rounded-[2rem] bg-black p-8">
              <p className="font-display text-2xl font-bold">Still have a question?</p>
              <p className="mt-3 leading-relaxed text-dim">Talk to a senior designer, not a salesperson. We reply within one business day.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ProposalButton>Contact us</ProposalButton>
                <a href={`mailto:${site.email}`} className="btn-ghost">Email us</a>
              </div>
            </div>
          </div>
          <FaqList faqs={svc.faqs} variant="lines" />
        </div>
      </section>

      <CtaBand before={svc.cta.before} accent={svc.cta.accent} link="Let's talk" />
      <ServiceSchema svc={svc} items={svc.subServices.map((s) => s.title)} />
    </>
  );
}
