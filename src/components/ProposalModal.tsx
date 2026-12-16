"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { ContactForm } from "@/components/home/ContactForm";
import { PROPOSAL_EVENT } from "@/lib/proposal";

/** Service pages preselect their own service in the form. */
const serviceBySlug: Record<string, string> = {
  "web-design": "Website Design",
  "web-development": "Web Development",
  seo: "SEO, GEO & AEO",
  "graphic-design": "Branding",
  marketing: "Digital Marketing",
  "ai-solutions": "AI Solutions",
};

const promises = ["Reply within one business day", "Fixed quote, no obligation", "Senior team from start to launch"];

/** "Request a free proposal" popup, opened by any Request Proposal button (see lib/proposal). */
export function ProposalModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const service = serviceBySlug[pathname.split("/")[2] ?? ""] ?? "Website Design";

  useEffect(() => {
    const show = () => {
      setOpen(true);
      ref.current?.showModal();
    };
    window.addEventListener(PROPOSAL_EVENT, show);
    return () => window.removeEventListener(PROPOSAL_EVENT, show);
  }, []);

  // Lock page scroll while open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Close if the visitor navigates away while it is open.
  useEffect(() => {
    ref.current?.close();
  }, [pathname]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="proposal-title"
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className="m-auto max-h-[calc(100dvh-1.5rem)] w-[min(100%-1.5rem,66rem)] overflow-hidden rounded-[2rem] border border-white/10 bg-ink p-0 text-paper shadow-[0_40px_120px_-20px_rgb(0_0_0/0.9)] backdrop:bg-black/75 backdrop:backdrop-blur-sm motion-safe:backdrop:animate-[fade-in_0.3s_ease-out] open:motion-safe:animate-[modal-in_0.4s_cubic-bezier(0.2,0.8,0.2,1)]"
    >
      {open && (
        <div className="grid max-h-[calc(100dvh-1.5rem)] overflow-y-auto md:grid-cols-[0.85fr_1.15fr] md:overflow-hidden">
          {/* Brand panel */}
          <div className="relative isolate overflow-hidden bg-brand p-7 text-on-brand sm:p-10">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="animate-spin-slow absolute -right-20 -bottom-20 -z-10 size-72 opacity-15">
              <path fill="currentColor" d="M10.5 0h3v8.4l6-6 2.1 2.1-6 6H24v3h-8.4l6 6-2.1 2.1-6-6V24h-3v-8.4l-6 6-2.1-2.1 6-6H0v-3h8.4l-6-6 2.1-2.1 6 6z" />
            </svg>
            <p className="inline-flex rounded-full border border-current/25 px-3 py-1 text-xs font-semibold">Free proposal</p>
            <p id="proposal-title" className="mt-5 font-display text-5xl leading-[0.95] font-bold sm:text-6xl">
              Let&apos;s <span className="font-serif font-normal italic">talk.</span>
            </p>
            <p className="mt-4 max-w-sm leading-relaxed opacity-80">
              Tell us about your business and goals. We&apos;ll come back with next steps, a timeline and a clear price.
            </p>
            <ul className="mt-7 hidden gap-3 sm:grid">
              {promises.map((p) => (
                <li key={p} className="flex items-center gap-3 font-semibold">
                  <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-on-brand text-brand">
                    <svg viewBox="0 0 20 20" className="size-3.5">
                      <path d="m5 10 3.5 3.5L15 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <dl className="mt-8 hidden gap-4 border-t border-current/20 pt-6 text-sm md:grid">
              <div>
                <dt className="opacity-60">Call us</dt>
                <dd><a href={site.phoneHref} className="text-lg font-bold hover:underline">{site.phone}</a></dd>
              </div>
              <div>
                <dt className="opacity-60">Email</dt>
                <dd><a href={`mailto:${site.email}`} className="text-lg font-bold break-words hover:underline">{site.email}</a></dd>
              </div>
            </dl>
          </div>

          {/* Form */}
          <div className="p-6 sm:p-10 md:max-h-[calc(100dvh-1.5rem)] md:overflow-y-auto">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Request a free proposal</h2>
            <p className="mt-2 mb-7 text-sm text-dim">It takes about a minute. Fields marked optional can be left empty.</p>
            <ContactForm bare service={service} />
          </div>

          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close"
            className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-black/80 text-white ring-1 ring-white/15 transition hover:rotate-90 hover:bg-black"
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}
    </dialog>
  );
}
