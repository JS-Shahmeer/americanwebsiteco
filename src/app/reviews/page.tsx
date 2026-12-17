import type { Metadata } from "next";
import Link from "next/link";
import { reviewPlatforms, site, testimonials } from "@/content/site";
import { reviewsPage as page } from "@/content/reviews";
import { JsonLd } from "@/components/JsonLd";
import { organizationId } from "@/lib/schema";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { CtaBand } from "@/components/inner/CtaBand";
import { ReviewBadges } from "@/components/home/ReviewBadges";

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  alternates: { canonical: "/reviews" },
  openGraph: { title: `${page.metaTitle} | ${site.name}`, description: page.metaDescription, url: "/reviews" },
};

const linked = reviewPlatforms.filter((p) => p.url);

export default function ReviewsPage() {
  return (
    <>
      <section aria-labelledby="reviews-title" className="relative isolate overflow-hidden pt-32 pb-14 sm:pt-40 md:pb-20">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-40" />
        <div className="container-x">
          <Breadcrumbs items={[{ name: "Reviews", href: "/reviews" }]} />
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
            <h1 id="reviews-title" className="font-display text-[clamp(3.25rem,16vw,6rem)] leading-[0.92] font-bold tracking-tight sm:text-[7rem] lg:text-[8rem]">
              {page.h1.before} <span className="accent">{page.h1.accent}</span>
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-dim lg:pb-6">{page.lead}</p>
          </div>
          <ReviewBadges className="mt-14" />
        </div>
      </section>

      {/* Testimonials */}
      <section aria-labelledby="testimonials-title" className="section theme-light">
        <div className="container-x">
          <h2 id="testimonials-title" className="h2">
            In their <span className="accent">own words</span>
          </h2>
          <ul className="mt-12 columns-1 gap-6 md:columns-2 lg:columns-3">
            {testimonials.map((t, i) => (
              <li key={t.quote} className="mb-6 break-inside-avoid">
                <figure className="rounded-[1.75rem] border border-hairline bg-white p-7 shadow-sm">
                  <div className="flex gap-1 text-[var(--brand-ink)]" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, k) => (
                      <svg key={k} viewBox="0 0 20 20" className="size-4" fill="currentColor">
                        <path d="m10 1.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8L10 1.5Z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className={`mt-5 leading-relaxed ${i % 3 === 0 ? "font-display text-2xl font-bold" : "text-lg"}`}>“{t.quote}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-hairline pt-5">
                    <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-black font-display font-bold text-white">
                      {t.role.split(",")[1]?.trim()[0]?.toUpperCase() ?? "C"}
                    </span>
                    <span>
                      <span className="block font-semibold">{t.name}</span>
                      <span className="block text-sm text-dim">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-dim">{page.sampleNote}</p>
        </div>
      </section>

      {/* Review promise */}
      <section aria-labelledby="promise-title" className="section">
        <div className="container-x">
          <h2 id="promise-title" className="h2">
            Our review <span className="accent">promise</span>
          </h2>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {page.promise.map((p, i) => (
              <li key={p.title} className="card relative p-8">
                <span aria-hidden="true" className="absolute top-6 right-8 font-display text-6xl font-bold text-white/[0.06]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-xl font-bold">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-dim">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Leave a review */}
      <section aria-labelledby="leave-title" className="pb-24 md:pb-32">
        <div className="container-x">
          <div className="grid gap-8 rounded-[2rem] bg-brand p-8 text-on-brand sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <h2 id="leave-title" className="font-display text-4xl leading-tight font-bold sm:text-5xl">
                {page.leaveReview.title} <span className="font-serif font-normal italic">{page.leaveReview.accent}</span>
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed opacity-80">{page.leaveReview.body}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              {linked.length > 0 ? (
                linked.map((p) => (
                  <a key={p.id} href={p.url} target="_blank" rel="noopener noreferrer" className="rounded-full bg-on-brand px-5 py-3 font-semibold text-brand transition hover:opacity-90">
                    Review us on {p.name}
                  </a>
                ))
              ) : (
                <Link href="/contact" className="rounded-full bg-on-brand px-6 py-3.5 font-semibold text-brand transition hover:opacity-90">
                  Share your feedback
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <CtaBand before="Ready to become our next" accent="success story?" link="Let's talk" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${site.url}/reviews#page`,
          url: `${site.url}/reviews`,
          name: page.metaTitle,
          description: page.metaDescription,
          about: { "@id": organizationId },
        }}
      />
    </>
  );
}
