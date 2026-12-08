import Link from "next/link";
import { hero, stats, trustBadges } from "@/content/site";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-ink pt-32 pb-20 text-white sm:pt-40 lg:pb-28"
    >
      {/* Background glow + grid */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -right-40 size-[38rem] rounded-full bg-navy/50 blur-3xl" />
        <div className="absolute -bottom-48 -left-32 size-[30rem] rounded-full bg-brand/25 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="eyebrow text-white/80!">
            <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="mt-6 text-[2.6rem] leading-[1.02] font-extrabold sm:text-6xl lg:text-7xl"
          >
            {hero.title[0]}{" "}
            <span className="bg-gradient-to-r from-[#ff6b78] to-brand bg-clip-text text-transparent">
              {hero.title[1]}
            </span>{" "}
            {hero.title[2]}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">{hero.lead}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={hero.primary.href} className="btn-primary">
              {hero.primary.label}
              <Arrow />
            </Link>
            <Link href={hero.secondary.href} className="btn-ghost text-white">
              {hero.secondary.label}
            </Link>
          </div>

          <ul aria-label="Included in every build" className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/55">
            {trustBadges.map((b) => (
              <li key={b} className="flex items-center gap-1.5">
                <Check />
                {b}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </div>

      {/* Stats */}
      <div className="container-x mt-16 lg:mt-24">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-ink-2/80 p-6 sm:p-8">
              <dt className="text-sm text-white/60">{s.label}</dt>
              <dd className="mt-2 font-display text-3xl font-bold sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-lg lg:max-w-none">
      {/* Browser mockup */}
      <div className="animate-float rounded-2xl bg-white p-2 shadow-2xl shadow-black/40">
        <div className="flex items-center gap-1.5 px-2 py-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 h-5 flex-1 rounded-md bg-cream" />
        </div>
        <div className="overflow-hidden rounded-xl bg-gradient-to-br from-navy to-ink p-5 sm:p-7">
          <div className="h-3 w-24 rounded bg-white/30" />
          <div className="mt-4 h-6 w-4/5 rounded bg-white" />
          <div className="mt-2 h-6 w-3/5 rounded bg-brand" />
          <div className="mt-4 h-2.5 w-full rounded bg-white/20" />
          <div className="mt-2 h-2.5 w-11/12 rounded bg-white/20" />
          <div className="mt-5 flex gap-2">
            <div className="h-8 w-24 rounded-full bg-brand" />
            <div className="h-8 w-20 rounded-full border border-white/30" />
          </div>
          <div className="mt-6 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-16 rounded-lg bg-white/10" />
            ))}
          </div>
        </div>
      </div>

      {/* Floating cards */}
      <div className="absolute -bottom-6 -left-4 w-48 rounded-2xl bg-white p-4 text-ink shadow-xl sm:-left-10 sm:w-56">
        <p className="text-xs font-semibold text-muted">Organic traffic</p>
        <svg viewBox="0 0 120 40" className="mt-2 h-10 w-full">
          <path d="M0 36 L20 30 L40 32 L60 20 L80 22 L100 10 L120 4" fill="none" stroke="#d62839" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <p className="mt-1 text-lg font-bold text-ink">Up and to the right</p>
      </div>
      <div className="absolute -top-6 -right-2 rounded-2xl bg-white px-4 py-3 text-ink shadow-xl sm:-right-6">
        <p className="text-xs font-semibold text-muted">Core Web Vitals</p>
        <p className="mt-1 flex items-center gap-2 font-bold">
          <span className="size-2.5 rounded-full bg-[#28c840]" /> Passed
        </p>
      </div>
    </div>
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
      <path d="M4 10h12m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="size-4 text-[#4ade80]" aria-hidden="true">
      <path d="m4 10 4 4 8-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
