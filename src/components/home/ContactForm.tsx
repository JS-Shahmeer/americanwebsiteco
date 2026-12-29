"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site } from "@/content/site";

/**
 * Project enquiry form. Validates in the browser, then posts to /api/enquiry,
 * which emails the enquiry to the agency inbox over SMTP (see src/lib/mailer.ts).
 */
/** `bare` drops the card styling and title, for use inside the proposal popup. */
export const serviceOptions = ["Website + SEO + Social bundle", "CMS website", "Custom website", "SEO, GEO & AEO", "Social media marketing", "AI solutions", "CRM / ERP integration", "Other"];

export function ContactForm({ bare = false, service = serviceOptions[0], title = "Request a free proposal" }: { bare?: boolean; service?: string; title?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const message = useRef<HTMLTextAreaElement>(null);

  // Prefill the message with the website calculator estimate when the visitor clicks "Discuss your project".
  useEffect(() => {
    const onEstimate = (e: Event) => {
      const el = message.current;
      const text = (e as CustomEvent<string>).detail;
      if (el && (!el.value.trim() || el.value.startsWith("Website calculator estimate:"))) el.value = text;
    };
    window.addEventListener("awc:estimate", onEstimate);
    return () => window.removeEventListener("awc:estimate", onEstimate);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity() || state === "sending") return;
    const payload = { ...Object.fromEntries(new FormData(form)), page: window.location.pathname };
    setState("sending");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  const input =
    "w-full rounded-xl border border-hairline bg-white/[0.04] px-4 py-3 text-paper placeholder:text-paper/35 focus:border-brand focus:outline-none";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label="Project enquiry"
      className={bare ? "relative text-paper" : "relative rounded-[1.75rem] bg-ink p-6 text-paper shadow-2xl shadow-black/40 ring-1 ring-white/10 sm:p-8"}
    >
      {!bare && <p className="font-display text-2xl font-bold">{title}</p>}
      <div className={`grid gap-4 sm:grid-cols-2 ${bare ? "" : "mt-6"}`}>
        <label className="grid gap-1.5 text-sm text-dim">
          Full name
          <input name="name" required autoComplete="name" className={input} placeholder="Jane Smith" />
        </label>
        <label className="grid gap-1.5 text-sm text-dim">
          Email
          <input name="email" type="email" required autoComplete="email" className={input} placeholder="jane@company.com" />
        </label>
        <label className="grid gap-1.5 text-sm text-dim">
          Phone (optional)
          <input name="phone" type="tel" autoComplete="tel" className={input} placeholder="(555) 123-4567" />
        </label>
        <label className="grid gap-1.5 text-sm text-dim">
          Service
          <select name="service" className={input} defaultValue={service}>
            {serviceOptions.map((s) => (
              <option key={s} className="bg-ink">{s}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm text-dim sm:col-span-2">
          Project details
          <textarea ref={message} name="message" required rows={4} className={input} placeholder="Tell us about your business and what you need." />
        </label>
      </div>
      <label className="mt-5 flex items-start gap-3 text-xs leading-relaxed text-dim">
        <input type="checkbox" name="smsConsent" value="yes" className="mt-0.5 size-4 shrink-0 accent-[var(--color-brand)]" />
        <span>
          I agree to receive communications by text message regarding project updates, service information and appointment scheduling from {site.legalName}. You
          may opt out by replying STOP or ask for more information by replying HELP. Message frequency varies. Message and data rates may apply. You may review our{" "}
          <Link href="/privacy-policy#text-messages" className="font-semibold text-[var(--color-brand)] underline-offset-2 hover:underline">
            Privacy Policy
          </Link>{" "}
          to learn how your data is used.
        </span>
      </label>
      {/* Honeypot for bots: hidden from people and assistive tech. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" />
      <button type="submit" disabled={state === "sending"} className="btn-primary mt-6 w-full disabled:opacity-60">
        {state === "sending" ? "Sending..." : "Send my enquiry"}
      </button>
      <p role="status" className="mt-3 text-sm text-dim">
        {state === "sent" && "Thanks! Your enquiry has been sent. We reply within one business day."}
        {state === "error" && (
          <>
            Sorry, your enquiry could not be sent. Please email us at{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-paper underline">{site.email}</a>.
          </>
        )}
      </p>
    </form>
  );
}
