import { seo } from "@/content/services";
import { serviceMetadata } from "@/components/services/meta";
import { TemplateC } from "@/components/services/TemplateC";

export const metadata = serviceMetadata(seo);

export default function SeoPage() {
  return <TemplateC svc={seo} />;
}
