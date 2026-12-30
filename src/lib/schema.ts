import { faqs, partners, services, site } from "@/content/site";

const sameAs = Object.values(site.social).filter(Boolean);

export const organizationId = `${site.url}/#organization`;

/** Site-wide entities: Organization/ProfessionalService + WebSite. */
export function siteSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": organizationId,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        logo: `${site.url}/icon-512.png`,
        image: `${site.url}/opengraph-image`,
        description: site.description,
        email: site.email,
        telephone: site.phone,
        areaServed: { "@type": "Country", name: "United States" },
        address: { "@type": "PostalAddress", addressCountry: site.address.country },
        knowsAbout: [
          "Web design",
          "Web development",
          "Search engine optimization",
          "Generative engine optimization",
          "Answer engine optimization",
          "Social media marketing",
          "AI chatbots",
          "AI voice agents",
          "WhatsApp AI agents",
          "Business automation",
          "CRM integration",
          "ERP implementation",
          "Odoo",
          "HubSpot",
          "Zoho CRM",
          "Salesforce",
          "Shopify",
          "WordPress",
          "Digital marketing",
        ],
        hasCredential: partners.map((p) => ({
          "@type": "EducationalOccupationalCredential",
          name: `${p.name} ${p.tier}`,
          credentialCategory: "Partner certification",
          recognizedBy: { "@type": "Organization", name: p.name },
          ...(p.url ? { url: p.url } : {}),
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Web services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.body },
          })),
        },
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { "@id": organizationId },
        inLanguage: "en-US",
      },
    ],
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
