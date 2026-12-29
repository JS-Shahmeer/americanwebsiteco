import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { caseStudies, caseStudyBySlug, industryLabel } from "@/content/case-studies";
import { JsonLd } from "@/components/JsonLd";
import { organizationId } from "@/lib/schema";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { CaseCard } from "@/components/inner/CaseStudyGrid";
import { CtaBand } from "@/components/inner/CtaBand";
import { ProposalButton } from "@/components/ProposalButton";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = caseStudyBySlug((await params).slug);
  if (!c) return {};
  const path = `/case-studies/${c.slug}`;
  const title = `${c.name} | ${industryLabel(c.industry)} Website Case Study`;
  return {
    title,
    description: c.summary,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.name}`, description: c.summary, url: path },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const c = caseStudyBySlug((await params).slug);
  if (!c) notFound();
  const url = `${site.url}/case-studies/${c.slug}`;
  const [cover, ...gallery] = c.images;
  const others = caseStudies.filter((x) => x.slug !== c.slug);
  const related = [...others.filter((x) => x.industry === c.industry), ...others.filter((x) => x.industry !== c.industry)].slice(0, 2);
  const facts = [
    { label: "Industry", value: industryLabel(c.industry) },
    { label: "Services", value: c.services.join(", ") },
    { label: "Tools", value: c.tools.join(", ") },
    { label: "Project", value: c.kind === "concept" ? "Concept design" : "Client project" },
  ];

  return (
    <>
      <article aria-labelledby="case-title">
        <header className="pt-32 pb-12 sm:pt-40">
          <div className="container-x">
            <Breadcrumbs items={[{ name: "Case Studies", href: "/case-studies" }, { name: c.name, href: `/case-studies/${c.slug}` }]} />
            <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
              <div>
                <p className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-on-brand">{industryLabel(c.industry)}</span>
                  <span className="text-sm font-semibold text-paper">{c.name}</span>
                </p>
                <h1 id="case-title" className="mt-6 font-display text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl lg:text-6xl">
                  {c.title}
                </h1>
                <p className="mt-6 max-w-2xl text-xl leading-relaxed text-dim">{c.summary}</p>
              </div>
              <dl className="grid gap-px overflow-hidden rounded-[1.4rem] border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-1">
                {facts.map((f) => (
                  <div key={f.label} className="bg-[#111] px-6 py-4">
                    <dt className="text-xs font-semibold tracking-[0.12em] text-dim uppercase">{f.label}</dt>
                    <dd className="mt-1 font-medium">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </header>

        <div className="container-x">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-hairline bg-card">
            <Image src={cover.src} alt={`${c.name} website, main screen`} fill sizes="(min-width: 1280px) 1216px, 100vw" priority className="object-cover object-top" />
          </div>
        </div>

        <section aria-labelledby="brief-title" className="section">
          <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 id="brief-title" className="font-display text-3xl font-bold sm:text-4xl">
                The <span className="accent">brief</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-paper/80">{c.brief}</p>
            </div>
            <div>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">
                What we <span className="accent">built</span>
              </h2>
              <ul className="mt-5 space-y-3">
                {c.work.map((w) => (
                  <li key={w} className="flex gap-3 text-lg leading-relaxed text-paper/80">
                    <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-brand" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {gallery.length > 0 && (
          <section aria-labelledby="screens-title" className="pb-13 md:pb-16">
            <div className="container-x">
              <h2 id="screens-title" className="font-display text-3xl font-bold sm:text-4xl">
                The <span className="accent">screens</span>
              </h2>
              <ul className="mt-10 columns-1 gap-6 md:columns-2 [&>li]:mb-6 [&>li]:break-inside-avoid">
                {gallery.map((g, i) => (
                  <li key={g.src} className="overflow-hidden rounded-[1.6rem] border border-hairline bg-card">
                    <Image src={g.src} alt={`${c.name} website design, screen ${i + 2}`} width={g.width} height={g.height} sizes="(min-width: 768px) 45vw, 100vw" className="h-auto w-full" />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section aria-label="Start a project" className="pb-13 md:pb-16">
          <div className="container-x">
            <div className="flex flex-col gap-6 rounded-[2rem] border border-hairline bg-[#111] p-8 sm:p-10 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-display text-2xl font-bold sm:text-3xl">Want a website like this for your business?</p>
                <p className="mt-2 text-dim">Tell us about your project and get a free proposal within one business day.</p>
              </div>
              <ProposalButton className="btn-primary shrink-0">Get my free proposal →</ProposalButton>
            </div>
          </div>
        </section>
      </article>

      <section aria-labelledby="more-title" className="section theme-light">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="more-title" className="font-display text-4xl font-bold sm:text-5xl">
              More <span className="accent">projects</span>
            </h2>
            <Link href="/case-studies" className="btn-ghost shrink-0 self-start md:self-auto">
              All case studies →
            </Link>
          </div>
          <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {related.map((r) => (
              <li key={r.slug}>
                <CaseCard s={r} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand before="Ready to start" accent="your project?" link="Let's talk" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          "@id": `${url}#work`,
          url,
          name: `${c.name}: ${c.title}`,
          description: c.summary,
          image: c.images.map((i) => `${site.url}${i.src}`),
          genre: "Website design",
          keywords: c.services.join(", "),
          creator: { "@id": organizationId },
          publisher: { "@id": organizationId },
        }}
      />
    </>
  );
}
