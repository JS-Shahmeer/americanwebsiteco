"use client";

import { useState } from "react";
import { testimonials } from "@/content/site";

/** Dark testimonial slider: one large quote at a time with dots and arrow buttons (deswave about page). */
export function TestimonialSlider({ before = "Everyone who's hired us has a", accent = "story to share" }: { before?: string; accent?: string }) {
  const [i, setI] = useState(0);
  const n = testimonials.length;
  const t = testimonials[i];
  const go = (d: number) => setI((v) => (v + d + n) % n);

  return (
    <section aria-labelledby="testimonials-title" aria-roledescription="carousel" className="relative isolate overflow-hidden bg-black py-13 md:py-16">
      <div aria-hidden="true" className="absolute -right-40 -bottom-40 -z-10 size-[40rem] rounded-full bg-[radial-gradient(circle,rgb(var(--brand-rgb)/0.12),transparent_65%)]" />
      <div className="container-x">
        <h2 id="testimonials-title" className="max-w-2xl text-2xl font-bold text-paper/80 sm:text-3xl">
          {before} <span className="accent">{accent}</span>
        </h2>
        <figure key={i} aria-live="polite" className="mt-12 animate-[fade-up_0.5s_ease-out]">
          <blockquote className="max-w-5xl font-display text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">“{t.quote}”</blockquote>
          <figcaption className="mt-10 flex items-center gap-4">
            <span aria-hidden="true" className="grid size-14 place-items-center rounded-2xl bg-brand font-display text-xl font-bold text-on-brand">
              {t.role.split(",")[1]?.trim()[0]?.toUpperCase() ?? "C"}
            </span>
            <span>
              <span className="block font-semibold">{t.name}</span>
              <span className="block text-sm text-dim">{t.role}</span>
            </span>
          </figcaption>
        </figure>
        <div className="mt-12 flex items-center justify-between gap-6">
          <div className="flex items-center gap-2" role="group" aria-label="Choose a testimonial">
            {testimonials.map((_, k) => (
              <button
                key={k}
                type="button"
                onClick={() => setI(k)}
                aria-label={`Show testimonial ${k + 1} of ${n}`}
                aria-current={k === i ? "true" : undefined}
                className="grid h-6 min-w-6 place-items-center px-0.5"
              >
                <span className={`block h-2 rounded-full transition-all ${k === i ? "w-7 bg-brand" : "w-2 bg-white/30 hover:bg-white/60"}`} />
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            {[
              { d: -1, label: "Previous testimonial", path: "M15 6l-6 6 6 6" },
              { d: 1, label: "Next testimonial", path: "M9 6l6 6-6 6" },
            ].map((b) => (
              <button
                key={b.label}
                type="button"
                onClick={() => go(b.d)}
                aria-label={b.label}
                className="grid size-12 place-items-center rounded-full border border-brand/70 text-brand transition hover:bg-brand hover:text-on-brand"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={b.path} />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
