import type { Metadata } from "next";
import { site } from "@/content/site";
import { Calculator } from "@/components/home/Calculator";
import { Contact } from "@/components/home/SectionsB";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { organizationId } from "@/lib/schema";

const title = "Website Cost Calculator";
const description =
  "Estimate the cost of your website in seconds. Choose a custom or standard site, the number of pages and features, and see an instant price and timeline in your currency.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/website-calculator" },
  openGraph: { title: `${title} | ${site.name}`, description, url: "/website-calculator" },
};

export default function WebsiteCalculatorPage() {
  return (
    <>
      <Calculator top={<Breadcrumbs items={[{ name: "Website Calculator", href: "/website-calculator" }]} className="mb-3 lg:mb-[clamp(0.25rem,1.2vh,0.75rem)]" />} />
      <Contact />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: `${site.name} ${title}`,
          description,
          url: `${site.url}/website-calculator`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          isAccessibleForFree: true,
          inLanguage: "en-US",
          provider: { "@id": organizationId },
        }}
      />
    </>
  );
}
