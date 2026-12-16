import Link from "next/link";

/** Closing call to action used on inner pages: big question with a giant "Let's talk" link. */
export function CtaBand({ before, accent, link, href = "/#contact" }: { before: string; accent: string; link: string; href?: string }) {
  return (
    <section aria-labelledby="cta-title" className="theme-light relative overflow-hidden py-24 md:py-32">
      <div className="container-x text-center">
        <h2 id="cta-title" className="mx-auto max-w-4xl text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
          {before} <span className="accent">{accent}</span>
        </h2>
        <Link
          href={href}
          className="group mt-10 inline-flex items-center gap-4 font-display text-[clamp(2.75rem,14vw,3.75rem)] font-bold tracking-tight sm:text-8xl lg:text-9xl"
        >
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_6px] bg-left-bottom bg-no-repeat pb-2 transition-[background-size] duration-500 group-hover:bg-[length:100%_6px]">
            {link}
          </span>
          <span className="grid size-16 shrink-0 place-items-center rounded-full bg-brand text-on-brand transition duration-500 group-hover:rotate-45 sm:size-24 lg:size-28">
            <svg viewBox="0 0 24 24" className="size-7 sm:size-10" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </span>
        </Link>
      </div>
    </section>
  );
}
