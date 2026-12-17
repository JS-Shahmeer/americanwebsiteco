import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const alt = "American Website Co client reviews";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Reviews", title: "What clients", accent: "say." });
}
