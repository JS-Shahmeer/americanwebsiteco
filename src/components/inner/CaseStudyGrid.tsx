"use client";

import { useState } from "react";
import { Photo } from "@/components/Photo";
import { caseCategories, type CaseCategory, type CaseStudy } from "@/content/case-studies";

/** Filterable grid of case studies (All, Website, SEO, Social Media, AI). */
export function CaseStudyGrid({ studies }: { studies: CaseStudy[] }) {
  const [filter, setFilter] = useState<CaseCategory | "All">("All");
  const shown = filter === "All" ? studies : studies.filter((s) => s.categories.includes(filter));

  return (
    <>
      <div role="group" aria-label="Filter case studies" className="flex flex-wrap gap-2">
        {(["All", ...caseCategories] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className="rounded-full border border-hairline px-5 py-2.5 text-sm font-semibold transition hover:border-brand aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-on-brand"
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="mt-10 grid gap-x-8 gap-y-16 md:grid-cols-2">
        {shown.map((s, i) => (
          <li key={s.slug} className={i % 2 === 1 ? "md:mt-24" : ""}>
            <article id={s.slug} aria-labelledby={`${s.slug}-title`} className="group scroll-mt-28">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-hairline bg-card">
                <Photo id={s.photo} alt={`${s.sector} project`} sizes="(min-width: 768px) 45vw, 100vw" className="transition duration-700 group-hover:scale-105" />
                <span className="absolute top-5 left-5 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-on-brand">{s.sector}</span>
              </div>
              <h2 id={`${s.slug}-title`} className="mt-6 font-display text-2xl leading-snug font-bold sm:text-3xl">{s.title}</h2>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Services">
                {s.services.map((t) => (
                  <li key={t} className="rounded-full border border-hairline px-3 py-1 text-xs text-paper/80">{t}</li>
                ))}
              </ul>
              <dl className="mt-6 space-y-4 text-dim">
                <div>
                  <dt className="text-sm font-semibold text-paper">The challenge</dt>
                  <dd className="mt-1 leading-relaxed">{s.challenge}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-paper">What we did</dt>
                  <dd>
                    <ul className="mt-2 space-y-2">
                      {s.approach.map((a) => (
                        <li key={a} className="flex gap-3 leading-relaxed">
                          <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
