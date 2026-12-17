import { privacyPolicy } from "@/content/legal";
import { LegalPageView, legalMetadata } from "@/components/inner/LegalPage";

export const metadata = legalMetadata(privacyPolicy);

export default function Page() {
  return <LegalPageView page={privacyPolicy} />;
}
