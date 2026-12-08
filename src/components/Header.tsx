"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "bg-ink/95 shadow-lg shadow-black/10 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-18 items-center justify-between gap-6">
        <Logo light />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className="flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                  {item.children && (
                    <svg viewBox="0 0 20 20" className="size-4 opacity-70" aria-hidden="true">
                      <path d="m5 7 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  )}
                </Link>
                {item.children && (
                  <div className="invisible absolute top-full left-0 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="w-64 rounded-2xl bg-white p-2 shadow-2xl ring-1 ring-black/5">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            className="block rounded-xl px-4 py-2.5 text-sm text-ink transition hover:bg-cream hover:text-brand"
                          >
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

        <div className="flex items-center gap-3">
          <a href={site.phoneHref} className="hidden text-sm font-semibold text-white xl:block">
            {site.phone}
          </a>
          <Link href="#contact" className="btn-primary hidden px-5! py-2.5! text-sm! sm:inline-flex">
            Get a proposal
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full text-white hover:bg-white/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/10 bg-ink lg:hidden"
      >
        <nav aria-label="Mobile" className="container-x py-6">
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                {item.children ? (
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-3 text-lg font-medium text-white">
                      {item.label}
                      <svg viewBox="0 0 20 20" className="size-5 transition group-open:rotate-180" aria-hidden="true">
                        <path d="m5 7 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </summary>
                    <ul className="mb-2 ml-3 border-l border-white/15 pl-3">
                      <li>
                        <Link href={item.href} onClick={() => setOpen(false)} className="block py-2 text-white/70 hover:text-white">
                          All {item.label.toLowerCase()}
                        </Link>
                      </li>
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} onClick={() => setOpen(false)} className="block py-2 text-white/70 hover:text-white">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3 py-3 text-lg font-medium text-white"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <Link href="#contact" onClick={() => setOpen(false)} className="btn-primary">
              Get a proposal
            </Link>
            <a href={site.phoneHref} className="btn-ghost text-white">
              Call {site.phone}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
