"use client";

import { openProposal } from "@/lib/proposal";

/**
 * One-field "free check" form (website or social handle). Opens the proposal popup
 * with the address already written into the message, so the request reaches the inbox.
 */
export function VisibilityCheck({ label, placeholder, button, tone = "dark" }: { label: string; placeholder: string; button: string; tone?: "dark" | "light" }) {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = String(new FormData(e.currentTarget).get("site") ?? "").trim();
    openProposal();
    // Let the popup mount its form before filling the message.
    setTimeout(() => window.dispatchEvent(new CustomEvent("awc:estimate", { detail: `${label} for: ${value || "(not given)"}` })), 80);
  }
  return (
    <form onSubmit={onSubmit} aria-label={label} className="flex flex-col gap-2 sm:flex-row">
      <label className="sr-only" htmlFor={`check-${tone}`}>
        Your website or profile
      </label>
      <input
        id={`check-${tone}`}
        name="site"
        placeholder={placeholder}
        autoComplete="url"
        className={`min-w-0 flex-1 rounded-full border px-5 py-3.5 focus:border-brand focus:outline-none ${
          tone === "dark" ? "border-white/15 bg-white/[0.04] text-white placeholder:text-white/40" : "border-[#cfcfc6] bg-white text-[#0b0b0b] placeholder:text-[#777]"
        }`}
      />
      <button type="submit" className="btn-primary">
        {button} →
      </button>
    </form>
  );
}
