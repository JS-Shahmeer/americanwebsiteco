import type { ReactNode } from "react";
import { reviewPlatforms, type ReviewPlatform } from "@/content/site";

/* Simple platform marks drawn for this site (not the platforms' logo files). */
const marks: Record<ReviewPlatform["id"], ReactNode> = {
  designrush: (
    <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
      <path d="M16 2 28 6.5v9.2c0 7.3-5 12.3-12 14.3C9 28 4 23 4 15.7V6.5L16 2Z" fill="#2563eb" />
      <path d="m10.5 16 3.8 3.8 7.2-7.6" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  clutch: (
    <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#17313b" />
      <path d="M20.6 11.4a6.4 6.4 0 1 0 0 9.2" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="16.6" cy="16" r="2.2" fill="#ef4136" />
    </svg>
  ),
  thumbtack: (
    <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#009fd9" />
      <path d="M10 9h12v3h-4.5v11.5L16 25l-1.5-1.5V12H10V9Z" fill="#fff" />
    </svg>
  ),
  bark: (
    <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#1f8efa" />
      <path d="M11.5 7.5h3v6.2a6 6 0 1 1-3 5.2V7.5Zm6 8.6a2.9 2.9 0 1 0 0 5.8 2.9 2.9 0 0 0 0-5.8Z" fill="#fff" />
    </svg>
  ),
  trustpilot: (
    <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
      <path d="m16 3 3.6 9.3h10L21.6 18l3.1 9.6L16 21.8l-8.7 5.8 3.1-9.6-8-5.7h10L16 3Z" fill="#00b67a" />
    </svg>
  ),
};

function Stars({ rating, id }: { rating: number; id: ReviewPlatform["id"] }) {
  const full = Math.round(rating);
  if (id === "trustpilot") {
    return (
      <span className="flex gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className={`grid size-3.5 place-items-center ${i < full ? "bg-[#00b67a]" : "bg-white/20"}`}>
            <svg viewBox="0 0 10 10" className="size-2.5"><path d="m5 1 1.1 2.9h3L6.7 5.7l.9 3L5 6.9 2.4 8.7l.9-3L.9 3.9h3L5 1Z" fill="#fff" /></svg>
          </span>
        ))}
      </span>
    );
  }
  return (
    <span className="flex text-[13px] leading-none tracking-tight" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < full ? "text-[#ffb400]" : "text-white/20"}>★</span>
      ))}
    </span>
  );
}

function Badge({ p }: { p: ReviewPlatform }) {
  const hasRating = typeof p.rating === "number";
  const detail =
    p.id === "designrush" && p.verified ? (
      <span className="font-mono text-[10px] tracking-[0.18em] text-[#7aa7ff] uppercase">Verified agency</span>
    ) : hasRating ? (
      <span className="flex items-center gap-1.5 text-[11px] text-paper/70">
        <Stars rating={p.rating as number} id={p.id} />
        <span>
          {p.id === "trustpilot" ? "TrustScore " : ""}
          <b className="font-semibold text-paper">{(p.rating as number).toFixed(1)}</b>
          {p.reviews ? ` | ${p.reviews} reviews` : " Rating"}
        </span>
      </span>
    ) : null;

  const label = hasRating
    ? `${p.name}: rated ${(p.rating as number).toFixed(1)} out of 5${p.reviews ? ` from ${p.reviews} reviews` : ""}`
    : p.id === "designrush" && p.verified
      ? `${p.name} verified agency`
      : p.name;

  const body = (
    <>
      {marks[p.id]}
      <span className="flex flex-col gap-1">
        <span className="font-display text-[15px] leading-none font-semibold tracking-tight text-paper">{p.name}</span>
        {detail}
      </span>
    </>
  );
  const cls =
    "flex h-full min-h-14 items-center gap-3 rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] px-4 py-2.5 backdrop-blur-md transition lg:min-h-16 lg:py-3";

  return (
    <li>
      {p.url ? (
        <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`} className={`${cls} hover:border-brand/50 hover:bg-white/[0.08]`}>
          {body}
        </a>
      ) : (
        <div aria-label={label} role="group" className={cls}>
          {body}
        </div>
      )}
    </li>
  );
}

export function ReviewBadges({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <p className="font-mono text-[11px] tracking-[0.25em] text-paper/50 uppercase">Find us on</p>
      <ul
        aria-label="Review platforms"
        tabIndex={0}
        className="-mx-5 mt-3 flex snap-x gap-2.5 overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 [&>li]:shrink-0 [&>li]:snap-start [&::-webkit-scrollbar]:hidden"
      >
        {reviewPlatforms.map((p) => (
          <Badge key={p.id} p={p} />
        ))}
      </ul>
    </div>
  );
}
