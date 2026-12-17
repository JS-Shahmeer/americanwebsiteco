import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const alt = "Contact American Website Co";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Contact", title: "Let's talk.", accent: "Free proposal in 2 days." });
}
