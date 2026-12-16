"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { calculator as cfg, type CalcTypeId } from "@/content/site";
import { Arrow, Check } from "./ui";

function Switch({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative h-5 w-9 shrink-0 rounded-full border transition ${on ? "border-brand bg-brand" : "border-white/40 bg-transparent"}`}
    >
      <span className={`absolute top-1/2 size-3.5 -translate-y-1/2 rounded-full transition-all ${on ? "left-[1.15rem] bg-on-brand" : "left-0.5 bg-white/80"}`} />
    </span>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label
      className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-[13px] font-medium sm:gap-3 sm:px-4 sm:text-sm transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand ${
        checked ? "border-brand/70 bg-brand/[0.08] text-paper" : "border-white/25 text-paper/90 hover:border-white/50"
      }`}
    >
      <span>{label}</span>
      <input type="checkbox" role="switch" className="sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <Switch on={checked} />
    </label>
  );
}

/** Website cost calculator page section (layout inspired by Odoo's web design calculator). Fits one screen on desktop. */
export function Calculator({ top }: { top?: React.ReactNode }) {
  const uid = useId();
  const [type, setType] = useState<CalcTypeId>("custom");
  const [features, setFeatures] = useState<string[]>([]);
  const [packs, setPacks] = useState<string[]>([]);
  const [pages, setPages] = useState(cfg.pages.initial);
  const [currency, setCurrency] = useState(cfg.currencies[0].code);

  const toggle = (list: string[], set: (v: string[]) => void, id: string, on: boolean) =>
    set(on ? [...list, id] : list.filter((x) => x !== id));

  const est = useMemo(() => {
    const base = cfg.types.find((t) => t.id === type)!.hours;
    const extraPages = Math.max(0, pages - cfg.pages.included) * cfg.pages.hoursPerExtraPage[type];
    const feat = cfg.features.filter((f) => features.includes(f.id)).reduce((a, f) => a + f.hours, 0);
    const pk = cfg.packs.filter((p) => packs.includes(p.id)).reduce((a, p) => a + p.hours, 0);
    const hours = Math.round(base + extraPages + feat + pk);
    const rate = cfg.currencies.find((c) => c.code === currency)!.rate;
    const price = Math.round((hours * cfg.hourlyRate * (1 - cfg.newClientDiscount) * rate) / 10) * 10;
    const weeks = Math.max(1, Math.ceil(hours / cfg.hoursPerWeek));
    const included = [
      ...cfg.included[type].map((s) => s.replace("{pages}", String(pages))),
      ...cfg.features.filter((f) => features.includes(f.id)).map((f) => f.label),
      ...cfg.packs.filter((p) => packs.includes(p.id)).map((p) => p.label),
    ];
    return { hours, price, weeks, included };
  }, [type, features, packs, pages, currency]);

  const money = new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(est.price);
  const discount = Math.round(cfg.newClientDiscount * 100);

  function shareEstimate() {
    const t = cfg.types.find((x) => x.id === type)!.title;
    const text = `Website calculator estimate: ${t}, ${pages} pages. Features: ${
      features.length ? cfg.features.filter((f) => features.includes(f.id)).map((f) => f.label).join(", ") : "none"
    }. Extra packs: ${packs.length ? cfg.packs.filter((p) => packs.includes(p.id)).map((p) => p.label).join(", ") : "none"}. About ${est.hours} hours, ${money}.`;
    window.dispatchEvent(new CustomEvent("awc:estimate", { detail: text }));
  }

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-title"
      className="relative isolate flex flex-col overflow-hidden bg-black py-24 lg:h-svh lg:min-h-[700px] lg:pt-[6.5rem] lg:pb-8"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_0%_0%,rgb(255_255_255/0.07),transparent_70%),radial-gradient(45%_45%_at_100%_100%,rgb(var(--brand-rgb)/0.10),transparent_70%)]" />
      <div className="container-x flex min-h-0 flex-1 flex-col">
        {top}
        <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-10">
          <h1 id="calculator-title" className="text-5xl leading-none font-bold sm:text-6xl lg:text-[clamp(2.75rem,7vh,4rem)]">
            Website <span className="accent">calculator</span>
          </h1>
          <p className="text-sm leading-relaxed text-dim lg:text-[13px]">
            Get an instant estimate for your web design project. Pick what you need and the price updates as you go.{" "}
            <strong className="font-semibold text-paper">Results are estimates only, not a binding offer or final quote.</strong>
          </p>
        </div>

        <div className="mt-8 grid min-h-0 flex-1 gap-8 lg:mt-[clamp(1rem,3vh,2rem)] lg:grid-cols-[1fr_24rem] lg:gap-10">
          {/* Options */}
          <div className="flex flex-col justify-between gap-6 lg:gap-[clamp(0.75rem,2.2vh,1.5rem)]">
            <fieldset>
              <legend className="sr-only">Website type</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {cfg.types.map((t) => (
                  <label
                    key={t.id}
                    className={`cursor-pointer rounded-2xl border px-5 py-4 text-center transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand lg:py-[clamp(0.6rem,1.8vh,1rem)] ${
                      type === t.id ? "border-brand/70 bg-white/[0.07] shadow-[0_0_40px_-18px_rgb(var(--brand-rgb)/0.6)]" : "border-white/15 bg-white/[0.02] hover:border-white/40"
                    }`}
                  >
                    <input type="radio" name={`${uid}-type`} value={t.id} checked={type === t.id} onChange={() => setType(t.id)} className="sr-only" />
                    <span className="block font-display text-xl font-bold">{t.title}</span>
                    <span className="mt-1 block text-xs text-dim">{t.body}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-3 text-sm font-semibold">Which extra features do you need?</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5">
                {cfg.features.map((f) => (
                  <Toggle key={f.id} label={f.label} checked={features.includes(f.id)} onChange={(v) => toggle(features, setFeatures, f.id, v)} />
                ))}
              </div>
            </fieldset>

            <div>
              <div className="flex items-center justify-between gap-4">
                <label htmlFor={`${uid}-pages`} className="text-sm font-semibold">
                  How many pages do you need?
                </label>
                <output htmlFor={`${uid}-pages`} className="font-display text-lg font-bold text-brand">
                  {pages}
                </output>
              </div>
              <input
                id={`${uid}-pages`}
                type="range"
                min={cfg.pages.min}
                max={cfg.pages.max}
                value={pages}
                onChange={(e) => setPages(Number(e.target.value))}
                style={{ "--fill": `${((pages - cfg.pages.min) / (cfg.pages.max - cfg.pages.min)) * 100}%` } as React.CSSProperties}
                className="calc-range mt-3 w-full"
              />
              <p className="mt-2 text-xs text-dim">
                More than {cfg.pages.max} pages?{" "}
                <Link href="#contact" className="text-brand underline underline-offset-2">
                  Talk to our team
                </Link>{" "}
                for a custom quote.
              </p>
            </div>

            <fieldset>
              <legend className="mb-3 text-sm font-semibold">Extra packs</legend>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {cfg.packs.map((p) => (
                  <Toggle key={p.id} label={p.label} checked={packs.includes(p.id)} onChange={(v) => toggle(packs, setPacks, p.id, v)} />
                ))}
              </div>
            </fieldset>
          </div>

          {/* Total */}
          <div className="relative flex min-h-0 flex-col">
            {discount > 0 && (
              <p aria-hidden="true" className="pointer-events-none absolute -top-7 right-2 z-10 rotate-[-6deg] text-right font-serif text-2xl leading-none text-paper italic">
                {discount}% off
                <span className="block text-base text-brand">for new clients</span>
              </p>
            )}
            <div
              aria-live="polite"
              className="flex min-h-0 flex-1 flex-col rounded-[1.75rem] border border-white/15 bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-brand/[0.08] p-6 backdrop-blur-md lg:p-[clamp(1rem,2.6vh,1.5rem)]"
            >
              <p className="font-mono text-[11px] tracking-[0.2em] text-dim uppercase">Estimated total</p>
              <p className="mt-1 font-display text-5xl leading-none font-bold lg:text-[clamp(2.5rem,6.5vh,3.25rem)]">{est.hours} Hours</p>
              <div className="mt-4 flex items-start justify-between gap-3 border-t border-white/10 pt-4">
                <div>
                  <p className="font-display text-2xl font-bold">{money}</p>
                  <p className="mt-1 text-[11px] leading-snug text-dim">
                    {discount > 0 ? `${discount}% new-client discount included. ` : ""}About {est.weeks} {est.weeks === 1 ? "week" : "weeks"} to launch.
                  </p>
                </div>
                <label className="sr-only" htmlFor={`${uid}-cur`}>
                  Currency
                </label>
                <select
                  id={`${uid}-cur`}
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="rounded-full border border-brand/70 bg-black px-3 py-1.5 text-xs font-semibold text-paper focus:outline-2 focus:outline-brand"
                >
                  {cfg.currencies.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mt-4 min-h-0 flex-1 overflow-y-auto border-t border-white/10 pt-4 [scrollbar-width:thin]">
                <p className="text-xs font-semibold">Included in your project:</p>
                <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-paper/80">
                  {est.included.map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <Check className="mt-px size-3.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="#contact"
                onClick={shareEstimate}
                className="group mt-5 inline-flex items-center gap-3 self-start rounded-full border border-brand/70 py-1.5 pr-1.5 pl-5 text-sm font-semibold transition hover:bg-brand hover:text-on-brand"
              >
                Discuss your project
                <span className="grid size-9 place-items-center rounded-full bg-brand text-on-brand transition group-hover:bg-on-brand group-hover:text-brand">
                  <Arrow />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
