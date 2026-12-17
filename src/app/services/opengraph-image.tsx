import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const alt = "American Website Co services";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Services", title: "Website, SEO and social,", accent: "bundled." });
}
