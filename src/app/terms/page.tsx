import { terms } from "@/content/legal";
import { LegalPageView, legalMetadata } from "@/components/inner/LegalPage";

export const metadata = legalMetadata(terms);

export default function Page() {
  return <LegalPageView page={terms} />;
}
