import { webDevelopment } from "@/content/services";
import { serviceMetadata } from "@/components/services/meta";
import { TemplateB } from "@/components/services/TemplateB";

export const metadata = serviceMetadata(webDevelopment);

export default function WebDevelopmentPage() {
  return <TemplateB svc={webDevelopment} />;
}
