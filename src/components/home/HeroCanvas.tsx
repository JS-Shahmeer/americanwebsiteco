"use client";

import { useEffect, useRef } from "react";

/**
 * Animated particle-wave "terrain": a perspective grid of glowing dots whose
 * height is driven by layered sine waves, drifting toward the viewer.
 * - Pauses when off screen or when the tab is hidden.
 * - Draws a single still frame when the visitor prefers reduced motion.
 * - Pointer movement gently bends the wave.
 * - Shows a still frame first and starts animating once the page is idle,
 *   so the animation never competes with loading (keeps Total Blocking Time low).
 */
export function HeroCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let ready = false;
    let t = 0;
    let mx = 0.5;
    let tmx = 0.5;
    // Dot colour follows the active accent palette (--brand-rgb).
    let brand = [201, 243, 29];
    const readBrand = () => {
      const v = getComputedStyle(document.documentElement).getPropertyValue("--brand-rgb").trim().split(/\s+/).map(Number);
      if (v.length === 3 && v.every((n) => !Number.isNaN(n))) brand = v;
    };
    readBrand();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const mobile = w < 640;
      const f = h * (mobile ? 0.9 : 1.15); // focal length
      const camY = 0.9; // camera height above the surface
      const horizon = h * 0.42;
      const rows = mobile ? 32 : 54;
      const gap = mobile ? 10 : 9; // px between dots along a row
      const zNear = 2.4;
      const zFar = 24;
      mx += (tmx - mx) * 0.05;

      ctx.globalCompositeOperation = "lighter";
      for (let i = rows; i >= 0; i--) {
        // log-spaced rows give an even spread of rows on screen
        const zz = zNear * Math.pow(zFar / zNear, i / rows);
        const near = 1 - i / rows; // 0 far .. 1 near
        const xStep = (gap * zz) / f;
        const xMax = (zz * w) / (2 * f) + xStep;
        for (let x = -Math.floor(xMax / xStep) * xStep; x <= xMax; x += xStep) {
          const y =
            Math.sin(x * 0.5 + t * 1.1 + zz * 0.32) * 0.22 +
            Math.sin(x * 1.2 - t * 0.7 + zz * 0.8) * 0.08 +
            Math.cos(zz * 0.55 - t * 1.3 + (mx - 0.5) * 3) * 0.18;
          const px = w / 2 + (x * f) / zz;
          const py = horizon + ((camY - y) * f) / zz;
          if (py > h + 4 || px < -4 || px > w + 4) continue;
          const crest = Math.max(0, Math.min(1, (y + 0.4) / 0.8));
          const center = Math.max(0, 1 - Math.abs(px - w / 2) / (w * 0.62));
          const alpha = Math.min(1, (0.12 + near * 0.9) * (0.25 + crest * 0.75) * (0.4 + center * 0.7));
          const r = Math.min(2.2, Math.max(0.55, (2.6 / zz) * (mobile ? 1.1 : 1.3)));
          const [br, bg, bb] = brand.map((c) => Math.round(c * 0.85 + crest * (255 - c * 0.85) * 0.4));
          ctx.fillStyle = `rgba(${br}, ${bg}, ${bb}, ${alpha})`;
          if (r < 1.1) {
            ctx.fillRect(px - r, py - r, r * 2, r * 2);
          } else {
            ctx.beginPath();
            ctx.arc(px, py, r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const loop = () => {
      t += 0.01;
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (reduce || !ready) draw();
      else if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    // Start the animation after the page has loaded and the main thread is idle.
    let idle = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const begin = () => {
      const go = () => {
        ready = true;
        start();
      };
      if (typeof window.requestIdleCallback === "function") idle = window.requestIdleCallback(go, { timeout: 4000 });
      else timer = setTimeout(go, 2500);
    };
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver((entries) => {
      // Several entries can arrive in one batch (e.g. after a fast scroll); the last one is current.
      const e = entries[entries.length - 1];
      visible = e.isIntersecting;
      start();
    });
    io.observe(canvas);
    const onVis = () => start();
    document.addEventListener("visibilitychange", onVis);
    const onMove = (e: PointerEvent) => {
      tmx = e.clientX / window.innerWidth;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    const onPalette = () => {
      readBrand();
      if (reduce) draw();
    };
    window.addEventListener("awc:palette", onPalette);

    resize();
    start();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", begin);
      if (idle) window.cancelIdleCallback(idle);
      clearTimeout(timer);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("awc:palette", onPalette);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
