import Link from "next/link";
import { hero, heroStats, photos, trustBadges } from "@/content/site";
import { Photo } from "@/components/Photo";
import { Arrow, GlowWave, Rings } from "./ui";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-[#050505] pt-32 pb-16 sm:pt-40">
      <Rings className="animate-spin-slow pointer-events-none absolute -top-40 -right-56 -z-10 size-[56rem] opacity-40 sm:-right-40" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[radial-gradient(60%_60%_at_50%_100%,rgb(249_76_48/0.25),transparent_70%)]" />

      <div className="container-x">
        <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="tag">{"// "}{hero.eyebrow}</p>
            <h1 id="hero-title" className="mt-6 text-[2.9rem] leading-[0.98] font-bold sm:text-7xl lg:text-[5.6rem]">
              {hero.titleTop}
              <br />
              <span className="accent pr-2">{hero.titleAccent}</span> {hero.titleBottom}
            </h1>
          </div>
          <div className="lg:pb-4">
            <p className="text-lg leading-relaxed text-dim">{hero.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={hero.primary.href} className="btn-primary">
                {hero.primary.label} <Arrow />
              </Link>
              <Link href={hero.secondary.href} className="btn-ghost">
                {hero.secondary.label}
              </Link>
            </div>
          </div>
        </div>

        <ul aria-label="Included in every build" className="mt-10 flex flex-wrap gap-2.5">
          {trustBadges.map((b) => (
            <li key={b} className="flex items-center gap-2 rounded-xl border border-hairline bg-white/[0.03] px-3.5 py-2 text-xs text-paper/80">
              <span className="size-1.5 rounded-full bg-[#4ade80]" aria-hidden="true" />
              {b}
            </li>
          ))}
        </ul>

        {/* Media panel */}
        <div className="relative mt-12 overflow-hidden rounded-[2rem] border border-hairline">
          <div className="relative aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]">
            <Photo id={photos.teamLaptops} alt="Web design team collaborating on laptops" priority sizes="(min-width: 1280px) 1280px, 100vw" className="opacity-55" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
            <GlowWave className="absolute inset-x-0 bottom-0 h-1/2 w-full" />
          </div>
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-5 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
            <dl className="grid grid-cols-3 gap-3 sm:gap-4">
              {heroStats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse rounded-2xl border border-hairline bg-black/50 p-3 backdrop-blur-md sm:p-5">
                  <dt className="mt-1 text-[11px] leading-tight text-dim sm:text-sm">{s.label}</dt>
                  <dd className="font-display text-xl font-bold text-paper sm:text-4xl">{s.value}</dd>
                </div>
              ))}
            </dl>
            <p className="font-mono text-xs tracking-[0.25em] text-paper/70 uppercase">Design · Development · Growth</p>
          </div>
        </div>
      </div>
    </section>
  );
}
