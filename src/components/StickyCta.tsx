"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { openProposal } from "@/lib/proposal";

/** Pages where the floating button is never shown. */
const HIDDEN_ON = ["/contact", "/privacy-policy", "/terms", "/refund-policy"];

/**
 * Floating "Request Proposal" pill on every page except Contact and the legal pages.
 * Opens the proposal popup. Steps aside while the homepage hero, the calculator,
 * an on-page enquiry form, the lime bundle band or the footer is on screen, so it never covers them.
 */
export function StickyCta() {
  const pathname = usePathname();
  const excluded = HIDDEN_ON.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  const [covered, setCovered] = useState(true);

  // Re-run on every page change: the layout (and this component) persists between pages.
  useEffect(() => {
    if (excluded) return;
    const targets = [
      document.getElementById("hero"),
      document.getElementById("calculator"),
      document.getElementById("contact"),
      document.getElementById("bundle"),
      document.querySelector("footer"),
    ].filter(Boolean) as Element[];
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setCovered(visible.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [pathname, excluded]);

  if (excluded) return null;
  const hidden = covered;

  return (
    <div
      data-sticky-cta
      className={`pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center transition duration-300 ${
        hidden ? "translate-y-24 opacity-0" : ""
      }`}
    >
      <button
        type="button"
        onClick={openProposal}
        tabIndex={hidden ? -1 : 0}
        aria-hidden={hidden}
        aria-haspopup="dialog"
        className={`btn-primary px-7! text-xs! tracking-[0.15em] uppercase ${hidden ? "" : "pointer-events-auto"}`}
      >
        Request Proposal
      </button>
    </div>
  );
}
