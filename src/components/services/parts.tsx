import Link from "next/link";
import { Photo } from "@/components/Photo";
import type { ReactNode } from "react";
import type { Tier, Tile } from "@/content/service-layouts";
import { chatExample } from "@/content/service-layouts";
import { ProposalButton } from "@/components/ProposalButton";
import { Icon } from "./Icon";

/* Building blocks shared by the "light mix" service layouts and the Services overview. */

/** Section heading on the left, short intro on the right (stacks on mobile). */
export function SectionHead({ id, children, sub, className = "" }: { id: string; children: ReactNode; sub?: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12 ${className}`}>
      <h2 id={id} className="h2 max-w-3xl">
        {children}
      </h2>
      {sub && <p className="max-w-md text-lg leading-relaxed text-dim lg:text-right">{sub}</p>}
    </div>
  );
}

export function Tick({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`grid size-[1.375rem] shrink-0 place-items-center rounded-full bg-brand text-on-brand ${className}`}>
      <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3.5 8.5 3 3 6-7" />
      </svg>
    </span>
  );
}

export function TickList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`grid gap-3 ${className}`}>
      {items.map((i) => (
        <li key={i} className="flex items-start gap-3 leading-snug">
          <Tick className="mt-px" />
          {i}
        </li>
      ))}
    </ul>
  );
}

/** Small pill: tech tags, channels, integrations. */
export function Chip({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`inline-flex items-center rounded-full border border-hairline px-3 py-1 text-xs ${className}`}>{children}</span>;
}

export function PartnerBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-[var(--brand-tint)] px-3 py-1 text-xs font-semibold text-[var(--color-brand)]">
      <span aria-hidden="true">✓</span> {label}
    </span>
  );
}

/** Coloured letter tile standing in for a platform's mark. */
export function PlatformTile({ tile }: { tile: Tile }) {
  return (
    <span aria-hidden="true" className="grid size-12 place-items-center rounded-xl font-display text-lg font-bold" style={{ background: tile.bg, color: tile.fg }}>
      {tile.mark}
    </span>
  );
}

/** Icon in a dark rounded square (cards on cream). */
export function IconTile({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`grid size-12 shrink-0 place-items-center rounded-2xl bg-[#0b0b0b] text-[var(--color-brand)] ${className}`}>
      <Icon name={name} className="size-6" />
    </span>
  );
}

/** Three pricing tiers. `price` null renders as a custom quote. */
export function TierCards({ tiers, tone, unit, idPrefix }: { tiers: Tier[]; tone: "light" | "dark"; unit?: string; idPrefix: string }) {
  const dark = tone === "dark";
  return (
    <ul className="grid gap-5 lg:grid-cols-3">
      {tiers.map((t) => {
        const id = `${idPrefix}-${t.name.toLowerCase()}`;
        const pop = t.popular;
        return (
          <li
            key={t.name}
            aria-labelledby={id}
            className={`relative flex flex-col rounded-[1.6rem] p-7 sm:p-8 ${
              dark ? (pop ? "bg-[#151515] ring-1 ring-white/10" : "bg-[#0b0b0b]") : pop ? "border-2 border-[#0b0b0b] bg-white" : "border border-hairline bg-white"
            } ${dark ? "text-white" : "text-[#0b0b0b]"}`}
          >
            {pop && <span className="mb-3 self-start rounded-md bg-brand px-2.5 py-1 text-[0.7rem] font-bold tracking-wide text-on-brand uppercase">Most popular</span>}
            <h3 id={id} className="text-2xl font-bold">
              {t.name}
            </h3>
            <p className={`mt-1 ${dark ? "text-white/60" : "text-[#5b5b55]"}`}>{t.for}</p>
            <p className={`mt-4 font-display font-bold ${dark ? "text-brand" : "text-[var(--brand-ink)]"}`}>
              {t.price ? (
                <>
                  <span className="text-[2.75rem] leading-none">{t.price}</span>
                  <span className={`ml-1.5 text-base font-medium ${dark ? "text-white/60" : "text-[#5b5b55]"}`}>{unit ?? "from"}</span>
                </>
              ) : (
                <span className="text-3xl leading-tight">Custom quote</span>
              )}
            </p>
            <TickList items={t.items} className={`mt-6 mb-8 flex-1 text-[0.95rem] ${dark ? "text-white/85" : "text-[#2a2a2a]"}`} />
            <ProposalButton
              className={`btn w-full ${pop ? "bg-brand text-on-brand hover:bg-brand-2" : dark ? "border border-white/15 text-white hover:border-white/40" : "border border-[#bdbdb3] hover:border-[#0b0b0b]"}`}
            >
              {t.cta}
            </ProposalButton>
          </li>
        );
      })}
    </ul>
  );
}

/** Compact Website + SEO + Social bundle pitch shown near the end of every service page. */
export function BundleStrip({ className = "bg-black" }: { className?: string }) {
  return (
    <section aria-labelledby="bundle-title" id="bundle" className={`py-13 md:py-16 ${className}`}>
      <div className="container-x">
        <div className="flex flex-col gap-8 rounded-[2rem] bg-[linear-gradient(110deg,var(--brand-tint),#0b0b0b_55%)] p-8 text-white ring-1 ring-white/10 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-brand)] uppercase">Bundle &amp; save</p>
            <h2 id="bundle-title" className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              Website + SEO + Social, <span className="font-serif font-normal text-[var(--color-brand)] italic">one plan</span>
            </h2>
            <p className="mt-3 text-lg text-white/70">One team for your website, rankings and social media, with one monthly report.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ProposalButton>Get a bundle proposal</ProposalButton>
            <Link href="/website-calculator" className="btn border border-white/20 text-white hover:border-white/50">
              Estimate my cost
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Closing call to action of a service page. */
export function FinalCta({ before, accent, sub, photo, children }: { before: string; accent: string; sub: string; photo?: string; children?: ReactNode }) {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-black py-16 md:py-24">
      {photo && (
        <div aria-hidden="true" className="absolute inset-0 -z-20">
          <Photo id={photo} alt="" sizes="100vw" className="opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black/85" />
        </div>
      )}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[radial-gradient(60%_80%_at_50%_100%,rgb(var(--brand-rgb)/0.14),transparent)]" />
      <div className="container-x text-center">
        <h2 id="cta-title" className="mx-auto max-w-4xl font-display text-4xl leading-[1.05] font-bold sm:text-5xl lg:text-6xl">
          {before} <span className="accent">{accent}</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-dim">{sub}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          {children ?? (
            <>
              <ProposalButton>Get my free proposal →</ProposalButton>
              <Link href="/contact" className="btn-ghost">
                Book a 15-min call
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/** Full-width photo strip between sections. */
export function PhotoBand({ children }: { children: ReactNode }) {
  return <div className="relative h-56 overflow-hidden rounded-[1.4rem] sm:h-72 lg:h-[22rem]">{children}</div>;
}

/** Example AI conversation, labelled as an illustration. */
export function ChatMock({ name = chatExample.name, className = "" }: { name?: string; className?: string }) {
  return (
    <figure className={`rounded-[1.4rem] bg-[#0b0b0b] p-5 text-white ring-1 ring-white/10 ${className}`}>
      <div className="flex items-center gap-3 border-b border-white/10 pb-4">
        <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-brand text-xs font-bold text-on-brand">
          AI
        </span>
        <div>
          <p className="text-sm font-semibold">{name}</p>
          <p className="flex items-center gap-1.5 text-xs text-[var(--color-brand)]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" /> Online · replies instantly
          </p>
        </div>
      </div>
      <ul className="mt-4 grid gap-2.5 text-sm">
        {chatExample.messages.map((m, i) => (
          <li key={i} className={m.from === "bot" ? "max-w-[85%] rounded-2xl rounded-tl-md bg-white/[0.07] px-4 py-2.5" : "ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-brand px-4 py-2.5 text-on-brand"}>
            {m.text}
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap gap-2">
        {chatExample.slots.map((s) => (
          <span key={s} className="rounded-lg border border-brand/60 px-3 py-1.5 text-xs text-[var(--color-brand)]">
            {s}
          </span>
        ))}
      </div>
      <figcaption className="mt-4 text-[0.7rem] text-white/40">Example conversation for illustration</figcaption>
    </figure>
  );
}

/** "New lead → your CRM" card that sits beside the chat mock. */
export function LeadCard({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-2xl bg-white p-5 text-[#0b0b0b] shadow-2xl shadow-black/40 ${className}`}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">New lead → your CRM</p>
        <span className="rounded-md bg-brand px-2 py-0.5 text-[0.65rem] font-bold text-on-brand">HOT</span>
      </div>
      <dl className="mt-3 grid gap-1.5 text-sm">
        {chatExample.lead.map((r) => (
          <div key={r.k} className="flex justify-between gap-6 border-t border-black/5 pt-1.5">
            <dt className="text-[#5b5b55]">{r.k}</dt>
            <dd className="font-medium">{r.v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-xs text-[#5b5b55]">Handed to a person when unsure, with the full conversation.</p>
    </div>
  );
}
