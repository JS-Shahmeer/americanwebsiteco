import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { servicePages } from "@/content/services";
import { categories } from "@/content/service-categories";
import { articles } from "@/content/blog";
import { caseStudies } from "@/content/case-studies";

// Add each new module's routes here as it ships.
const routes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/about", priority: 0.8 },
  { path: "/services", priority: 0.9 },
  { path: "/website-calculator", priority: 0.8 },
  { path: "/contact", priority: 0.7 },
  { path: "/privacy-policy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
  { path: "/refund-policy", priority: 0.3 },
  { path: "/case-studies", priority: 0.7 },
  ...caseStudies.map((c) => ({ path: `/case-studies/${c.slug}`, priority: 0.6 })),
  { path: "/blog", priority: 0.7 },
  ...articles.map((a) => ({ path: `/blog/${a.slug}`, priority: 0.6 })),
  { path: "/reviews", priority: 0.6 },
  ...categories.map((c) => ({ path: `/services/${c.slug}`, priority: 0.9 })),
  ...servicePages.map((s) => ({ path: `/services/${s.slug}`, priority: 0.9 })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${site.url}${r.path}`,
    changeFrequency: "weekly",
    priority: r.priority,
  }));
}
