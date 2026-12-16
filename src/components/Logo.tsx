import Link from "next/link";
import { site } from "@/content/site";

export function Logo() {
  return (
    <Link href="/" aria-label={`${site.name} home`} className="group flex items-center gap-2.5">
      <svg viewBox="0 0 48 32" className="h-7 w-auto shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="lg" x1="0" x2="1">
            <stop offset="0" style={{ stopColor: "var(--color-brand-2)" }} />
            <stop offset="1" style={{ stopColor: "var(--color-brand-3)" }} />
          </linearGradient>
        </defs>
        <path d="M2 30 16 2l14 28h-6L16 14 8 30z" fill="url(#lg)" />
        <path d="M24 2h22l-3 6H27zM29 12h14l-3 6h-8z" fill="url(#lg)" opacity=".9" />
        <path d="m38 20 2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4" fill="#f7f3f1" transform="translate(-4 -4) scale(.9)" />
      </svg>
      <span className="font-display leading-none font-bold">
        <span className="block text-[15px] tracking-[0.12em] text-paper">AMERICAN</span>
        <span className="block text-[9px] tracking-[0.42em] text-dim">WEBSITE CO</span>
      </span>
    </Link>
  );
}
