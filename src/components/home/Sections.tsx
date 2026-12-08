import Link from "next/link";
import { capabilities, steps, services, whyUs, work } from "@/content/site";
import { Arrow } from "./Hero";
import { ServiceIcon } from "./ServiceIcon";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
  center = false,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  id: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className={`h2 mt-4 ${dark ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {lead && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{lead}</p>}
    </div>
  );
}

/** Scrolling capability ribbon (inspired by kinetic word marquees). */
export function Marquee() {
  const items = [...capabilities, ...capabilities];
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-line bg-cream py-5">
      <div className="flex w-max animate-marquee gap-10">
        {items.map((c, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl font-bold whitespace-nowrap text-ink/80 sm:text-3xl">
            {c}
            <span className="size-2.5 rounded-full bg-brand" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="section">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1" aria-hidden="true">
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-navy to-ink p-6 text-white">
              <p className="font-display text-5xl font-bold">01</p>
              <p className="mt-2 text-sm text-white/70">Strategy before pixels</p>
            </div>
            <div className="mt-12 aspect-[4/5] rounded-3xl bg-gradient-to-br from-brand to-brand-dark p-6 text-white">
              <p className="font-display text-5xl font-bold">02</p>
              <p className="mt-2 text-sm text-white/80">Design that converts</p>
            </div>
            <div className="col-span-2 rounded-3xl bg-cream p-6">
              <p className="text-sm font-semibold text-muted">Every launch checklist</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Speed", "Schema", "Accessibility", "Analytics", "llms.txt"].map((t) => (
                  <span key={t} className="rounded-full bg-white px-3 py-1 text-sm font-medium text-ink ring-1 ring-line">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <SectionHeading
            id="intro-title"
            eyebrow="Who we are"
            title="Ideas turned into websites that do real work."
            lead="American Website Co is a web design and development agency for small and growing US businesses. We plan, design, build and optimize websites that are easy to find on search engines, easy to quote for AI assistants, and easy for your customers to buy from."
          />
          <ul className="mt-8 space-y-3 text-ink">
            {[
              "Strategy and keyword research before any design",
              "Custom design, no recycled templates",
              "Clear reporting on traffic, leads and revenue",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                  <svg viewBox="0 0 20 20" className="size-3.5" aria-hidden="true">
                    <path d="m4 10 4 4 8-8" fill="none" stroke="currentColor" strokeWidth="3" />
                  </svg>
                </span>
                {t}
              </li>
            ))}
          </ul>
          <Link href="/about" className="btn-primary mt-9">
            More about us <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section bg-cream">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="services-title"
            eyebrow="What we do"
            title="Tailored solutions to grow your business online."
          />
          <Link href="/services" className="btn-ghost shrink-0 self-start text-ink lg:self-auto">
            All services <Arrow />
          </Link>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col rounded-3xl bg-white p-7 ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-transparent sm:p-8"
              >
                <span className="grid size-14 place-items-center rounded-2xl bg-ink text-white transition group-hover:bg-brand">
                  <ServiceIcon name={s.icon} />
                </span>
                <h3 className="mt-6 text-xl font-bold text-ink">{s.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{s.body}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                  Learn more <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="section bg-ink text-white">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.3fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="why-title"
            dark
            eyebrow="Why choose us"
            title="An agency built around search, speed and trust."
            lead="Most websites look fine and do nothing. Ours are engineered to be found, load fast and turn visits into enquiries."
          />
        </div>
        <ul className="grid gap-5 sm:grid-cols-2">
          {whyUs.map((w, i) => (
            <li key={w.title} className="rounded-3xl bg-white/5 p-7 ring-1 ring-white/10">
              <p className="font-display text-sm font-bold text-brand">0{i + 1}</p>
              <h3 className="mt-3 text-xl font-bold">{w.title}</h3>
              <p className="mt-3 leading-relaxed text-white/70">{w.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="process-title"
          center
          eyebrow="How we work"
          title="A clear path from idea to launch."
          lead="Five steps, one dedicated team, and an update from us every week."
        />
        <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((p, i) => (
            <li key={p.title} className="relative rounded-3xl border border-line p-6">
              <span className="grid size-12 place-items-center rounded-full bg-brand font-display text-lg font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-5 text-lg font-bold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="section bg-cream">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading id="work-title" eyebrow="Our work" title="Websites made for the businesses we serve." />
          <Link href="/case-studies" className="btn-ghost shrink-0 self-start text-ink lg:self-auto">
            View case studies <Arrow />
          </Link>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {work.map((w) => (
            <li key={w.title} className="group overflow-hidden rounded-3xl bg-white ring-1 ring-line">
              <div
                aria-hidden="true"
                className="relative aspect-[16/11] overflow-hidden p-6"
                style={{
                  background: `linear-gradient(135deg, hsl(${w.hue} 70% 45%), hsl(${w.hue + 30} 65% 22%))`,
                }}
              >
                <div className="absolute inset-x-6 top-6 bottom-0 translate-y-3 rounded-t-xl bg-white p-3 shadow-2xl transition duration-500 group-hover:translate-y-0">
                  <div className="h-2 w-16 rounded" style={{ background: `hsl(${w.hue} 70% 45%)` }} />
                  <div className="mt-3 h-3 w-3/4 rounded bg-ink/80" />
                  <div className="mt-1.5 h-3 w-1/2 rounded bg-ink/80" />
                  <div className="mt-3 grid grid-cols-3 gap-1.5">
                    <div className="h-10 rounded bg-cream" />
                    <div className="h-10 rounded bg-cream" />
                    <div className="h-10 rounded bg-cream" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold tracking-wider text-brand uppercase">{w.category}</p>
                <h3 className="mt-1.5 text-lg font-bold text-ink">{w.title}</h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
