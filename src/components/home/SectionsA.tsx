import Link from "next/link";
import { aboutMore, photos, rollWords, strategies, values, valuesIntro, whyUs } from "@/content/site";
import { Photo } from "@/components/Photo";
import { ServicesMarquee } from "./ServicesMarquee";
import { Arrow, Check, Heading } from "./ui";

/** Rolling keyword band (deswave "roll" strip, in brand colors). */
export function RollBand() {
  const words = [...rollWords, ...rollWords];
  return (
    <div aria-hidden="true" className="relative z-10 -my-6 overflow-hidden py-6">
      <div className="bg-brand py-5 [transform:rotate(-1.5deg)_scale(1.03)]">
      <div className="flex w-max animate-marquee items-center gap-10">
        {words.map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl font-bold whitespace-nowrap text-on-brand sm:text-4xl">
            {w}
            <svg viewBox="0 0 24 24" className="size-6 sm:size-8" fill="currentColor"><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" /></svg>
          </span>
        ))}
      </div>
      </div>
    </div>
  );
}

/** "Ideas engineered into growth" card + "Bringing your vision to reality" photo collage. */
export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="section relative overflow-hidden">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] border border-brand/20 bg-gradient-to-br from-[var(--brand-tint)] via-[#0a0a0a] to-black p-8 sm:p-14 lg:p-20">
          <div aria-hidden="true" className="absolute -top-16 -right-16 size-36 rotate-12 sm:-top-10 sm:-right-10 rounded-[2rem] bg-gradient-to-br from-brand-2 to-brand-3 opacity-80 sm:size-64" />
          <div aria-hidden="true" className="absolute -bottom-16 left-1/3 hidden size-40 sm:block -rotate-12 rounded-[2rem] bg-gradient-to-br from-brand-2 to-brand-3 opacity-50" />
          <div className="relative max-w-2xl">
            <h2 id="intro-title" className="text-4xl leading-[1.02] font-bold sm:text-6xl lg:text-7xl">
              Ideas engineered into <span className="accent">growth.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg text-paper/75">
              Websites, apps, SEO and brands: one senior team taking you from first sketch to shipped, ranked and scaling.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#contact" className="btn-primary">Start a project <Arrow /></Link>
              <Link href="#work" className="btn-ghost">See our work</Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

/** "Bringing your vision to reality": white band with photo collage (deswave about area). */
export function About() {
  return (
    <section aria-labelledby="vision-title" className="section theme-light">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div className="relative grid grid-cols-5 gap-4">
          <div className="relative col-span-3 aspect-[3/4] overflow-hidden rounded-3xl">
            <Photo id={photos.whiteboard} alt="Strategy session at a whiteboard" sizes="(min-width: 1024px) 30vw, 60vw" />
            <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1 text-xs text-white backdrop-blur">Strategy session</span>
          </div>
          <div className="relative col-span-2 mt-16 aspect-[3/5] overflow-hidden rounded-3xl">
            <Photo id={photos.analytics} alt="Analytics dashboard on a laptop" sizes="(min-width: 1024px) 20vw, 40vw" />
            <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1 text-xs text-white backdrop-blur">SEO in action</span>
          </div>
          <div aria-hidden="true" className="absolute -bottom-6 left-1/2 grid size-28 -translate-x-1/2 place-items-center rounded-full bg-brand text-center font-mono text-[10px] leading-tight tracking-widest text-on-brand uppercase">
            Since<br />Day<br />One
          </div>
        </div>
        <div>
          <Heading
            id="vision-title"
            before="Bringing your vision to reality &"
            accent="your ideas"
            after="to execution."
            lead="American Website Co is a web design and development agency for small and growing US businesses. We plan, design, build and optimize websites that are easy to find on search engines, easy to quote for AI assistants, and easy for your customers to buy from."
          />
          <div className="mt-5 space-y-4 leading-relaxed text-dim">
            {aboutMore.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {aboutMore.points.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-sm font-medium">
                <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand text-[11px] font-bold text-on-brand">✓</span>
                {p}
              </li>
            ))}
          </ul>
          <Link href="/about" className="btn-primary mt-8">About us <Arrow /></Link>
        </div>
      </div>
    </section>
  );
}

/** Services: giant outline marquee behind a horizontal card rail (autobyte 3D carousel feel). */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section relative overflow-hidden bg-band">
      <div className="container-x">
        <Heading id="services-title" before="Services that sell" accent="without" after="compromise." center />
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden">
        <div className="flex w-max animate-marquee-slow">
          {[0, 1].map((k) => (
            <span key={k} className="outline-text pr-16 font-display text-[9rem] leading-none font-bold whitespace-nowrap sm:text-[14rem]">
              Services that sell without compromise ·
            </span>
          ))}
        </div>
      </div>

      <ServicesMarquee />

      <div className="container-x mt-10 text-center">
        <Link href="/services" className="btn-primary">Explore all services <Arrow /></Link>
        <p className="mt-4 text-xs text-dim">Every website can be bundled with SEO and social media marketing.</p>
      </div>
    </section>
  );
}

