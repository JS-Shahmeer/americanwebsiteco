"use client";

import Link from "next/link";
import { useState } from "react";
import { capabilityTabs, pricing } from "@/content/site";
import { Arrow, Check, Heading } from "./ui";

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
        <Heading id="capabilities-title" tag="Keyword targeting" before="Browse our core" accent="capabilities." center />
        <div className="mt-10">
          <Tabs tabs={capabilityTabs.map((c) => c.tab)} active={active} onChange={setActive} label="Capabilities" />
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="tag">{"// "}Search visibility sectors</p>
            <h3 className="mt-5 text-4xl font-bold sm:text-5xl">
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
            <ul key={c.tab} role="tabpanel" aria-label={c.tab} hidden={active !== i} className="grid content-start gap-3 sm:grid-cols-2">
              {c.items.map((item) => (
                <li key={item} className="card flex items-center gap-3 px-5 py-4 text-sm font-medium">
                  <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Portfolio: giant "Work" word (deswave) + filterable grid (autobyte). */
export function Pricing() {
  const [active, setActive] = useState(0);
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(70%_50%_at_50%_0%,rgb(201_243_29/0.10),transparent_70%)]" />
      <div className="container-x">
        <Heading
          id="pricing-title"
          tag="Plans & pricing"
          before="Unrivaled value, bespoke"
          accent="investments."
          center
          lead="Fixed prices, clear deliverables, no surprises. Every plan includes mobile-first design and search-ready code."
        />
        <div className="mt-10">
          <Tabs tabs={pricing.map((p) => p.tab)} active={active} onChange={setActive} label="Pricing category" />
        </div>
        {pricing.map((group, gi) => (
          <ul key={group.tab} role="tabpanel" aria-label={group.tab} hidden={active !== gi} className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {group.plans.map((p) => (
              <li
                key={p.name}
                className={`relative flex flex-col rounded-[1.5rem] p-6 ${
                  "featured" in p && p.featured ? "border border-brand bg-gradient-to-b from-brand/15 to-card shadow-[0_0_60px_-15px_rgb(201_243_29/0.45)]" : "card"
                }`}
              >
                {"featured" in p && p.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-3 py-1 font-mono text-[10px] tracking-widest text-on-brand uppercase">
                    Recommended
                  </span>
                )}
                <h3 className="font-mono text-xs tracking-[0.2em] text-dim uppercase">{p.name} package</h3>
                <p className="mt-3 font-serif text-5xl">{p.price}</p>
                <p className="mt-1 text-sm text-dim">{p.note}</p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-hairline pt-6 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <Check className="mt-0.5 size-4" /> {f}
                    </li>
                  ))}
                </ul>
                <Link href="#contact" className={`mt-8 ${"featured" in p && p.featured ? "btn-primary" : "btn-ghost"}`}>
                  Begin consultation
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
