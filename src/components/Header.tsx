"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { openProposal } from "@/lib/proposal";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  // Dropdown that was just used to navigate: kept closed until the pointer leaves it,
  // so it doesn't stay open (hover/focus) on top of the new page.
  const [closed, setClosed] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 rounded-2xl border border-hairline bg-ink/75 px-4 backdrop-blur-xl sm:px-5">
        <Logo />

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center">
            {nav.map((item) => (
              <li
                key={item.href}
                data-closed={closed === item.href ? "" : undefined}
                onMouseLeave={() => closed === item.href && setClosed(null)}
                className="group relative"
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-1 rounded-full px-2.5 py-2 text-sm font-medium whitespace-nowrap text-paper/80 transition hover:text-paper"
                >
                  {item.label}
                  {item.children && (
                    <svg viewBox="0 0 20 20" className="size-3.5 opacity-60" aria-hidden="true">
                      <path d="m5 7 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  )}
                </Link>
                {item.children && (
                  <div className="invisible absolute top-full left-0 translate-y-1 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-data-closed:invisible! group-data-closed:opacity-0!">
                    <ul className="w-64 rounded-2xl border border-hairline bg-card p-2 shadow-2xl shadow-black/60">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            onClick={(e) => {
                              setClosed(item.href);
                              e.currentTarget.blur();
                            }}
                            className="block rounded-xl px-4 py-2.5 text-sm text-paper/80 transition hover:bg-white/5 hover:text-brand">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={site.phoneHref} className="hidden items-center gap-2 rounded-full border border-hairline bg-white/[0.03] px-4 py-2 text-xs whitespace-nowrap text-paper/70 lg:flex xl:hidden 2xl:flex">
            <PhoneIcon /> Call Us Now: <span className="font-semibold text-paper">{site.phone}</span>
          </a>
          <button type="button" onClick={openProposal} aria-haspopup="dialog" className="btn-primary hidden px-5! py-2.5! sm:inline-flex">
            Request Proposal
          </button>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-hairline text-paper xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-7xl overflow-y-auto rounded-2xl border border-hairline bg-card xl:hidden"
      >
        <nav aria-label="Mobile" className="p-4">
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                {item.children ? (
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-3 text-lg font-medium">
                      {item.label}
                      <svg viewBox="0 0 20 20" className="size-5 transition group-open:rotate-180" aria-hidden="true">
                        <path d="m5 7 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </summary>
                    <ul className="mb-2 ml-3 border-l border-hairline pl-3">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} onClick={() => setOpen(false)} className="block py-2 text-paper/70 hover:text-brand">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link href={item.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-lg font-medium">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => {
                setOpen(false);
                openProposal();
              }}
              className="btn-primary"
            >
              Request Proposal
            </button>
            <a href={site.phoneHref} className="btn-ghost">Call {site.phone}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5 text-brand" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
    </svg>
  );
}
