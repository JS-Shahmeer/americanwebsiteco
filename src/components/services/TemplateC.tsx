import Link from "next/link";
import type { ServiceC } from "@/content/services";
import { Photo } from "@/components/Photo";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { CtaBand } from "@/components/inner/CtaBand";
import { Icon } from "./Icon";
import { BlueprintTabs } from "./BlueprintTabs";
import { ArrowUpRight, FaqList, ServiceSchema } from "./shared";

/** Design C (HashOne service page): centred photo hero, intro split, bento facts, 6 feature cards, CTA card, tabbed blueprint, FAQ card, why-us cards, industries pills. */
export function TemplateC({ svc }: { svc: ServiceC }) {
  return (
    <>
      {/* Centred photo hero */}
      <section aria-labelledby="svc-title" className="relative isolate flex min-h-[78svh] items-center overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 -z-10">
          <Photo id={svc.heroPhoto} alt="" sizes="100vw" priority />
          <div className="absolute inset-0 bg-black/75" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
        </div>
        <div className="container-x flex flex-col items-center text-center">
          <Breadcrumbs items={[{ name: "Services", href: "/services" }, { name: svc.name, href: `/services/${svc.slug}` }]} />
          <h1 id="svc-title" className="mt-8 font-display text-6xl leading-none font-bold tracking-tight sm:text-7xl lg:text-8xl">
            {svc.h1.before} <span className="accent">{svc.h1.accent}</span>
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-dim">{svc.lead}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/#contact" className="btn-primary">
              Get a free consultation <ArrowUpRight className="size-4" />
            </Link>
            <a href="#features" className="btn-ghost">What&apos;s included</a>
          </div>
        </div>
      </section>

      {/* Intro split */}
      <section aria-labelledby="intro-title" className="section bg-black">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="intro-title" className="h2">
              {svc.intro.before} <span className="accent">{svc.intro.accent}</span> {svc.intro.after}
            </h2>
            <p className="mt-6 text-xl font-semibold text-brand">{svc.intro.sub}</p>
          </div>
          <p className="text-lg leading-relaxed text-dim">{svc.intro.body}</p>
        </div>

        {/* Bento facts + image */}
        <div className="container-x mt-20 grid gap-6 lg:grid-cols-2">
          <dl className="grid grid-cols-2 gap-4 sm:gap-6">
            {svc.facts.map((f) => (
              <div key={f.value} className={`card flex flex-col-reverse justify-end p-6 sm:p-8 ${f.wide ? "col-span-2" : ""}`}>
                <dt className="mt-3 leading-relaxed text-dim">{f.label}</dt>
                <dd className="font-display text-3xl font-bold text-brand sm:text-4xl">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="relative min-h-80 overflow-hidden rounded-3xl">
            <Photo id={svc.intro.photo} alt={`${svc.name} reporting dashboard`} sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" aria-labelledby="features-title" className="section scroll-mt-24 bg-band">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="features-title" className="h2">{svc.featuresTitle}</h2>
            <p className="mt-5 text-xl font-semibold text-brand">{svc.featuresSub}</p>
            <p className="mt-4 text-lg leading-relaxed text-dim">{svc.featuresBody}</p>
          </div>
          <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {svc.features.map((f) => (
              <li key={f.title} className="group card p-8 transition duration-300 hover:border-brand/50 hover:bg-card-2">
                <span className="grid size-14 place-items-center rounded-2xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-on-brand">
                  <Icon name={f.icon} />
                </span>
                <h3 className="mt-6 text-xl font-bold">{f.title}</h3>
                <p className="mt-3 leading-relaxed text-dim">{f.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <Link href="/#contact" className="btn-primary">
              Hire our team <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA card */}
      <section aria-labelledby="cta-card-title" className="bg-band pb-24 md:pb-32">
        <div className="container-x">
          <div className="relative isolate overflow-hidden rounded-[2rem] px-7 py-16 sm:px-14 sm:py-20">
            <div className="absolute inset-0 -z-10">
              <Photo id={svc.ctaCard.photo} alt="" sizes="(min-width: 1280px) 1200px, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/40" />
            </div>
            <div className="max-w-2xl">
              <h2 id="cta-card-title" className="font-display text-3xl leading-tight font-bold sm:text-5xl">{svc.ctaCard.title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-dim">{svc.ctaCard.body}</p>
              <Link href="/#contact" className="btn-primary mt-8">
                Get my free check <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Blueprint tabs */}
      <section aria-labelledby="blueprint-title" className="section bg-black">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
            <h2 id="blueprint-title" className="h2">
              {svc.blueprint.before} <span className="accent">{svc.blueprint.accent}</span> {svc.blueprint.after}
            </h2>
            <p className="text-lg leading-relaxed text-dim">{svc.blueprint.body}</p>
          </div>
          <div className="mt-14">
            <BlueprintTabs steps={svc.blueprint.steps} />
          </div>
        </div>
      </section>

      {/* FAQ card */}
      <section aria-labelledby="faq-title" className="section theme-light">
        <div className="container-x">
          <div className="mx-auto max-w-4xl rounded-[2rem] border border-hairline bg-card p-6 sm:p-12">
            <h2 id="faq-title" className="h2 text-center">
              Frequently asked <span className="accent">questions</span>
            </h2>
            <div className="mt-10">
              <FaqList faqs={svc.faqs} variant="panel" />
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section aria-labelledby="why-title" className="section bg-black">
        <div className="container-x">
          <h2 id="why-title" className="h2 text-center">
            Why choose <span className="accent">us</span>
          </h2>
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {svc.why.map((w, i) => (
              <li key={w.accent} className="card relative overflow-hidden p-8 lg:p-10">
                <span aria-hidden="true" className="absolute top-6 right-8 font-display text-6xl font-bold text-white/[0.06]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="max-w-[14ch] text-2xl leading-tight font-bold">
                  {w.title} <span className="text-brand">{w.accent}</span>
                </h3>
                <p className="mt-5 leading-relaxed text-dim">{w.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Industries */}
      <section aria-labelledby="industries-title" className="bg-band py-20 md:py-24">
        <div className="container-x text-center">
          <h2 id="industries-title" className="font-display text-3xl font-bold sm:text-4xl">
            Industries we <span className="accent">serve</span>
          </h2>
          <ul className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-3">
            {svc.industries.map((name) => (
              <li key={name} className="rounded-full border border-hairline px-5 py-3 font-semibold transition hover:border-brand hover:text-brand">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand before={svc.cta.before} accent={svc.cta.accent} link="Let's talk" />
      <ServiceSchema svc={svc} items={svc.features.map((f) => f.title)} />
    </>
  );
}
