import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const alt = "Privacy Policy";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Legal", title: "Privacy", accent: "Policy" });
}
