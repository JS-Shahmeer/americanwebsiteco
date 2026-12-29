import { notFound } from "next/navigation";
import { clip, ogImage, ogSize, ogContentType } from "@/lib/og";
import { groupOf, servicePages } from "@/content/services";
import { categories, categoryBySlug } from "@/content/service-categories";

export const alt = "American Website Co service";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return [...categories.map((c) => ({ slug: c.slug })), ...servicePages.map((s) => ({ slug: s.slug }))];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = categoryBySlug(slug);
  if (c) return ogImage({ eyebrow: "Services", title: c.h1.before, accent: c.h1.accent, footer: clip(c.lead) });
  const svc = servicePages.find((s) => s.slug === slug);
  if (!svc) notFound();
  return ogImage({ eyebrow: groupOf(slug)?.title ?? "Services", title: svc.h1.before, accent: svc.h1.accent, footer: clip(svc.lead) });
}
