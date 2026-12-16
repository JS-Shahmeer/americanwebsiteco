"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { toContact } from "@/lib/contact";

/** Floating "Request Proposal" pill. Hides while the hero, the calculator, the contact section or the footer is on screen. */
export function StickyCta() {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const targets = [document.getElementById("hero"), document.getElementById("calculator"), document.getElementById("contact"), document.querySelector("footer")].filter(Boolean) as Element[];
    if (!targets.length) return;
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setHidden(visible.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center transition duration-300 ${
        hidden ? "translate-y-24 opacity-0" : ""
      }`}
    >
      <Link
        href="/#contact"
        onClick={toContact}
        tabIndex={hidden ? -1 : 0}
        aria-hidden={hidden}
        className={`btn-primary px-7! text-xs! tracking-[0.15em] uppercase ${hidden ? "" : "pointer-events-auto"}`}
      >
        Request Proposal
      </Link>
    </div>
  );
}
