import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const alt = "Refund Policy";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Legal", title: "Refund", accent: "Policy" });
}
