import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Service pages removed when the site refocused on Website + SEO + Social Media bundles.
  async redirects() {
    return [
      ...["web-design", "web-development", "graphic-design", "ai-solutions"].map((slug) => ({
        source: `/services/${slug}`,
        destination: "/services",
        permanent: true,
      })),
      { source: "/services/marketing", destination: "/services/social-media-marketing", permanent: true },
    ];
  },
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
