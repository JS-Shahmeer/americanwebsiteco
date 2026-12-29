import Link from "next/link";
import { industryLabel, workCases } from "@/content/case-studies";
import { Photo } from "@/components/Photo";
import { Arrow } from "./ui";

/**
 * Portfolio section in the style of deswave's "Work" scroll:
 * a giant pinned word with two staggered columns of landscape project cards
 * that tilt flat as they scroll up over it (CSS scroll-driven animation, no JS).
 */
export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative bg-band [overflow-x:clip]">
      {/* Pinned giant word */}
      <div className="sticky top-0 flex h-svh flex-col items-center justify-center px-4 text-center">
        <h2
          id="work-title"
          className="font-display text-[34vw] leading-[0.78] font-bold tracking-[-0.06em] text-paper sm:text-[27vw] lg:text-[23vw]"
        >
          Work
        </h2>
        <p className="mt-6 max-w-md text-sm text-dim sm:text-base">
          Selected websites designed for businesses like yours.
        </p>
      </div>

      {/* Cards scroll over the word */}
      <div className="relative z-10 container-x -mt-[100svh] pt-[80svh] pb-24 sm:pb-32">
        <ul className="grid gap-y-12 sm:mb-[24vh] sm:grid-cols-2 sm:gap-x-[4vw] sm:gap-y-[12vh] lg:gap-x-[5vw]">
          {workCases.map((w, i) => (
            <li key={w.slug} className={i % 2 ? "sm:translate-y-[24vh]" : ""}>
              <article className="work-card group" style={{ "--tilt-z": i % 2 ? "7deg" : "-7deg" } as React.CSSProperties}>
                <Link href={`/case-studies/${w.slug}`} className="block rounded-[1.75rem] focus-visible:outline-offset-4">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-card shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]">
                    <Photo
                      id={w.images[0].src}
                      alt={`${w.name} website design`}
                      sizes="(min-width: 1024px) 45vw, (min-width: 640px) 46vw, 92vw"
                      className="object-top transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-black/60 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-paper uppercase backdrop-blur-md">
                      {industryLabel(w.industry)}
                    </span>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold sm:text-2xl">{w.name}</h3>
                    <span
                      aria-hidden="true"
                      className="grid size-11 shrink-0 place-items-center rounded-full border border-hairline text-brand transition group-hover:border-brand group-hover:bg-brand group-hover:text-on-brand"
                    >
                      <Arrow />
                    </span>
                  </div>
                </Link>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-24 flex justify-center sm:mt-0">
          <Link
            href="/case-studies"
            className="group grid size-40 place-items-center rounded-full border border-paper/25 bg-band text-center font-display text-base font-semibold transition hover:border-brand hover:bg-brand hover:text-on-brand sm:size-48 sm:text-lg"
          >
            <span className="flex flex-col items-center gap-2">
              View all
              <br />
              projects
              <Arrow />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
