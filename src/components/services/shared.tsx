import { site } from "@/content/site";
import type { ServicePage } from "@/content/services";
import { JsonLd } from "@/components/JsonLd";
import { organizationId } from "@/lib/schema";

/** Plus icon that turns into a cross when its <details> opens. */
export function PlusToggle({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`grid size-9 shrink-0 place-items-center rounded-full transition duration-300 group-open:rotate-45 ${className}`}>
      <svg viewBox="0 0 20 20" className="size-4">
        <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </span>
  );
}

/** Accordion list of a service's FAQs. Visual style is chosen by each page design. */
export function FaqList({
  faqs,
  variant,
}: {
  faqs: ServicePage["faqs"];
  variant: "lines" | "cards" | "panel";
}) {
  return (
    <div className={variant === "cards" ? "space-y-3" : variant === "panel" ? "divide-y divide-hairline" : "border-t border-hairline"}>
      {faqs.map((f, i) => (
        <details
          key={f.q}
          open={i === 0}
          className={
            variant === "cards"
              ? "group card px-6"
              : variant === "panel"
                ? "group px-1"
                : "group border-b border-hairline"
          }
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
            <h3 className={variant === "lines" ? "font-display text-xl font-bold sm:text-2xl" : "text-lg font-semibold"}>{f.q}</h3>
            <PlusToggle className={variant === "lines" ? "border border-hairline text-paper group-open:bg-brand group-open:text-on-brand" : "bg-brand/15 text-brand"} />
          </summary>
          <p className="max-w-3xl pb-7 leading-relaxed text-dim">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Service + FAQPage structured data for a service page. Breadcrumbs add their own BreadcrumbList. */
export function ServiceSchema({ svc, items }: { svc: ServicePage; items: string[] }) {
  const url = `${site.url}/services/${svc.slug}`;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            "@id": `${url}#service`,
            name: svc.name,
            serviceType: svc.name,
            description: svc.metaDescription,
            url,
            provider: { "@id": organizationId },
            areaServed: { "@type": "Country", name: "United States" },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `${svc.name} services`,
              itemListElement: items.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
            },
          },
          {
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            mainEntity: svc.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ],
      }}
    />
  );
}

export function ArrowUpRight({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}
