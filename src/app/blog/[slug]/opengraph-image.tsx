import { notFound } from "next/navigation";
import { ogImage, ogSize, ogContentType } from "@/lib/og";
import { articles } from "@/content/blog";

export const alt = "American Website Co article";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();
  return ogImage({ eyebrow: "Blog", title: article.title });
}
