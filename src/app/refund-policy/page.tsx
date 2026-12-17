import { refundPolicy } from "@/content/legal";
import { LegalPageView, legalMetadata } from "@/components/inner/LegalPage";

export const metadata = legalMetadata(refundPolicy);

export default function Page() {
  return <LegalPageView page={refundPolicy} />;
}
