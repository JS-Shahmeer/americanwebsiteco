import Link from "next/link";
import { site } from "@/content/site";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label={`${site.name} home`} className="flex items-center gap-2.5">
      <svg viewBox="0 0 64 64" className="size-9 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill={light ? "#ffffff" : "#0a1630"} />
        <path d="M14 46 26 18h4l12 28h-6l-3-7H23l-3 7z M25 34h6l-3-8z" fill={light ? "#0a1630" : "#ffffff"} />
        <path d="M40 18h10v5H40zM40 27h10v5H40z" fill="#d62839" />
      </svg>
      <span className={`font-display text-lg leading-none font-bold ${light ? "text-white" : "text-ink"}`}>
        American<span className="text-brand">Website</span>Co
      </span>
    </Link>
  );
}
