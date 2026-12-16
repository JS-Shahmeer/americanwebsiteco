"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { services } from "@/content/site";
import { Photo } from "@/components/Photo";
import { Arrow } from "./ui";

const SPEED = 0.045; // px per ms (~45px/s)

function Card({ s, i, copy }: { s: (typeof services)[number]; i: number; copy: boolean }) {
  return (
    <Link
      href={`/services/${s.slug}`}
      tabIndex={copy ? -1 : undefined}
      draggable={false}
      className="group block h-full overflow-hidden rounded-[1.75rem] border border-hairline bg-card/90 backdrop-blur transition duration-500 hover:-translate-y-1.5 hover:border-brand/40"
    >
      <div className="relative aspect-[4/3]">
        <Photo id={s.photo} alt={copy ? "" : `${s.title} services`} sizes="360px" className="transition duration-700 group-hover:scale-105" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        <span className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-black/60 py-1.5 pr-3 pl-1.5 text-xs backdrop-blur">
          <span className="grid size-5 place-items-center rounded-full bg-brand text-on-brand">+</span>
          {s.tag}
        </span>
      </div>
      <div className="p-6">
        <p className="font-mono text-xs text-brand">{String(i + 1).padStart(2, "0")}</p>
        <h3 className="mt-2 text-2xl font-bold">{s.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-dim">{s.body}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
          Learn more <Arrow />
        </span>
      </div>
    </Link>
  );
}

/** Infinite services marquee with navigation dots, pause control, hover/focus pause and drag to scroll. */
export function ServicesMarquee() {
  const track = useRef<HTMLUListElement>(null);
  const offset = useRef(0);
  const target = useRef<number | null>(null);
  const hold = useRef({ hover: false, focus: false, drag: false });
  const drag = useRef({ x: 0, start: 0, moved: false });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);
  const n = services.length;

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    let visible = true;
    let current = -1;

    const metrics = () => {
      const a = el.children[0] as HTMLElement;
      const b = el.children[1] as HTMLElement;
      const item = b.offsetLeft - a.offsetLeft;
      return { item, set: item * n };
    };

    const frame = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const { item, set } = metrics();
      const h = hold.current;
      if (target.current !== null) {
        const diff = target.current - offset.current;
        offset.current += diff * Math.min(1, dt / 90);
        if (Math.abs(diff) < 0.5) {
          offset.current = target.current;
          target.current = null;
        }
      } else if (!reduce && !pausedRef.current && !h.hover && !h.focus && !h.drag) {
        offset.current += SPEED * dt;
      }
      if (set > 0) {
        while (offset.current >= set) {
          offset.current -= set;
          if (target.current !== null) target.current -= set;
        }
        while (offset.current < 0) {
          offset.current += set;
          if (target.current !== null) target.current += set;
        }
      }
      el.style.transform = `translate3d(${-offset.current}px,0,0)`;
      const idx = item > 0 ? Math.round(offset.current / item) % n : 0;
      if (idx !== current) {
        current = idx;
        setActive(idx);
      }
      if (visible) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver((entries) => {
      // Several entries can arrive in one batch (e.g. after a fast scroll); the last one is current.
      const e = entries[entries.length - 1];
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(el);
    raf = requestAnimationFrame(frame);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [n]);

  function goTo(i: number) {
    const el = track.current;
    if (!el) return;
    const item = (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
    const set = item * n;
    let d = i * item;
    while (d < offset.current - set / 2) d += set;
    while (d > offset.current + set / 2) d -= set;
    target.current = d;
  }

  return (
    <div
      className="relative mt-16"
      onMouseEnter={() => (hold.current.hover = true)}
      onMouseLeave={() => (hold.current.hover = false)}
      onFocusCapture={() => (hold.current.focus = true)}
      onBlurCapture={() => (hold.current.focus = false)}
    >
      <div
        className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] touch-pan-y select-none"
        onPointerDown={(e) => {
          if (e.pointerType === "mouse" && e.button !== 0) return;
          drag.current = { x: e.clientX, start: offset.current, moved: false };
          hold.current.drag = true;
          target.current = null;
        }}
        onPointerMove={(e) => {
          if (!hold.current.drag) return;
          const dx = e.clientX - drag.current.x;
          if (Math.abs(dx) > 5) drag.current.moved = true;
          offset.current = drag.current.start - dx;
        }}
        onPointerUp={() => (hold.current.drag = false)}
        onPointerCancel={() => (hold.current.drag = false)}
        onPointerLeave={() => (hold.current.drag = false)}
        onClickCapture={(e) => {
          if (drag.current.moved) {
            e.preventDefault();
            drag.current.moved = false;
          }
        }}
      >
        <ul ref={track} aria-label="Our services" className="flex w-max py-3 will-change-transform">
          {[0, 1].map((copy) =>
            services.map((s, i) => (
              <li
                key={`${copy}-${s.slug}`}
                aria-hidden={copy ? true : undefined}
                inert={copy ? true : undefined}
                className="mr-5 w-[78vw] max-w-sm shrink-0 sm:w-[360px]"
              >
                <Card s={s} i={i} copy={!!copy} />
              </li>
            )),
          )}
        </ul>
      </div>

      <div className="container-x mt-8 flex items-center justify-center gap-4">
        <div className="flex items-center gap-2" role="group" aria-label="Choose a service">
          {services.map((s, i) => (
            <button
              key={s.slug}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${s.title}`}
              aria-current={active === i ? "true" : undefined}
              className="grid h-6 place-items-center px-0.5"
            >
              <span className={`block h-2 rounded-full transition-all duration-300 ${active === i ? "w-7 bg-brand" : "w-2 bg-white/30 hover:bg-white/60"}`} />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play services slider" : "Pause services slider"}
          className="grid size-8 place-items-center rounded-full border border-hairline text-paper/80 transition hover:border-brand hover:text-brand"
        >
          {paused ? (
            <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true"><path d="M3 1.5v9l7.5-4.5z" fill="currentColor" /></svg>
          ) : (
            <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true"><path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" fill="currentColor" /></svg>
          )}
        </button>
      </div>
    </div>
  );
}
