import { notFound } from "next/navigation";
import { clip, ogImage, ogSize, ogContentType } from "@/lib/og";
import { serviceGroups, servicePages } from "@/content/services";

export const alt = "American Website Co service";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const svc = servicePages.find((s) => s.slug === slug);
  if (!svc) notFound();
  const group = serviceGroups.find((g) => g.pages.some((p) => p.slug === slug));
  return ogImage({ eyebrow: group?.title ?? "Services", title: svc.h1.before, accent: svc.h1.accent, footer: clip(svc.lead) });
}
