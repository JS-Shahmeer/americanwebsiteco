import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { servicePages } from "@/content/services";
import { layoutOf } from "@/content/service-layouts";
import { categories, categoryBySlug } from "@/content/service-categories";
import { serviceMetadata } from "@/components/services/meta";
import { LayoutA } from "@/components/services/LayoutA";
import { LayoutB } from "@/components/services/LayoutB";
import { LayoutC } from "@/components/services/LayoutC";
import { CategoryPage } from "@/components/services/CategoryPage";

const find = (slug: string) => servicePages.find((s) => s.slug === slug);

export function generateStaticParams() {
  return [...categories.map((c) => ({ slug: c.slug })), ...servicePages.map((s) => ({ slug: s.slug }))];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = categoryBySlug(slug);
  if (c) {
    const url = `/services/${c.slug}`;
    return { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: url }, openGraph: { title: `${c.metaTitle} | ${site.name}`, description: c.metaDescription, url } };
  }
  const svc = find(slug);
  return svc ? serviceMetadata(svc) : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = categoryBySlug(slug);
  if (c) return <CategoryPage c={c} />;
  const svc = find(slug);
  if (!svc) notFound();
  if (svc.template !== "c") return <LayoutA svc={svc} />;
  return layoutOf(svc) === "b" ? <LayoutB svc={svc} /> : <LayoutC svc={svc} />;
}
