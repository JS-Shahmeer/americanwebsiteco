"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { nav, site, type MenuGroup } from "@/content/site";
import { openProposal } from "@/lib/proposal";
import { Logo } from "./Logo";

/** `menu` holds the Services mega menu columns (built on the server from the service pages). */
export function Header({ menu }: { menu: MenuGroup[] }) {
  // Mega menu columns: groups that share a `column` number are stacked in one column.
  const columns = menu.reduce<MenuGroup[][]>((cols, g, i) => {
    const prev = menu[i - 1];
    if (prev && g.column !== undefined && g.column === prev.column) cols[cols.length - 1].push(g);
    else cols.push([g]);
    return cols;
  }, []);
  const [open, setOpen] = useState(false);
  // Desktop dropdown opened by hover. Closing waits a moment so the pointer can travel
  // from the nav item to the panel (even diagonally) without the panel disappearing.
  const [hovered, setHovered] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const enter = (href: string) => {
    cancelClose();
    setHovered(href);
  };
  const leave = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setHovered(null), 300);
  };
  // After choosing a page the dropdown closes and stays closed until the pointer re-enters.
  const choose = (e: MouseEvent<HTMLAnchorElement>) => {
    cancelClose();
    setHovered(null);
    e.currentTarget.blur();
  };
  useEffect(() => cancelClose, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 rounded-2xl border border-hairline bg-ink/75 px-4 backdrop-blur-xl sm:px-5">
        <Logo priority />

        <nav aria-label="Main" className="hidden self-stretch xl:block">
          <ul className="flex h-full items-stretch">
            {nav.map((item) => (
              <li
                key={item.href}
                data-open={hovered === item.href ? "" : undefined}
                onMouseEnter={() => (item.mega || item.children) && enter(item.href)}
                onMouseLeave={() => (item.mega || item.children) && leave()}
                className={`group flex items-center ${item.mega ? "" : "relative"}`}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-1 rounded-full px-2.5 py-2 text-sm font-medium whitespace-nowrap text-paper/80 transition hover:text-paper"
                >
                  {item.label}
                  {(item.children || item.mega) && (
                    <svg viewBox="0 0 20 20" className="size-3.5 opacity-60" aria-hidden="true">
                      <path d="m5 7 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  )}
                </Link>
                {item.mega && (
                  <div className="invisible absolute inset-x-0 top-full translate-y-1 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-data-open:visible group-data-open:translate-y-0 group-data-open:opacity-100">
                    <div className="rounded-3xl border border-hairline bg-card p-6 shadow-2xl shadow-black/60">
                      <div className="grid grid-cols-[1fr_1fr_1.1fr_1fr_1.1fr] gap-6">
                        {columns.map((col) => (
                          <div key={col[0].title} className="space-y-6">
                            {col.map((g) => (
                              <div key={g.title}>
                                <Link
                                  href={g.href}
                                  onClick={choose}
                                  className="block border-b border-hairline pb-3 font-display text-sm font-bold tracking-wide text-paper uppercase transition hover:text-brand"
                                >
                                  {g.title}
                                </Link>
                                <ul className={`mt-3 grid gap-x-4 ${g.items.length > 7 ? "grid-cols-2" : ""}`}>
                                  {g.items.map((c) => (
                                    <li key={c.href}>
                                      <Link
                                        href={c.href}
                                        onClick={choose}
                                        className="block rounded-lg py-1.5 text-sm text-paper/75 transition hover:text-brand"
                                      >
                                        {c.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                                {g.items.length === 1 && g.blurb && <p className="mt-1 text-sm leading-relaxed text-dim">{g.blurb}</p>}
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white/[0.04] px-5 py-4 text-sm">
                        <p className="text-dim">
                          <span className="font-semibold text-paper">Website + SEO + Social Media</span> in one plan, from one team.
                        </p>
                        <div className="flex gap-5 font-semibold">
                          <Link href="/services#bundle" onClick={choose} className="text-brand hover:underline">
                            See the bundle
                          </Link>
                          <Link href="/website-calculator" onClick={choose} className="hover:text-brand">
                            Website Calculator
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {item.children && (
                  <div className="invisible absolute top-full left-0 translate-y-1 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-data-open:visible group-data-open:translate-y-0 group-data-open:opacity-100">
                    <ul className="w-64 rounded-2xl border border-hairline bg-card p-2 shadow-2xl shadow-black/60">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            onClick={choose}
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
          {site.phone && site.phoneHref && (
            <a href={site.phoneHref} className="hidden items-center gap-2 rounded-full border border-hairline bg-white/[0.03] px-4 py-2 text-xs whitespace-nowrap text-paper/70 lg:flex xl:hidden 2xl:flex">
              <PhoneIcon /> Call Us Now: <span className="font-semibold text-paper">{site.phone}</span>
            </a>
          )}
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
                {item.mega ? (
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-3 text-lg font-medium">
                      {item.label}
                      <svg viewBox="0 0 20 20" className="size-5 transition group-open:rotate-180" aria-hidden="true">
                        <path d="m5 7 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </summary>
                    <div className="mb-2 ml-3 space-y-4 border-l border-hairline pl-3">
                      {menu.map((g) => (
                        <div key={g.title}>
                          <Link href={g.href} onClick={() => setOpen(false)} className="block py-1 text-xs font-bold tracking-wider text-dim uppercase">
                            {g.title}
                          </Link>
                          <ul className="grid grid-cols-2 gap-x-3">
                            {g.items.map((c) => (
                              <li key={c.href}>
                                <Link href={c.href} onClick={() => setOpen(false)} className="block py-1.5 text-paper/75 hover:text-brand">
                                  {c.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <Link href="/services" onClick={() => setOpen(false)} className="block py-1 font-semibold text-brand">
                        All services
                      </Link>
                    </div>
                  </details>
                ) : item.children ? (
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
            {site.phone && site.phoneHref && (
              <a href={site.phoneHref} className="btn-ghost">Call {site.phone}</a>
            )}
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
