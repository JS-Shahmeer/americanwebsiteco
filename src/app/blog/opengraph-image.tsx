import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const alt = "American Website Co blog";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Blog", title: "Guides to websites, SEO", accent: "and AI." });
}
