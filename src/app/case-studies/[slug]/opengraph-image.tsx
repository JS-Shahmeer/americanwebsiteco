import { notFound } from "next/navigation";
import { ogImage, ogSize, ogContentType } from "@/lib/og";
import { caseStudies, caseStudyBySlug } from "@/content/case-studies";

export const alt = "American Website Co case study";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = caseStudyBySlug((await params).slug);
  if (!c) notFound();
  return ogImage({ eyebrow: `Case study · ${c.name}`, title: c.title });
}
