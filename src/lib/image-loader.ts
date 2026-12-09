"use client";

/**
 * Image loader: Unsplash photo ids (e.g. "1522071820081-009f0129c71c") are
 * served resized + WebP/AVIF from the Unsplash CDN; any other src (local files)
 * is returned unchanged.
 */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (/^\d{10,}-[a-f0-9]+$/.test(src)) {
    return `https://images.unsplash.com/photo-${src}?auto=format&fit=crop&w=${width}&q=${quality ?? 70}`;
  }
  return src;
}
