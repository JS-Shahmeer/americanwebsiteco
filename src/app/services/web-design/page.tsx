import { webDesign } from "@/content/services";
import { serviceMetadata } from "@/components/services/meta";
import { TemplateB } from "@/components/services/TemplateB";

export const metadata = serviceMetadata(webDesign);

export default function WebDesignPage() {
  return <TemplateB svc={webDesign} />;
}