const valueIcons: Record<string, string> = {
  eye: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  flex: "M4 7h11m0 0-3-3m3 3-3 3M20 17H9m0 0 3-3m-3 3 3 3",
  hands: "M7 11 3 15l4 4 2-2m6-6 4 4-6 6-6-6 4-4 2 2 2-2-2-2-3 3",
  chart: "M4 20V10m6 10V4m6 16v-7m4 7H2",
};

export function CoreValues() {
  return (
    <section id="values" aria-labelledby="values-title" className="section theme-light">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
          <Heading id="values-title" before="Core values &" accent="strategy strength" />
          <p className="text-lg leading-relaxed text-dim">{valuesIntro}</p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          {/* Photo column with promise card */}
          <div className="relative grid grid-cols-2 gap-4 self-start">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Photo id={photos.meetingLaptop} alt="Client strategy meeting" sizes="(min-width: 1024px) 20vw, 50vw" />
            </div>
            <div className="relative mt-12 aspect-[4/5] overflow-hidden rounded-3xl">
              <Photo id={photos.darkDesk} alt="Designer workstation" sizes="(min-width: 1024px) 20vw, 50vw" />
            </div>
            <figure className="col-span-2 rounded-3xl bg-ink p-6 text-white sm:p-7">
              <svg viewBox="0 0 32 24" className="h-6 w-8 text-brand" aria-hidden="true">
                <path d="M0 24V13C0 5.5 4.5 1 12 0l1.5 3.5C8.5 5 6.5 8 6.5 11H12v13H0zm19 0V13c0-7.5 4.5-12 12-13l1.5 3.5c-5 1.5-7 4.5-7 7.5H31v13H19z" fill="currentColor" />
              </svg>
              <blockquote className="mt-4 font-display text-xl leading-snug font-semibold sm:text-2xl">
                We treat every website like it&apos;s our own business on the line, because your growth is how we measure ours.
              </blockquote>
              <figcaption className="mt-4 text-sm text-white/60">Our promise to every client</figcaption>
            </figure>
          </div>

          {/* Value cards */}
          <ul className="grid gap-4 sm:grid-cols-2">
            {values.map((v) => (
              <li key={v.title} className="card flex flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand text-on-brand">
                    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={valueIcons[v.icon]} />
                    </svg>
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-dim">{v.body}</p>
                <ul className="mt-5 space-y-2 border-t border-hairline pt-5 text-sm">
                  {v.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5">
                      <Check className="size-4" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const whyIcons: Record<string, string> = {
  puzzle: "M10 3h4v3a2 2 0 1 0 4 0V3h3v7h-3a2 2 0 1 0 0 4h3v7h-7v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V3z",
  spark: "M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M5 19l4-4M15 9l4-4",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5",
  hands: "M7 11l3-3 3 2 4-4 4 4-7 7-3-2-3 3-4-4z",
};

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="section wash-hero border-y border-hairline">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div>
          <Heading
            id="why-title"
            before="Stronger visibility & growth with our"
            accent="proven strategies"
            lead="We use smart strategies to improve your visibility, reach the right audience and turn traffic into real enquiries. Clear, data-driven work that helps your business grow."
          />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {whyUs.map((w) => (
              <li key={w.title} className="card flex items-center gap-4 p-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-brand/40 text-brand">
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                    <path d={whyIcons[w.icon]} />
                  </svg>
                </span>
                <span>
                  <span className="block font-semibold">{w.title}</span>
                  <span className="block text-xs text-dim">{w.sub}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div aria-hidden="true" className="absolute -top-6 right-2 size-40 rotate-12 sm:-right-4 rounded-3xl bg-brand" />
          <div aria-hidden="true" className="absolute -bottom-6 left-2 size-32 -rotate-12 sm:-left-4 rounded-3xl border-2 border-brand" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-hairline">
            <Photo id={photos.teamDiverse} alt="Agency team reviewing a website build" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Strategies() {
  return (
    <section aria-labelledby="strategies-title" className="section bg-band">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1">
          <div aria-hidden="true" className="absolute -top-8 left-2 size-44 -rotate-6 sm:-left-6 rounded-[2rem] bg-gradient-to-br from-brand-2 to-brand-3" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-hairline">
            <Photo id={photos.dashboardScreen} alt="Performance dashboard on a monitor" />
          </div>
          <div className="absolute -right-2 -bottom-8 w-52 rounded-2xl border border-hairline bg-card p-4 shadow-2xl sm:-right-8">
            <p className="text-xs text-dim">Organic sessions</p>
            <svg viewBox="0 0 120 40" className="mt-2 h-10 w-full" aria-hidden="true">
              <path d="M0 36 L20 30 L40 32 L60 20 L80 22 L100 10 L120 4" fill="none" stroke="var(--color-brand)" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <p className="mt-1 font-display text-lg font-bold">Trending up</p>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <Heading
            id="strategies-title"
            before="Smart strategies that drive real"
            accent="growth"
            lead="Our team combines smart strategy and creativity to deliver real results for your business. We focus on growth, visibility and meaningful experiences for your audience."
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {strategies.map((s) => (
              <li key={s} className="flex items-center gap-3 text-paper/90">
                <Check className="size-6" /> {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
