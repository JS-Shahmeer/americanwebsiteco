"use client";

import { useId, useRef, useState } from "react";
import type { ServiceC } from "@/content/services";
import { Photo } from "@/components/Photo";

type Step = ServiceC["blueprint"]["steps"][number];

/** Pill tabs with one panel (HashOne "blueprint" section). Arrow keys move between tabs. */
export function BlueprintTabs({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  const step = steps[active];

  function onKey(e: React.KeyboardEvent) {
    const next = e.key === "ArrowRight" ? active + 1 : e.key === "ArrowLeft" ? active - 1 : e.key === "Home" ? 0 : e.key === "End" ? steps.length - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const i = (next + steps.length) % steps.length;
    setActive(i);
    tabs.current[i]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Process steps" className="flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none]" onKeyDown={onKey}>
        {steps.map((s, i) => (
          <button
            key={s.tab}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`${base}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`${base}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`shrink-0 rounded-full border px-5 py-3 text-sm font-semibold whitespace-nowrap transition ${
              i === active ? "border-brand bg-brand text-on-brand" : "border-hairline text-paper hover:border-white/40"
            }`}
          >
            <span className="mr-2 opacity-60">{String(i + 1).padStart(2, "0")}</span>
            {s.tab}
          </button>
        ))}
      </div>
      <div
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-tab-${active}`}
        className="mt-8 grid gap-8 overflow-hidden rounded-[2rem] border border-hairline bg-card p-6 sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-14"
      >
        <div key={step.tab} className="motion-safe:animate-[fade-up_0.5s_ease-out]">
          <p className="font-display text-7xl font-bold text-white/10">{String(active + 1).padStart(2, "0")}</p>
          <h3 className="mt-4 text-3xl font-bold">{step.title}</h3>
          <p className="mt-5 text-lg leading-relaxed text-dim">{step.body}</p>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
          <Photo key={step.photo} id={step.photo} alt={step.title} sizes="(min-width: 1024px) 40vw, 100vw" />
        </div>
      </div>
    </div>
  );
}
