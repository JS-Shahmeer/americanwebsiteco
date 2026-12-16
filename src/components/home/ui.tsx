export function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <path d="M4 10h12m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Check({ className = "size-4" }: { className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-full bg-brand/15 text-brand ${className}`} aria-hidden="true">
      <svg viewBox="0 0 20 20" className="size-[70%]">
        <path d="m4 10 4 4 8-8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** Section heading with an italic serif accent word and optional lead. */
export function Heading({
  id,
  before,
  accent,
  after,
  lead,
  center = false,
}: {
  id: string;
  before: string;
  accent: string;
  after?: string;
  lead?: string;
  center?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <h2 id={id} className="h2">
        {before} <span className="accent">{accent}</span>
        {after ? ` ${after}` : ""}
      </h2>
      {lead && <p className="mt-5 text-lg leading-relaxed text-dim">{lead}</p>}
    </div>
  );
}

/** Concentric wave rings (deswave-inspired abstract hero art). */
export function Rings({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="ringfade" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff" stopOpacity=".5" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="url(#ringfade)" strokeWidth="1">
        {Array.from({ length: 34 }).map((_, i) => (
          <ellipse key={i} cx="300" cy="300" rx={40 + i * 8} ry={28 + i * 7.6} transform={`rotate(${i * 4} 300 300)`} />
        ))}
      </g>
    </svg>
  );
}

/** Glowing dotted wave (autobyte-inspired hero floor). */
export function GlowWave({ className = "" }: { className?: string }) {
  const rows = 14;
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="wavefade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--color-brand-2)" }} stopOpacity=".05" />
          <stop offset=".6" style={{ stopColor: "var(--color-brand)" }} stopOpacity=".9" />
          <stop offset="1" style={{ stopColor: "var(--color-brand-3)" }} stopOpacity=".3" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#wavefade)" strokeDasharray="2 7" strokeLinecap="round" strokeWidth="2">
        {Array.from({ length: rows }).map((_, r) => {
          const y = 40 + r * 15;
          const a = 18 + r * 3;
          return (
            <path
              key={r}
              d={`M0 ${y} C 200 ${y - a}, 350 ${y + a}, 600 ${y - a / 2} S 1000 ${y + a}, 1200 ${y - a / 3}`}
            />
          );
        })}
      </g>
    </svg>
  );
}
