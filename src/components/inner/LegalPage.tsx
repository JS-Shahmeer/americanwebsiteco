import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import type { LegalPage } from "@/content/legal";
import { JsonLd } from "@/components/JsonLd";
import { organizationId } from "@/lib/schema";
import { Breadcrumbs } from "./Breadcrumbs";

export function legalMetadata(page: LegalPage): Metadata {
  const path = `/${page.slug}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: path },
    openGraph: { title: `${page.metaTitle} | ${site.name}`, description: page.metaDescription, url: path },
  };
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", year: "numeric", month: "long", day: "numeric" });

/** Shared layout for Privacy Policy, Terms & Conditions and Refund Policy. */
export function LegalPageView({ page }: { page: LegalPage }) {
  const path = `/${page.slug}`;
  return (
    <>
      <section aria-labelledby="legal-title" className="theme-light relative isolate overflow-hidden pt-32 pb-14 sm:pt-40 md:pb-20">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-70" />
        <div className="container-x">
          <Breadcrumbs items={[{ name: page.name, href: path }]} />
          <h1 id="legal-title" className="mt-8 text-5xl leading-[1.02] font-bold sm:text-6xl lg:text-[5.5rem]">
            {page.h1.before} <span className="accent">{page.h1.accent}</span>
          </h1>
          <p className="mt-6 text-sm font-semibold tracking-wide text-dim uppercase">
            Last updated <time dateTime={page.updated}>{formatDate(page.updated)}</time>
          </p>
          <p className="mt-8 max-w-3xl text-xl leading-relaxed text-dim">{page.intro}</p>
        </div>
      </section>

      <section aria-label={page.name} className="theme-light pb-24 md:pb-32">
        <div className="container-x grid gap-12 border-t border-hairline pt-14 lg:grid-cols-[16rem_1fr] lg:gap-20">
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-bold tracking-wide uppercase">On this page</p>
            <ol className="mt-4 grid gap-1 text-sm sm:grid-cols-2 lg:grid-cols-1">
              {page.sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex gap-3 rounded-lg py-1.5 text-dim transition hover:text-paper">
                    <span className="font-mono text-xs leading-5 text-paper/40">{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="max-w-3xl space-y-12">
            {page.sections.map((s) => (
              <article key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-28">
                <h2 id={`${s.id}-title`} className="font-display text-2xl font-bold sm:text-3xl">{s.title}</h2>
                {s.body.map((p) => (
                  <p key={p} className="mt-4 text-lg leading-relaxed text-dim">{p}</p>
                ))}
                {s.list && (
                  <ul className="mt-4 space-y-3">
                    {s.list.map((li) => (
                      <li key={li} className="flex gap-3 text-lg leading-relaxed text-dim">
                        <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-[var(--brand-ink)]" />
                        {li}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
            <p className="rounded-2xl border border-hairline p-6 text-dim">
              Have a question about this page?{" "}
              <Link href="/contact" className="font-semibold text-paper underline underline-offset-4 hover:no-underline">
                Contact us
              </Link>{" "}
              or email <a href={`mailto:${site.email}`} className="font-semibold text-paper underline underline-offset-4 hover:no-underline">{site.email}</a>.
            </p>
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${site.url}${path}#page`,
          url: `${site.url}${path}`,
          name: page.name,
          description: page.metaDescription,
          dateModified: page.updated,
          publisher: { "@id": organizationId },
        }}
      />
    </>
  );
}
