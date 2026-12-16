import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { servicePages } from "@/content/services";
import { serviceMetadata } from "@/components/services/meta";
import { TemplateA } from "@/components/services/TemplateA";
import { TemplateB } from "@/components/services/TemplateB";
import { TemplateC } from "@/components/services/TemplateC";

const find = (slug: string) => servicePages.find((s) => s.slug === slug);

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const svc = find((await params).slug);
  return svc ? serviceMetadata(svc) : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const svc = find((await params).slug);
  if (!svc) notFound();
  if (svc.template === "a") return <TemplateA svc={svc} />;
  if (svc.template === "b") return <TemplateB svc={svc} />;
  return <TemplateC svc={svc} />;
}
