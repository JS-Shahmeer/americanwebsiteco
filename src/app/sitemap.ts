import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Add each new module's routes here as it ships.
const routes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/about", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${site.url}${r.path}`,
    changeFrequency: "weekly",
    priority: r.priority,
  }));
}
