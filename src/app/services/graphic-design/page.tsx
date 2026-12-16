import { graphicDesign } from "@/content/services";
import { serviceMetadata } from "@/components/services/meta";
import { TemplateA } from "@/components/services/TemplateA";

export const metadata = serviceMetadata(graphicDesign);

export default function GraphicDesignPage() {
  return <TemplateA svc={graphicDesign} />;
}
