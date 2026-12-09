import Link from "next/link";
import { hero, heroStats } from "@/content/site";
import { HeroCanvas } from "./HeroCanvas";
import { ReviewBadges } from "./ReviewBadges";
import { Arrow, Rings } from "./ui";

/** Full-screen hero: everything (headline, CTAs, stats, review badges) fits in one viewport. */
export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-black pt-24 pb-5 [@media(max-height:700px)]:pb-3 [@media(max-height:700px)]:pt-[5.25rem] sm:pt-28 sm:pb-8 lg:h-svh lg:min-h-[640px]"
    >
      {/* Animated particle-wave canvas art */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[58%] sm:h-[66%]">
        <HeroCanvas className="absolute inset-0 size-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black/40" />
      </div>
      <div aria-hidden="true" className="absolute top-[38%] left-1/2 -z-10 aspect-square w-[90vw] -translate-x-1/2 rounded-full border border-white/[0.06] sm:w-[46vw]" />
      <Rings className="animate-spin-slow pointer-events-none absolute -top-40 -right-56 -z-10 size-[56rem] opacity-30 sm:-right-40" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[radial-gradient(60%_60%_at_50%_100%,rgb(201_243_29/0.16),transparent_70%)]" />

      <div className="container-x flex flex-1 flex-col">
        <div className="grid flex-1 content-center items-end gap-6 [@media(max-height:700px)]:gap-4 sm:gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          <div>
            <p className="tag">{"// "}{hero.eyebrow}</p>
            <h1
              id="hero-title"
              className="mt-4 [@media(max-height:700px)]:mt-3 text-[clamp(2.4rem,11vw,2.9rem)] leading-[0.98] font-bold sm:mt-5 sm:text-7xl lg:text-[clamp(3.4rem,10.2vh,5.6rem)]"
            >
              {hero.titleTop}
              <br />
              <span className="accent pr-2">{hero.titleAccent}</span> {hero.titleBottom}
            </h1>
          </div>
          <div className="lg:pb-2">
            <p className="text-[15px] leading-relaxed text-dim [@media(max-height:700px)]:text-sm sm:text-lg">{hero.lead}</p>
            <div className="mt-5 flex flex-wrap gap-3 [@media(max-height:700px)]:mt-4 sm:mt-6">
              <Link href={hero.primary.href} className="btn-primary">
                {hero.primary.label} <Arrow />
              </Link>
              <Link href={hero.secondary.href} className="btn-ghost">
                {hero.secondary.label}
              </Link>
            </div>
            <dl className="mt-6 grid grid-cols-3 gap-2.5 [@media(max-height:700px)]:mt-4 sm:mt-8 sm:gap-3">
              {heroStats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse rounded-2xl border border-hairline bg-black/50 p-3 backdrop-blur-md [@media(max-height:700px)]:p-2.5 sm:p-4">
                  <dt className="mt-1 text-[11px] leading-tight text-dim sm:text-xs">{s.label}</dt>
                  <dd className="font-display text-xl font-bold text-paper sm:text-3xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <ReviewBadges className="mt-6 [@media(max-height:700px)]:mt-4 sm:mt-8" />
      </div>
    </section>
  );
}
