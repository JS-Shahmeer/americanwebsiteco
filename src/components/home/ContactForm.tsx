"use client";

import { useState } from "react";
import { site } from "@/content/site";

/**
 * Front-end only for Module 1. It validates input, then opens the visitor's
 * email client with the details filled in. The Contact module will replace
 * this with a server action + email/CRM delivery.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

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
    "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-brand focus:outline-none";

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Project enquiry" className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm">
          Full name
          <input name="name" required autoComplete="name" className={input} placeholder="Jane Smith" />
        </label>
        <label className="grid gap-1.5 text-sm">
          Email
          <input name="email" type="email" required autoComplete="email" className={input} placeholder="jane@company.com" />
        </label>
        <label className="grid gap-1.5 text-sm">
          Phone (optional)
          <input name="phone" type="tel" autoComplete="tel" className={input} placeholder="(555) 123-4567" />
        </label>
        <label className="grid gap-1.5 text-sm">
          Service
          <select name="service" className={input} defaultValue="Website Design">
            {["Website Design", "Web Development", "SEO, GEO & AEO", "Branding", "Digital Marketing", "AI Solutions", "Other"].map((s) => (
              <option key={s} className="text-ink">{s}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm sm:col-span-2">
          Project details
          <textarea name="message" required rows={5} className={input} placeholder="Tell us about your business and what you need." />
        </label>
      </div>
      <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
        Send my enquiry
      </button>
      <p role="status" className="mt-4 text-sm text-white/70">
        {sent ? "Thanks! Your email app should open with your message ready to send." : ""}
      </p>
    </form>
  );
}
