import { aiSolutions } from "@/content/services";
import { serviceMetadata } from "@/components/services/meta";
import { TemplateA } from "@/components/services/TemplateA";

export const metadata = serviceMetadata(aiSolutions);

export default function AiSolutionsPage() {
  return <TemplateA svc={aiSolutions} />;
}
