import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const alt = "Terms & Conditions";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Legal", title: "Terms &", accent: "Conditions" });
}
