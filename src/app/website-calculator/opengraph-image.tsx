import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const alt = "Website cost calculator";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Free tool", title: "Website cost", accent: "calculator.", footer: "Instant estimate · Custom or standard · Your currency" });
}
