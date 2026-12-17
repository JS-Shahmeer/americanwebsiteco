"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

/**
 * Front-end only for Module 1: validates input, then opens the visitor's
 * email client with the details filled in. The Contact module will replace
 * this with a server action + email/CRM delivery.
 */
/** `bare` drops the card styling and title, for use inside the proposal popup. */
export const serviceOptions = ["Website + SEO + Social bundle", "CMS website", "Custom website", "SEO, GEO & AEO", "Social media marketing", "AI solutions", "CRM / ERP integration", "Other"];

export function ContactForm({ bare = false, service = serviceOptions[0] }: { bare?: boolean; service?: string }) {
  const [sent, setSent] = useState(false);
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

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const d = new FormData(form);
    const body = `Name: ${d.get("name")}\nEmail: ${d.get("email")}\nPhone: ${d.get("phone") || "-"}\nService: ${d.get("service")}\n\n${d.get("message")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("New project enquiry")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const input =
    "w-full rounded-xl border border-hairline bg-white/[0.04] px-4 py-3 text-paper placeholder:text-paper/35 focus:border-brand focus:outline-none";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label="Project enquiry"
      className={bare ? "text-paper" : "rounded-[1.75rem] bg-ink p-6 text-paper shadow-2xl shadow-black/40 sm:p-8"}
    >
      {!bare && <p className="font-display text-2xl font-bold">Request a free proposal</p>}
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
      <button type="submit" className="btn-primary mt-6 w-full">Send my enquiry</button>
      <p role="status" className="mt-3 text-sm text-dim">
        {sent ? "Thanks! Your email app should open with your message ready to send." : ""}
      </p>
    </form>
  );
}
