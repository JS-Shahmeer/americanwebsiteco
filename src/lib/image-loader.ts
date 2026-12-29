/**
 * Unsplash photo ids (e.g. "1522071820081-009f0129c71c") are served resized + WebP/AVIF
 * straight from the Unsplash CDN. Local files in /public (e.g. "/images/seo/seo-hero.webp")
 * go through the built-in Next.js image optimizer, which works on Vercel and any Node host.
 */
export const isUnsplashId = (src: string) => /^\d{10,}-[a-f0-9]+$/.test(src);

export default function unsplashLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  return `https://images.unsplash.com/photo-${src}?auto=format&fit=crop&w=${width}&q=${quality ?? 70}`;
}
