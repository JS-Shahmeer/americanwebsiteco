import { marketing } from "@/content/services";
import { serviceMetadata } from "@/components/services/meta";
import { TemplateC } from "@/components/services/TemplateC";

export const metadata = serviceMetadata(marketing);

export default function MarketingPage() {
  return <TemplateC svc={marketing} />;
}
