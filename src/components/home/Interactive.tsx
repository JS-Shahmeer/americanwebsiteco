"use client";

import Link from "next/link";
import { useState } from "react";
import { capabilityTabs } from "@/content/site";
import { Arrow, Heading } from "./ui";

function Tabs({ tabs, active, onChange, label }: { tabs: string[]; active: number; onChange: (i: number) => void; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap sm:justify-center">
      {tabs.map((t, i) => (
        <button
          key={t}
          role="tab"
          type="button"
          aria-selected={active === i}
          onClick={() => onChange(i)}
          className={`shrink-0 rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.15em] uppercase transition ${
            active === i ? "bg-brand text-on-brand" : "border border-hairline text-dim hover:text-paper"
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

/** "Browse our core capabilities": SEO keyword map in tabs. All panels stay in the HTML for crawlers. */
export function Capabilities() {
  const [active, setActive] = useState(0);
  return (
    <section aria-labelledby="capabilities-title" className="section">
      <div className="container-x">
        <Heading id="capabilities-title" before="Browse our core" accent="capabilities." center />
        <div className="mt-10">
          <Tabs tabs={capabilityTabs.map((c) => c.tab)} active={active} onChange={setActive} label="Capabilities" />
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h3 className="text-4xl font-bold sm:text-5xl">
              Target search <span className="accent">optimization.</span>
            </h3>
            <p className="mt-5 text-dim">
              Our development architecture, content strategy and schema deployment are engineered so your business shows up for the searches that matter, in Google and in AI answers.
            </p>
            <Link href="#contact" className="mt-6 inline-flex items-center gap-2 font-mono text-xs tracking-[0.15em] text-brand uppercase">
              Get a customized visibility quote <Arrow />
            </Link>
          </div>
          {capabilityTabs.map((c, i) => (
            <div key={c.tab} role="tabpanel" aria-label={c.tab} hidden={active !== i}>
              <ul className="grid content-start gap-3 sm:grid-cols-2">
                {c.items.map((item) => (
                  <li key={item} className="card flex items-center gap-3 px-5 py-4 text-sm font-medium">
                    <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
