import type { Metadata } from "next";
import { site } from "@/content/site";
import { Calculator } from "@/components/home/Calculator";
import { Contact } from "@/components/home/SectionsB";
import { PageBanner } from "@/components/inner/PageBanner";
import { visuals } from "@/content/visuals";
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
      <PageBanner
        id="calculator-page-title"
        crumbs={[{ name: "Website Calculator", href: "/website-calculator" }]}
        before="Website"
        accent="calculator"
        photo={visuals["website-calculator-hero"]}
        lead={
          <>
            Get an instant estimate for your web design project. Pick what you need and the price updates as you go.{" "}
            <strong className="font-semibold text-paper">Results are estimates only, not a binding offer or final quote.</strong>
          </>
        }
      />
      <Calculator />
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
