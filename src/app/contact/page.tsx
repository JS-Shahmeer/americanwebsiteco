import type { Metadata } from "next";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import { JsonLd } from "@/components/JsonLd";
import { organizationId } from "@/lib/schema";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { ContactForm } from "@/components/home/ContactForm";
import { FaqList } from "@/components/services/shared";

export const metadata: Metadata = {
  title: contact.metaTitle,
  description: contact.metaDescription,
  alternates: { canonical: "/contact" },
  openGraph: { title: `${contact.metaTitle} | ${site.name}`, description: contact.metaDescription, url: "/contact" },
};

const ways = [
  { label: "Call us", value: site.phone, href: site.phoneHref, icon: "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" },
  { label: "Email us", value: site.email, href: `mailto:${site.email}`, icon: "M3 5h18v14H3zM3 6l9 7 9-7" },
  { label: "Office hours", value: site.hours, icon: "M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section aria-labelledby="contact-title" className="relative isolate overflow-hidden pt-32 pb-12 sm:pt-40 md:pb-16">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-40" />
        <div className="container-x">
          <Breadcrumbs items={[{ name: "Contact Us", href: "/contact" }]} />
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
            <h1 id="contact-title" className="font-display text-[clamp(4rem,22vw,6rem)] leading-[0.9] font-bold tracking-tight sm:text-[8rem] lg:text-[10rem]">
              {contact.h1.before} <span className="accent">{contact.h1.accent}</span>
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-dim lg:pb-6">{contact.lead}</p>
          </div>
        </div>
      </section>

      {/* Details + form */}
      <section id="contact" aria-label="Contact details and enquiry form" className="pb-24 md:pb-32">
        <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="font-serif text-3xl text-brand italic sm:text-4xl">{contact.sayHello}</p>
            <ul className="mt-8 space-y-3">
              {ways.map((w) => {
                const body = (
                  <>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand text-on-brand" aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d={w.icon} />
                      </svg>
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-dim">{w.label}</span>
                      <span className="block text-lg font-semibold break-words">{w.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={w.label}>
                    {w.href ? (
                      <a href={w.href} className="card flex items-center gap-4 p-5 transition hover:border-brand/60">
                        {body}
                      </a>
                    ) : (
                      <div className="card flex items-center gap-4 p-5">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 flex items-center gap-2 text-sm text-dim">
              <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" /> {contact.coverage}
            </p>

            <h2 className="mt-14 font-display text-2xl font-bold">What happens next</h2>
            <ol className="mt-6 space-y-6 border-l border-hairline pl-6">
              {contact.steps.map((s, i) => (
                <li key={s.title} className="relative">
                  <span className="absolute top-0 -left-[2.4rem] grid size-7 place-items-center rounded-full bg-brand font-mono text-xs font-bold text-on-brand">{i + 1}</span>
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-dim">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="order-first rounded-[1.75rem] border border-hairline bg-[#212121] p-6 sm:p-10 lg:order-none lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Request a free proposal</h2>
            <p className="mt-2 mb-7 text-sm text-dim">It takes about a minute. Fields marked optional can be left empty.</p>
            <ContactForm bare />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="section theme-light">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 id="faq-title" className="h2">
            Before you <span className="accent">reach out</span>
          </h2>
          <FaqList faqs={contact.faqs} variant="lines" />
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ContactPage",
              "@id": `${site.url}/contact#page`,
              url: `${site.url}/contact`,
              name: contact.metaTitle,
              description: contact.metaDescription,
              about: { "@id": organizationId },
              mainEntity: {
                "@id": organizationId,
                contactPoint: {
                  "@type": "ContactPoint",
                  contactType: "sales",
                  telephone: site.phone,
                  email: site.email,
                  areaServed: "US",
                  availableLanguage: "English",
                },
              },
            },
            {
              "@type": "FAQPage",
              mainEntity: contact.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
          ],
        }}
      />
    </>
  );
}
