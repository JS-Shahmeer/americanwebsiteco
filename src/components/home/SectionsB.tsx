import { featuredCases, industryLabel } from "@/content/case-studies";
import Link from "next/link";
import { counters, faqs, partners, site, steps, testimonials } from "@/content/site";
import { BrandLogo } from "@/components/BrandLogo";
import { Photo } from "@/components/Photo";
import { ContactForm } from "./ContactForm";
import { Arrow, Heading } from "./ui";

/** Process: sticky intro on the left, stacked sticky step cards with photos on the right. */
export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.15fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Heading
            id="process-title"
            before="A clear path"
            accent="from idea to launch"
            lead="Five steps, one dedicated team, and an update from us every week."
          />
          <ol className="mt-10 hidden space-y-4 border-l border-hairline lg:block">
            {steps.map((s) => (
              <li key={s.title} className="relative pl-6 text-sm text-dim">
                <span className="absolute top-1.5 -left-[5px] size-2.5 rounded-full bg-brand" aria-hidden="true" />
                {s.title}
              </li>
            ))}
          </ol>
          <Link href="#contact" className="btn-ghost mt-10">Start your project <Arrow /></Link>
        </div>

        <ol className="space-y-6">
          {steps.map((s, i) => (
            <li key={s.title} className="stack-card" style={{ "--i": i } as React.CSSProperties}>
              <article className="relative overflow-hidden rounded-[1.75rem] border border-hairline bg-card shadow-2xl shadow-black/60">
                <div className="relative aspect-[16/10]">
                  <Photo id={s.photo} alt={s.title} sizes="(min-width: 1024px) 45vw, 100vw" />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="text-2xl font-bold sm:text-3xl">{s.title}</h3>
                    <p className="mt-2 max-w-md text-sm text-paper/75">{s.body}</p>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Big outlined-circle counters (deswave). */
export function Counters() {
  return (
    <section aria-label="Results in numbers" className="theme-light py-13 md:py-16">
      <dl className="container-x grid gap-6 sm:grid-cols-3">
        {counters.map((c) => (
          <div key={c.label} className="relative mx-auto flex aspect-square w-full max-w-72 flex-col-reverse items-center justify-center rounded-full border border-hairline text-center after:absolute after:top-6 after:right-10 after:size-3 after:rounded-full after:bg-brand after:content-['']">
            <dt className="mt-2 text-sm text-dim">{c.label}</dt>
            <dd className="font-display text-6xl font-bold sm:text-7xl">{c.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function CaseStudies() {
  return (
    <section aria-labelledby="cases-title" className="section">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Heading id="cases-title" before="Recent" accent="case studies." />
          <Link href="/case-studies" className="btn-ghost shrink-0 self-start md:self-auto">All case studies <Arrow /></Link>
        </div>
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {featuredCases.map((c) => (
            <li key={c.slug}>
              <Link href={`/case-studies/${c.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-hairline">
                <Photo id={c.images[0].src} alt={`${c.name} website design`} sizes="(min-width: 768px) 33vw, 100vw" className="object-top transition duration-700 group-hover:scale-105" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-on-brand">{industryLabel(c.industry)}</span>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-mono text-[11px] tracking-[0.2em] text-brand uppercase">{c.name}</p>
                  <h3 className="mt-2 text-xl leading-snug font-bold text-white">{c.title}</h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm text-white/80">Read case study <Arrow /></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Testimonials() {
  const items = [...testimonials, ...testimonials];
  return (
    <section aria-labelledby="testimonials-title" className="section overflow-hidden bg-band">
      <div className="container-x">
        <Heading id="testimonials-title" before="Everyone who's hired us has a" accent="story to share" center />
      </div>
      <div className="mt-14 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="flex w-max animate-marquee-slow gap-5 hover:[animation-play-state:paused]">
          {items.map((t, i) => (
            <li key={i} aria-hidden={i >= testimonials.length} className="w-[320px] shrink-0 sm:w-[400px]">
              <figure className="card flex h-full flex-col p-7">
                <svg viewBox="0 0 32 24" className="h-6 w-8 text-brand" aria-hidden="true">
                  <path fill="currentColor" d="M0 24V14C0 6 4 1 12 0v5c-4 1-6 4-6 8h6v11zm20 0V14c0-8 4-13 12-14v5c-4 1-6 4-6 8h6v11z" />
                </svg>
                <blockquote className="mt-4 flex-1 leading-relaxed text-paper/90">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-hairline pt-5">
                  <span className="grid size-10 place-items-center rounded-full bg-brand/15 font-display font-bold text-brand" aria-hidden="true">
                    {t.role.split(",")[1]?.trim()[0]?.toUpperCase() ?? "C"}
                  </span>
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-xs text-dim">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section theme-light">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <Heading id="faq-title" before="Questions," accent="answered." lead="Straight answers about cost, timelines, SEO, GEO and AEO." />
          <div className="mt-10 border-t border-hairline pt-8">
            <h3 id="certs-title" className="text-sm font-semibold">Certifications & partnerships</h3>
            <ul aria-labelledby="certs-title" className="mt-4 grid grid-cols-2 gap-3">
              {partners.map((p) => (
                <li key={p.id} className="card flex items-center gap-3 p-3">
                  <BrandLogo id={p.id} className="size-11 border border-hairline" />
                  <span className="min-w-0">
                    <span className="block font-display font-bold">{p.name}</span>
                    <span className="block text-[11px] leading-tight font-semibold tracking-[0.08em] text-dim uppercase">{p.tier}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details key={f.q} className="group card px-6" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left">
                <h3 className="text-lg font-semibold">{f.q}</h3>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand/15 text-brand transition group-open:rotate-45" aria-hidden="true">
                  <svg viewBox="0 0 20 20" className="size-4"><path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
                </span>
              </summary>
              <p className="pb-6 leading-relaxed text-dim">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Lime "Let's talk" band with oversized asterisk (autobyte) + enquiry form. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section relative isolate overflow-hidden bg-brand text-on-brand">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="animate-spin-slow absolute -top-24 -right-24 -z-10 size-[36rem] text-black/10">
        <path fill="currentColor" d="M10.5 0h3v8.4l6-6 2.1 2.1-6 6H24v3h-8.4l6 6-2.1 2.1-6-6V24h-3v-8.4l-6 6-2.1-2.1 6-6H0v-3h8.4l-6-6 2.1-2.1 6 6z" />
      </svg>
      <div className="container-x grid gap-14 lg:grid-cols-2">
        <div>
          <h2 id="contact-title" className="text-6xl leading-[0.95] font-bold sm:text-8xl">
            Let&apos;s <span className="font-serif font-normal italic">talk.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-black/75">
            Do you have a project you&apos;d like to discuss? Tell us about your business and goals. We reply within one business day with next steps and a free proposal.
          </p>
          <dl className="mt-10 grid gap-5">
            {site.phone && site.phoneHref && (
              <div>
                <dt className="text-sm text-black/60">Call us</dt>
                <dd><a href={site.phoneHref} className="text-xl font-bold hover:underline">{site.phone}</a></dd>
              </div>
            )}
            <div>
              <dt className="text-sm text-black/60">Email</dt>
              <dd><a href={`mailto:${site.email}`} className="text-xl font-bold break-words hover:underline">{site.email}</a></dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
