"use client";

import { useState } from "react";
import Link from "next/link";
import { Photo } from "@/components/Photo";
import { industries, industryLabel, type CaseStudy, type Industry } from "@/content/case-studies";

/** Case study card: cover screen, industry, project name and title, linking to the project page. */
export function CaseCard({ s, sizes = "(min-width: 768px) 45vw, 100vw" }: { s: CaseStudy; sizes?: string }) {
  return (
    <article aria-labelledby={`${s.slug}-title`} className="group">
      <Link href={`/case-studies/${s.slug}`} className="block rounded-[2rem] focus-visible:outline-offset-4">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-hairline bg-card">
          <Photo id={s.images[0].src} alt={`${s.name} website design`} sizes={sizes} className="object-top transition duration-700 group-hover:scale-105" />
          <span className="absolute top-5 left-5 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-on-brand">{industryLabel(s.industry)}</span>
          {s.kind === "concept" && (
            <span className="absolute top-5 right-5 rounded-full bg-black/65 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">Concept</span>
          )}
        </div>
        <p className="mt-6 text-sm font-semibold text-brand">{s.name}</p>
        <h2 id={`${s.slug}-title`} className="mt-1 font-display text-2xl leading-snug font-bold sm:text-3xl">
          {s.title}
        </h2>
      </Link>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Services">
        {s.services.map((t) => (
          <li key={t} className="rounded-full border border-hairline px-3 py-1 text-xs text-paper/80">
            {t}
          </li>
        ))}
      </ul>
    </article>
  );
}

/** Case studies filtered by industry. */
export function CaseStudyGrid({ studies }: { studies: CaseStudy[] }) {
  const [filter, setFilter] = useState<Industry | "all">("all");
  const shown = filter === "all" ? studies : studies.filter((s) => s.industry === filter);
  const options = [{ id: "all" as const, label: "All" }, ...industries];

  return (
    <>
      <div role="group" aria-label="Filter case studies" className="flex flex-wrap gap-2">
        {options.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={filter === c.id}
            onClick={() => setFilter(c.id)}
            className="rounded-full border border-hairline px-5 py-2.5 text-sm font-semibold transition hover:border-brand aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-on-brand"
          >
            {c.label}
          </button>
        ))}
      </div>

      <ul className="mt-10 grid gap-x-8 gap-y-16 md:grid-cols-2">
        {shown.map((s, i) => (
          <li key={s.slug} className={i % 2 === 1 ? "md:mt-24" : ""}>
            <CaseCard s={s} />
          </li>
        ))}
      </ul>
    </>
  );
}
