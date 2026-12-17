import Link from "next/link";
import { partners, partnerStatement } from "@/content/site";

function ShieldCheck({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" />
      <path d="m8.75 12 2.25 2.25 4.25-4.5" />
    </svg>
  );
}

function Chips({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-paper">{title}</h3>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="inline-block rounded-full border border-hairline px-3.5 py-1.5 text-sm text-paper/75 transition hover:border-brand/60 hover:text-brand">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Certified partner badges with the company statement and links to the matching service pages. */
export function Partners({ className = "bg-black" }: { className?: string }) {
  const s = partnerStatement;
  return (
    <section id="partners" aria-labelledby="partners-title" className={`section ${className}`}>
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 id="partners-title" className="h2">
            {s.title.before} <span className="accent">{s.title.accent}</span>
          </h2>
          <ul className="mt-10 grid grid-cols-2 gap-4" aria-label="Partner certifications">
            {partners.map((p) => {
              const body = (
                <>
                  <span className="grid size-11 place-items-center rounded-xl bg-brand/10 text-brand">
                    <ShieldCheck />
                  </span>
                  <span className="mt-5 block font-display text-2xl font-bold sm:text-3xl">{p.name}</span>
                  <span className="mt-1 block text-xs font-semibold tracking-[0.14em] text-brand uppercase">{p.tier}</span>
                </>
              );
              const cls = "card block h-full p-5 transition sm:p-7";
              return (
                <li key={p.id}>
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noopener" className={`${cls} hover:border-brand/50`}>
                      {body}
                    </a>
                  ) : (
                    <div className={cls}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="lg:pt-3">
          <div className="space-y-5 text-lg leading-relaxed text-dim">
            {s.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="mt-10 space-y-7 border-t border-hairline pt-8">
            <Chips title="Platforms we work in daily" items={s.platforms} />
            <Chips title="CRMs & ERPs we integrate" items={s.integrations} />
            <Chips title="AI agents we build" items={s.ai} />
          </div>
        </div>
      </div>
    </section>
  );
}
