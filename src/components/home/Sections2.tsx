import Link from "next/link";
import { faqs, plans, site, testimonials } from "@/content/site";
import { SectionHeading } from "./Sections";
import { ContactForm } from "./ContactForm";

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="pricing-title"
          center
          eyebrow="Plans & pricing"
          title="Simple, transparent website pricing."
          lead="Fixed prices, clear deliverables, no surprises. Every plan includes mobile-first design and search-ready code."
        />
        <ul className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((p) => (
            <li
              key={p.name}
              className={`relative flex flex-col rounded-3xl p-7 ${
                p.featured ? "bg-ink text-white shadow-2xl shadow-ink/30 xl:-translate-y-3" : "bg-white text-ink ring-1 ring-line"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-7 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-bold">{p.name}</h3>
              <p className={`mt-2 text-sm ${p.featured ? "text-white/70" : "text-muted"}`}>{p.blurb}</p>
              <p className="mt-6 font-display text-4xl font-bold">{p.price}</p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <svg viewBox="0 0 20 20" className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true">
                      <path d="m4 10 4 4 8-8" fill="none" stroke="currentColor" strokeWidth="2.5" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="#contact" className={`mt-8 ${p.featured ? "btn-primary" : "btn-ghost text-ink"}`}>
                Get started
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="section bg-cream">
      <div className="container-x">
        <SectionHeading id="testimonials-title" center eyebrow="Client stories" title="What working with us feels like." />
        <ul className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <li key={i}>
              <figure className="flex h-full flex-col rounded-3xl bg-white p-8 ring-1 ring-line">
                <svg viewBox="0 0 32 24" className="h-6 w-8 text-brand" aria-hidden="true">
                  <path fill="currentColor" d="M0 24V14C0 6 4 1 12 0v5c-4 1-6 4-6 8h6v11zm20 0V14c0-8 4-13 12-14v5c-4 1-6 4-6 8h6v11z" />
                </svg>
                <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-ink">“{t.quote}”</blockquote>
                <figcaption className="mt-6 border-t border-line pt-5">
                  <p className="font-semibold text-ink">{t.name}</p>
                  <p className="text-sm text-muted">{t.role}</p>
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
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="Answers to common website questions."
          lead="Straight answers about cost, timelines, SEO, GEO and AEO."
        />
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f, i) => (
            <details key={f.q} className="group py-2" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-lg font-semibold text-ink">
                <h3>{f.q}</h3>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-cream text-brand transition group-open:rotate-45" aria-hidden="true">
                  <svg viewBox="0 0 20 20" className="size-4">
                    <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="pb-5 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section relative isolate overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="absolute -top-40 right-0 -z-10 size-[34rem] rounded-full bg-brand/20 blur-3xl" />
      <div className="container-x grid gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            id="contact-title"
            dark
            eyebrow="Let's talk"
            title="Have a project in mind? Let's build it."
            lead="Tell us about your business and goals. We reply within one business day with next steps and a free proposal."
          />
          <dl className="mt-10 space-y-5">
            <div>
              <dt className="text-sm text-white/55">Call us</dt>
              <dd><a href={site.phoneHref} className="text-xl font-semibold hover:text-brand">{site.phone}</a></dd>
            </div>
            <div>
              <dt className="text-sm text-white/55">Email</dt>
              <dd><a href={`mailto:${site.email}`} className="text-xl font-semibold hover:text-brand">{site.email}</a></dd>
            </div>
            <div>
              <dt className="text-sm text-white/55">Hours</dt>
              <dd className="text-xl font-semibold">{site.hours}</dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
