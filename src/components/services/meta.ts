import type { Metadata } from "next";
import { site } from "@/content/site";
import type { ServicePage } from "@/content/services";

/** Shared metadata for a service page: title, description, canonical and Open Graph. */
export function serviceMetadata(svc: ServicePage): Metadata {
  const url = `/services/${svc.slug}`;
  return {
    title: svc.metaTitle,
    description: svc.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: `${svc.metaTitle} | ${site.name}`, description: svc.metaDescription, url },
  };
}
