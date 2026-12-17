import type { Metadata } from "next";
import Link from "next/link";
import { about, site } from "@/content/site";
import { Photo } from "@/components/Photo";
import { JsonLd } from "@/components/JsonLd";
import { organizationId } from "@/lib/schema";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { CtaBand } from "@/components/inner/CtaBand";
import { TestimonialSlider } from "@/components/inner/TestimonialSlider";
import { TextReveal } from "@/components/inner/TextReveal";
import { CoreValues } from "@/components/home/SectionsA";
import { Counters } from "@/components/home/SectionsB";
import { Partners } from "@/components/home/Partners";

export const metadata: Metadata = {
  title: about.metaTitle,
  description: about.metaDescription,
  alternates: { canonical: "/about" },
  openGraph: { title: `${about.metaTitle} | ${site.name}`, description: about.metaDescription, url: "/about" },
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section aria-labelledby="about-title" className="theme-light relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 md:pb-28">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-70" />
        <div className="container-x">
          <Breadcrumbs items={[{ name: "About Us", href: "/about" }]} />
          <h1 id="about-title" className="mt-8 max-w-5xl text-5xl leading-[1.02] font-bold sm:text-6xl lg:text-[5.5rem]">
            {about.titleBefore} <span className="accent">{about.titleAccent}</span> {about.titleAfter}
          </h1>
          <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] lg:aspect-[5/4]">
              <Photo id={about.photo} alt="The American Website Co team planning a client website" sizes="(min-width: 1024px) 55vw, 100vw" priority />
            </div>
            <div className="flex flex-col gap-10 lg:pb-6">
              <p className="text-xl leading-relaxed text-dim">{about.lead}</p>
              <Link
                href="/contact"
                className="group grid size-40 place-items-center rounded-full border border-hairline text-center font-display text-lg font-semibold transition hover:border-brand hover:bg-brand"
              >
                <span className="flex items-center gap-2">
                  Let&apos;s talk
                  <svg viewBox="0 0 24 24" className="size-5 transition group-hover:rotate-45" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Statement + numbers */}
      <section aria-label="Why we exist" className="theme-light pt-8 pb-4">
        <div className="container-x">
          <TextReveal className="max-w-6xl font-display text-3xl leading-tight font-bold sm:text-4xl lg:text-[3.4rem]">{about.statement}</TextReveal>
        </div>
      </section>
      <Counters />

      {/* Story + pillars */}
      <section aria-labelledby="story-title" className="section bg-black">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[4/3] lg:aspect-[4/5]">
              <Photo id={about.storyPhoto} alt="Strategy session at a whiteboard" sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
            <div>
              <h2 id="story-title" className="h2">
                How we turn websites into <span className="accent">growth</span>
              </h2>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-dim">
                {about.story.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </div>
          </div>
          <ul className="mt-20 grid gap-px overflow-hidden rounded-[2rem] border border-hairline bg-hairline md:grid-cols-3">
            {about.pillars.map((p, i) => (
              <li key={p.title} className="bg-black p-8 lg:p-10">
                <p className="font-display text-5xl font-bold text-white/10">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-6 text-2xl font-bold">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-dim">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Partners className="bg-band" />
      <CoreValues />

      {/* Tools */}
      <section aria-labelledby="tools-title" className="section bg-band">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 id="tools-title" className="h2">
              Tools &amp; platforms we <span className="accent">build with</span>
            </h2>
            <p className="text-lg text-dim lg:text-right">Proven, well-supported technology, so your site stays fast, secure and easy to grow.</p>
          </div>
          <ul className="mt-14 grid grid-cols-2 border-t border-l border-hairline sm:grid-cols-3 lg:grid-cols-6">
            {about.tools.map((t) => (
              <li key={t} className="grid h-28 place-items-center border-r border-b border-hairline px-4 text-center font-display text-lg font-semibold text-paper/70 transition hover:bg-white/[0.04] hover:text-brand">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TestimonialSlider />
      <CtaBand before={about.cta.before} accent={about.cta.accent} link={about.cta.link} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: about.metaTitle,
          description: about.metaDescription,
          url: `${site.url}/about`,
          mainEntity: { "@id": organizationId },
          inLanguage: "en-US",
        }}
      />
    </>
  );
}
