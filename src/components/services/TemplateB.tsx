import Link from "next/link";
import { portfolio, type ServiceB } from "@/content/services";
import { about } from "@/content/site";
import { Photo } from "@/components/Photo";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { CtaBand } from "@/components/inner/CtaBand";
import { ContactForm } from "@/components/home/ContactForm";
import { Icon } from "./Icon";
import { BundleBand } from "./BundleBand";
import { ProposalButton } from "@/components/ProposalButton";
import { ArrowUpRight, FaqList, ServiceSchema } from "./shared";

/** Template 2: photo hero with an inline enquiry form, 3 service cards, approach list, process strip over a photo, portfolio grid, expertise, bundle band, FAQ with image. */
export function TemplateB({ svc }: { svc: ServiceB }) {
  const work = portfolio.slice(0, 6);
  return (
    <>
      {/* Hero with enquiry form */}
      <section aria-labelledby="svc-title" className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
        <div className="absolute inset-0 -z-10">
          <Photo id={svc.heroPhoto} alt="" sizes="100vw" priority />
          <div className="absolute inset-0 bg-black/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        </div>
        <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
          <div>
            <Breadcrumbs items={[{ name: "Services", href: "/services" }, { name: svc.name, href: `/services/${svc.slug}` }]} />
            <h1
              id="svc-title"
              className={`mt-8 font-display text-[clamp(2.25rem,11vw,3.75rem)] leading-[0.95] font-bold tracking-tight sm:text-7xl ${
                // Long platform names (WooCommerce, BigCommerce) don't fit the half-width column at 8xl.
                svc.h1.before.length >= 11 ? "lg:text-7xl" : "lg:text-8xl"
              }`}
            >
              {svc.h1.before}
              <br />
              <span className="text-brand">{svc.h1.accent}</span>
            </h1>
            <p className="mt-8 max-w-xl text-xl leading-relaxed text-dim">{svc.lead}</p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a href="#portfolio" className="btn-primary">
                View portfolio <ArrowUpRight className="size-4" />
              </a>
              <Link href="/website-calculator" className="font-semibold underline decoration-brand decoration-2 underline-offset-8 transition hover:text-brand">
                Estimate my cost
              </Link>
            </div>
          </div>
          <ContactForm service="CMS website" />
        </div>
      </section>

      {/* Platform / service cards */}
      <section aria-labelledby="platforms-title" className="section bg-band">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-lg font-semibold text-brand">Choose the best</p>
            <h2 id="platforms-title" className="h2 mt-3">
              {svc.platformsTitle.before} <span className="accent">{svc.platformsTitle.accent}</span>
            </h2>
          </div>
          <ul className="mt-16 grid gap-6 md:grid-cols-3">
            {svc.platforms.map((p) => (
              <li key={p.title} className="group card relative overflow-hidden p-8 transition duration-300 hover:-translate-y-1 hover:border-brand/50 lg:p-10">
                <span aria-hidden="true" className="absolute -top-16 -right-16 size-40 rounded-full bg-brand/10 blur-2xl transition group-hover:bg-brand/25" />
                <span className="grid size-16 place-items-center rounded-full border border-brand/40 text-brand">
                  <Icon name={p.icon} />
                </span>
                <h3 className="mt-8 text-2xl font-bold">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-dim">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Approach */}
      <section aria-labelledby="approach-title" className="section bg-black">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <h2 id="approach-title" className="font-display text-4xl leading-[1.05] font-bold sm:text-5xl lg:text-6xl">
            {svc.approachTitle}
          </h2>
          <div>
            <div className="space-y-5 text-lg leading-relaxed text-dim">
              {svc.approachBody.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {svc.offerings.map((o) => (
                <li key={o} className="flex items-center gap-3 font-semibold">
                  <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-brand font-bold text-on-brand">+</span>
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process strip over a photo */}
      <section aria-labelledby="process-title" className="relative isolate overflow-hidden py-13 md:py-16">
        <div className="absolute inset-0 -z-10">
          <Photo id={svc.processPhoto} alt="" sizes="100vw" />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="container-x">
          <h2 id="process-title" className="h2 max-w-2xl">
            How we <span className="accent">work</span>
          </h2>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-[2rem] bg-hairline sm:grid-cols-2 lg:grid-cols-4">
            {svc.process.map((s, i) => (
              <li key={s.accent} className="bg-black/90 p-8 backdrop-blur lg:p-10">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="size-3 rounded-full bg-brand ring-4 ring-brand/20" />
                  <span className="text-sm font-semibold text-dim">Step {i + 1}</span>
                </div>
                <h3 className="mt-6 text-2xl leading-tight font-bold">
                  {s.title} <span className="text-brand">{s.accent}</span>
                </h3>
                <p className="mt-4 leading-relaxed text-dim">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" aria-labelledby="portfolio-title" className="section bg-band scroll-mt-24">
        <div className="container-x">
          <div className="text-center">
            <h2 id="portfolio-title" className="font-display text-5xl leading-none font-bold tracking-tight sm:text-7xl lg:text-8xl">
              <span className="outline-text">Recent</span> <span className="text-brand">work</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-dim">A selection of sample projects for small and growing businesses.</p>
          </div>
          <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {work.map((w) => (
              <li key={w.title} className="group">
                <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-hairline">
                  <Photo
                    id={w.photo}
                    alt={`${w.title} sample project`}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-4">
                  <h3 className="text-lg font-bold">{w.title}</h3>
                  <span className="rounded-full border border-hairline px-3 py-1 text-xs text-dim">{w.category}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Expertise */}
      <section aria-labelledby="expertise-title" className="section theme-light">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Photo id={svc.expertise.photo} alt={`${svc.name} planning`} sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
          <div>
            <h2 id="expertise-title" className="h2">
              {svc.expertise.title} <span className="accent">{svc.expertise.accent}</span>
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-dim">
              {svc.expertise.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <ProposalButton className="btn-primary mt-10">
              Start your project <ArrowUpRight className="size-4" />
            </ProposalButton>
          </div>
        </div>
      </section>

      <BundleBand />

      {/* FAQ with image */}
      <section aria-labelledby="faq-title" className="section bg-black">
        <div className="container-x">
          <h2 id="faq-title" className="h2 text-center">
            Frequently asked <span className="accent">questions</span>
          </h2>
          <div className="mt-14 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="relative hidden aspect-[4/5] overflow-hidden rounded-[2rem] lg:block">
              <Photo id={svc.faqPhoto} alt="" sizes="40vw" />
            </div>
            <FaqList faqs={svc.faqs} variant="cards" />
          </div>
        </div>
      </section>

      {/* Platforms we build with */}
      <section aria-labelledby="stack-title" className="bg-band py-13 md:py-16">
        <div className="container-x">
          <h2 id="stack-title" className="text-center font-display text-2xl font-bold sm:text-3xl">
            Platforms &amp; tools we <span className="accent">work with</span>
          </h2>
          <ul className="mt-10 grid grid-cols-2 border-t border-l border-hairline sm:grid-cols-3 lg:grid-cols-6">
            {about.tools.map((t) => (
              <li key={t} className="grid h-24 place-items-center border-r border-b border-hairline px-4 text-center font-display font-semibold text-paper/60 transition hover:text-brand">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand before={svc.cta.before} accent={svc.cta.accent} link="Let's talk" />
      <ServiceSchema svc={svc} items={[...svc.platforms.map((p) => p.title), ...svc.offerings]} />
    </>
  );
}
