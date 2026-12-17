import { site } from "@/content/site";
import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const alt = `${site.name}: website, SEO, social media and AI agency`;
export const size = ogSize;
export const contentType = ogContentType;

export default function OpengraphImage() {
  return ogImage({ eyebrow: "US agency", title: "Website, SEO & social", accent: "in one plan." });
}
