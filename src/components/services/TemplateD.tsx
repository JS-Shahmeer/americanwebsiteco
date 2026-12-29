import Link from "next/link";
import type { ReactNode } from "react";
import { menuLabel, type ServicePage } from "@/content/services";
import { cardBySlug, partnerBySlug } from "@/content/service-layouts";
import type { CardStyle, Compare } from "@/content/service-categories";
import { Breadcrumbs, type Crumb } from "@/components/inner/Breadcrumbs";
import { ContactForm } from "@/components/home/ContactForm";
import { ProposalButton } from "@/components/ProposalButton";
import { ChatMock, Chip, PartnerBadge, PlatformTile, Tick, TickList } from "./parts";

/* Template D (Figma "Services – Redesign", light mix): blocks shared by the
   Services overview and the category pages (Website Design, Ecommerce, ...). */

const href = (s: ServicePage) => `/services/${s.slug}`;

/** Dark hero with a "what's included" card on the right. */
export function HubHero({ crumbs, title, lead, bullets, includes, actions }: { crumbs: Crumb[]; title: ReactNode; lead: string; bullets: ReactNode[]; includes: string[]; actions?: ReactNode }) {
  return (
    <section aria-labelledby="page-title" className="relative isolate bg-black pt-32 pb-10 sm:pt-36">
      <div aria-hidden="true" className="wash-hero absolute inset-0 -z-10" />
      <div className="container-x grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16">
        <div>
          <Breadcrumbs items={crumbs} />
          <h1 id="page-title" className="mt-7 text-[clamp(2.75rem,11vw,4.5rem)] leading-[1.02] font-bold tracking-tight lg:text-[5rem]">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">{lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {actions ?? (
              <>
                <ProposalButton>Get my free proposal →</ProposalButton>
                <Link href="/website-calculator" className="btn-ghost">
                  Estimate my cost in 60s
                </Link>
              </>
            )}
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
            {bullets.map((b, i) => (
              <li key={i} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[1.6rem] border border-white/10 bg-[linear-gradient(160deg,#141414,#0a0a0a)] p-7 sm:p-8">
          <h2 className="font-display text-xl font-bold">Every plan includes</h2>
          <ul className="mt-5 divide-y divide-white/10">
            {includes.map((i) => (
              <li key={i} className="flex items-center gap-3 py-3 text-white/85">
                <Tick /> {i}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Dots({ n }: { n: number }) {
  return (
    <span role="img" aria-label={`${n} of 3`} className="inline-flex gap-1">
      {[0, 1, 2].map((i) => (
        <span key={i} className={`size-2.5 rounded-full ${i < n ? "bg-[#222]" : "bg-[#d4d4cc]"}`} />
      ))}
    </span>
  );
}

/** Platform comparison table (scrolls sideways on phones). */
export function CompareTable({ cmp }: { cmp: Compare }) {
  return (
    <div className="overflow-x-auto rounded-3xl border border-hairline bg-white">
      <table className="w-full min-w-[44rem] text-left text-sm">
        <thead className="bg-[#0b0b0b] text-white">
          <tr>
            <td className="p-5" />
            {cmp.platforms.map((p) => (
              <th key={p} scope="col" className="p-5 font-display text-base font-bold">
                {p}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-hairline">
          <tr>
            <th scope="row" className="p-5 font-normal">
              Best for
            </th>
            {cmp.bestFor.map((b, i) => (
              <td key={i} className="p-5">
                {b}
              </td>
            ))}
          </tr>
          {cmp.rows.map((r) => (
            <tr key={r.label}>
              <th scope="row" className="p-5 font-normal">
                {r.label}
              </th>
              {r.dots.map((n, i) => (
                <td key={i} className="p-5">
                  <Dots n={n} />
                  {r.notes?.[i] && <span className="mt-1 block text-xs text-dim">{r.notes[i]}</span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const price = (s: ServicePage) => {
  const p = cardBySlug[s.slug]?.price;
  return p ? (
    <>
      From <strong>{p}</strong>
    </>
  ) : (
    "Custom quote"
  );
};

/** Platform card on cream (websites and stores). */
function PlatformCard({ s }: { s: ServicePage }) {
  const c = cardBySlug[s.slug];
  return (
    <li className="flex flex-col rounded-3xl border border-hairline bg-white p-6 shadow-[0_1px_1px_rgb(0_0_0/0.04)]">
      <div className="flex items-start justify-between gap-3">
        {c?.tile && <PlatformTile tile={c.tile} />}
        {partnerBySlug[s.slug] && <PartnerBadge label={partnerBySlug[s.slug]} />}
      </div>
      <h3 className="mt-5 text-2xl font-bold">{menuLabel(s)}</h3>
      {c?.bestFor && <p className="mt-1 text-xs font-semibold text-[var(--brand-ink)]">Best for: {c.bestFor}</p>}
      <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-dim">{c?.body ?? s.lead}</p>
      <div className="mt-5 flex items-center justify-between border-t border-hairline pt-4 text-sm">
        <span>{price(s)}</span>
        <Link href={href(s)} className="font-semibold text-[var(--brand-ink)] hover:underline">
          View {menuLabel(s)} →
        </Link>
      </div>
    </li>
  );
}

/** "Not sure?" card that closes a grid. */
function HelpCard({ title, body, dark = true }: { title: string; body: string; dark?: boolean }) {
  return (
    <li className={`flex flex-col justify-between rounded-3xl p-6 ${dark ? "bg-[#0b0b0b] text-white" : "border border-white/10 bg-[#0e0e0e]"}`}>
      <div>
        <h3 className="text-2xl font-bold">{title}</h3>
        <p className="mt-3 text-white/70">{body}</p>
      </div>
      <ProposalButton className="btn-primary mt-6 self-start">Get a recommendation</ProposalButton>
    </li>
  );
}

/** Card grid for a group of service pages. Platform and AI grids sit on cream, custom and CRM on dark. */
export function ServiceCards({ style, pages, help = true }: { style: CardStyle; pages: readonly ServicePage[]; help?: boolean }) {
  if (style === "platform") {
    const cols = pages.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
    const showHelp = help && pages.length % 3 === 2;
    return (
      <ul className={`grid gap-5 sm:grid-cols-2 ${cols}`}>
        {pages.map((s) => (
          <PlatformCard key={s.slug} s={s} />
        ))}
        {showHelp && <HelpCard title="Not sure which platform?" body="Tell us how you sell and who updates the site. We'll recommend the right platform on a free 15-minute call." />}
      </ul>
    );
  }
  if (style === "custom")
    return (
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {pages.map((s) => {
          const c = cardBySlug[s.slug];
          return (
            <li key={s.slug} className="flex flex-col rounded-3xl border border-white/10 bg-[#0e0e0e] p-6">
              <div className="flex flex-wrap gap-1.5">
                {c?.tags?.map((t) => (
                  <Chip key={t} className="border-white/15 text-white/70">
                    {t}
                  </Chip>
                ))}
              </div>
              <h3 className="mt-4 text-2xl leading-tight font-bold">{c?.title ?? s.name}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-dim">{c?.body ?? s.lead}</p>
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
                <span>Quoted after a call</span>
                <Link href={href(s)} className="font-semibold text-brand hover:underline">
                  {menuLabel(s)} development →
                </Link>
              </div>
            </li>
          );
        })}
        {help && <HelpCard dark={false} title="Not sure what you need?" body="Tell us the problem. We'll suggest the simplest build that solves it, with a fixed quote." />}
      </ul>
    );
  if (style === "ai")
    return (
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <li className="sm:col-span-2 lg:col-span-1 lg:row-span-2">
          <ChatMock className="h-full" />
        </li>
        {pages.map((s) => (
          <li key={s.slug} className="flex flex-col rounded-3xl border border-hairline bg-white p-6">
            <h3 className="text-2xl font-bold">{s.name}</h3>
            <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-dim">{cardBySlug[s.slug]?.body ?? s.lead}</p>
            <Link href={href(s)} className="mt-5 border-t border-hairline pt-4 text-sm font-semibold text-[var(--brand-ink)] hover:underline">
              View {s.name} →
            </Link>
          </li>
        ))}
      </ul>
    );
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {pages.map((s) => (
        <li key={s.slug} className="flex flex-col rounded-3xl border border-white/10 bg-[#0e0e0e] p-6">
          <div className="h-7">{partnerBySlug[s.slug] && <PartnerBadge label={partnerBySlug[s.slug]} />}</div>
          <h3 className="mt-4 text-2xl font-bold">{menuLabel(s)}</h3>
          <p className="mt-2 flex-1 leading-relaxed text-dim">{cardBySlug[s.slug]?.body ?? s.lead}</p>
          <Link href={href(s)} className="mt-5 border-t border-white/10 pt-4 text-sm font-semibold text-brand hover:underline">
            View {menuLabel(s)} →
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Dark calculator promo card. Sits on cream. */
export function CalcPromo() {
  return (
    <section aria-labelledby="calc-title" className="theme-cream pb-13 md:pb-16">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[2rem] bg-[linear-gradient(110deg,var(--brand-tint),#0b0b0b_55%)] p-8 text-white sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 id="calc-title" className="font-display text-3xl font-bold sm:text-4xl">
              Not sure what it <span className="font-serif font-normal text-[var(--color-brand)] italic">will cost?</span>
            </h2>
            <p className="mt-3 text-lg text-white/70">Pick your pages and features and get an instant estimate in your currency.</p>
          </div>
          <Link href="/website-calculator" className="btn-primary">
            Open the calculator →
          </Link>
        </div>
      </div>
    </section>
  );
}

const ctaPoints = ["We reply within 1 business day", "15-minute call to understand your goals", "Fixed quote and timeline, no obligation"];

/** Closing CTA with the enquiry form. */
export function CtaForm({ before, accent, service }: { before: string; accent: string; service?: string }) {
  return (
    <section aria-labelledby="cta-title" className="section bg-black">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">
        <div>
          <h2 id="cta-title" className="font-display text-4xl leading-[1.05] font-bold sm:text-5xl lg:text-6xl">
            {before} <span className="accent">{accent}</span>
          </h2>
          <p className="mt-5 max-w-md text-lg text-dim">Tell us about your business. You&apos;ll get a free proposal with a fixed, itemised quote.</p>
          <TickList items={ctaPoints} className="mt-8 text-white/85" />
        </div>
        <ContactForm service={service} />
      </div>
    </section>
  );
}
