"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { palettes, paletteStorageKey, type PaletteId } from "@/content/palettes";

function readPalette(): PaletteId {
  return (document.documentElement.dataset.palette as PaletteId | undefined) ?? "lime";
}
function subscribe(cb: () => void) {
  window.addEventListener("awc:palette", cb);
  return () => window.removeEventListener("awc:palette", cb);
}

/** Floating colour-palette picker for the testing phase. The choice is saved in this browser only. */
export function PaletteSwitcher() {
  const [open, setOpen] = useState(false);
  const current = useSyncExternalStore(subscribe, readPalette, () => "lime" as PaletteId);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  function choose(id: PaletteId) {
    if (id === "lime") document.documentElement.removeAttribute("data-palette");
    else document.documentElement.setAttribute("data-palette", id);
    try {
      localStorage.setItem(paletteStorageKey, id);
    } catch {}
    window.dispatchEvent(new Event("awc:palette"));
  }

  const active = palettes.find((p) => p.id === current) ?? palettes[0];

  return (
    <div ref={wrap} className="fixed bottom-5 left-5 z-50">
      {open && (
        <div
          id="palette-panel"
          role="dialog"
          aria-label="Colour palettes"
          className="absolute bottom-16 left-0 w-64 rounded-2xl border border-white/15 bg-[#0d0d0d]/95 p-4 text-white shadow-2xl shadow-black/60 backdrop-blur"
        >
          <p className="font-display text-sm font-bold">Colour palette</p>
          <p className="mt-1 text-xs text-white/55">Testing only. Saved in this browser.</p>
          <div role="radiogroup" aria-label="Accent colour" className="mt-4 grid gap-1">
            {palettes.map((p) => (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={p.id === current}
                onClick={() => choose(p.id)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition ${
                  p.id === current ? "bg-white/10 font-semibold" : "hover:bg-white/5"
                }`}
              >
                <span aria-hidden="true" className="size-5 shrink-0 rounded-full ring-2 ring-white/20" style={{ background: p.color }} />
                {p.name}
                {p.id === current && (
                  <svg viewBox="0 0 20 20" className="ml-auto size-4" aria-hidden="true">
                    <path d="m5 10 3.5 3.5L15 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        type="button"
        aria-expanded={open}
        aria-controls="palette-panel"
        aria-label={`Change colour palette (current: ${active.name})`}
        onClick={() => setOpen((o) => !o)}
        className="grid size-12 place-items-center rounded-full border border-white/20 bg-[#0d0d0d]/90 shadow-xl shadow-black/50 backdrop-blur transition hover:scale-105"
      >
        <span aria-hidden="true" className="relative size-6 rounded-full" style={{ background: `conic-gradient(${palettes.map((p) => p.color).join(",")},${palettes[0].color})` }}>
          <span className="absolute inset-1.5 rounded-full ring-2 ring-[#0d0d0d]" style={{ background: active.color }} />
        </span>
      </button>
    </div>
  );
}
