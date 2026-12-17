import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const alt = "About American Website Co";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "About us", title: "Helping American businesses", accent: "stand out online." });
}
