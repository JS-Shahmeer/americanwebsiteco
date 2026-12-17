import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const alt = "American Website Co case studies";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Case studies", title: "Websites, SEO and AI", accent: "in action." });
}
