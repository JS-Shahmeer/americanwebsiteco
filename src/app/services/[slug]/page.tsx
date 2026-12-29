import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { servicePages } from "@/content/services";
import { layoutOf } from "@/content/service-layouts";
import { serviceMetadata } from "@/components/services/meta";
import { LayoutA } from "@/components/services/LayoutA";
import { LayoutB } from "@/components/services/LayoutB";
import { LayoutC } from "@/components/services/LayoutC";

const find = (slug: string) => servicePages.find((s) => s.slug === slug);

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const svc = find((await params).slug);
  return svc ? serviceMetadata(svc) : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const svc = find((await params).slug);
  if (!svc) notFound();
  if (svc.template !== "c") return <LayoutA svc={svc} />;
  return layoutOf(svc) === "b" ? <LayoutB svc={svc} /> : <LayoutC svc={svc} />;
}
