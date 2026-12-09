import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Allow search engines and AI crawlers (GEO): being crawlable is a prerequisite
// for being cited by ChatGPT, Perplexity, Gemini, Claude and Google AI Overviews.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      {
        userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Claude-SearchBot", "Google-Extended", "Applebot-Extended", "Bingbot"],
        allow: "/",
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
