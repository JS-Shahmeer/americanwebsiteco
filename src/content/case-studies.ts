/* ------------------------------------------------------------------ */
/* Case studies (/case-studies and /case-studies/[slug]).               */
/* Projects and images supplied by the owner (case-studies folder).    */
/* Text follows the owner's description files; no made-up results.    */
/* "concept" marks projects the descriptions call concepts or          */
/* self-initiated, so they are not presented as client work.           */
/* Klara (cleaning agency) is waiting for its own images.              */
/* ------------------------------------------------------------------ */

export type Industry =
  | "car-dealerships"
  | "home-services"
  | "law-firms"
  | "real-estate"
  | "restaurants";

export const industries: { id: Industry; label: string }[] = [
  { id: "car-dealerships", label: "Car dealerships" },
  { id: "home-services", label: "Home services" },
  { id: "law-firms", label: "Law firms" },
  { id: "real-estate", label: "Real estate" },
  { id: "restaurants", label: "Restaurants" },
];

export const industryLabel = (id: Industry) =>
  industries.find((i) => i.id === id)?.label ?? id;

export type CaseImage = { src: string; width: number; height: number };

export type CaseStudy = {
  slug: string;
  industry: Industry;
  name: string;
  title: string;
  kind: "client" | "concept";
  summary: string;
  brief: string;
  work: string[];
  services: string[];
  tools: string[];
  images: CaseImage[];
};

export const caseStudiesPage = {
  metaTitle: "Case Studies | Website Design Projects",
  metaDescription:
    "Website design projects by American Website Co for car dealerships, home services, law firms, real estate and restaurants: the brief, what we designed and the screens.",
  h1: { before: "Case", accent: "Studies" },
  lead: "Websites we've designed for car dealerships, home services, law firms, real estate and restaurants. Each one shows the brief, what we built and the screens.",
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "ocean-trading-car-auction",
    industry: "car-dealerships",
    name: "Ocean Trading",
    title: "A Japanese car auction website that overseas buyers can follow",
    kind: "client",
    summary:
      "UI/UX design for Ocean Trading, a Japanese car import business. The website helps overseas buyers find, bid on and track used cars from Japan.",
    brief:
      "Buying a car from Japan means dealing with auctions, inspections, shipping and paperwork from different sources. Ocean Trading needed one website that puts the whole purchase in one place and makes each step easy to trust.",
    work: [
      "Search and listing pages for used cars sourced from Japanese auctions",
      "A bidding flow designed so buyers always know what happens next",
      "Order tracking that shows where each car is, from auction to delivery",
      "A clear problem and solution story on the home page to build trust with first-time importers",
    ],
    services: ["UI/UX design", "Website design"],
    tools: ["Figma"],
    images: [
      {
        src: "/images/case-studies/ocean-trading-car-auction/03.webp",
        width: 1400,
        height: 1114,
      },
      {
        src: "/images/case-studies/ocean-trading-car-auction/04.webp",
        width: 1400,
        height: 1108,
      },
      {
        src: "/images/case-studies/ocean-trading-car-auction/05.webp",
        width: 1400,
        height: 2240,
      },
      {
        src: "/images/case-studies/ocean-trading-car-auction/06.webp",
        width: 1400,
        height: 2240,
      },
    ],
  },
  {
    slug: "premium-car-dealership",
    industry: "car-dealerships",
    name: "Premium Car Dealership",
    title: "A showroom-style website for a premium car dealer",
    kind: "concept",
    summary:
      "A UI/UX concept for a Dubai-style premium car showroom, with a clean layout, strong vehicle imagery and clear calls to action.",
    brief:
      "Premium buyers expect the website to feel like the showroom. The goal was a page that lets the cars do the talking while making it easy to browse and enquire.",
    work: [
      "A clean, image-led layout that puts each vehicle front and centre",
      "Short model sections that help buyers compare at a glance",
      "Clear enquiry calls to action on every vehicle",
      "Visuals produced with Photoshop, Illustrator and AI image tools",
    ],
    services: ["UI/UX design", "Website design"],
    tools: [
      "Figma",
      "Adobe XD",
      "Photoshop",
      "Illustrator",
      "Midjourney",
      "Leonardo AI",
    ],
    images: [
      {
        src: "/images/case-studies/premium-car-dealership/06.webp",
        width: 1400,
        height: 1466,
      },
      {
        src: "/images/case-studies/premium-car-dealership/04.webp",
        width: 1600,
        height: 900,
      },
    ],
  },
  {
    slug: "revora-car-dealership",
    industry: "car-dealerships",
    name: "REVORA Motors",
    title: "A landing page and inventory for a Dubai car importer",
    kind: "concept",
    summary:
      "A concept website for REVORA Motors, a Dubai car dealer that sources, imports and delivers hand-picked cars.",
    brief:
      "REVORA sells on trust: buyers hand over the search, import and delivery of their car. The home page had to guide visitors from browsing to an enquiry without losing them on the way.",
    work: [
      "A landing page built around vehicle showcases and clear next steps",
      "Inventory pages with filters for make, body type and budget",
      "A step-by-step section explaining how importing works, from first call to keys in hand",
      "Mobile layouts for every page",
    ],
    services: ["Website design", "Landing page"],
    tools: ["Figma"],
    images: [
      {
        src: "/images/case-studies/revora-car-dealership/01.webp",
        width: 1400,
        height: 1060,
      },
      {
        src: "/images/case-studies/revora-car-dealership/02.webp",
        width: 1400,
        height: 1476,
      },
      {
        src: "/images/case-studies/revora-car-dealership/03.webp",
        width: 1400,
        height: 1060,
      },
      {
        src: "/images/case-studies/revora-car-dealership/04.webp",
        width: 1400,
        height: 1040,
      },
      {
        src: "/images/case-studies/revora-car-dealership/05.webp",
        width: 1400,
        height: 1210,
      },
      {
        src: "/images/case-studies/revora-car-dealership/06.webp",
        width: 1400,
        height: 1325,
      },
    ],
  },
  {
    slug: "fixup-plumbing",
    industry: "home-services",
    name: "FixUp Plumbing",
    title: "A plumbing website that feels fast and trustworthy",
    kind: "client",
    summary:
      "Website design for FixUp, a home service plumbing business, designed in Figma.",
    brief:
      "People with a leaking pipe don't compare ten websites. They want to know who can come today, what it costs and whether they can trust them. Most plumbing sites make that hard.",
    work: [
      "A home page that leads with emergency booking",
      "Trust signals up front: real team photos, services and reviews",
      "A simple quote and booking form that works on any phone",
      "A logo and type system for the FixUp brand",
      "User research into what homeowners look for before they call",
    ],
    services: ["Website design", "Branding", "UX research"],
    tools: ["Figma"],
    images: [
      {
        src: "/images/case-studies/fixup-plumbing/01.webp",
        width: 1400,
        height: 1050,
      },
      {
        src: "/images/case-studies/fixup-plumbing/02.webp",
        width: 1400,
        height: 1547,
      },
      {
        src: "/images/case-studies/fixup-plumbing/03.webp",
        width: 1400,
        height: 1435,
      },
      {
        src: "/images/case-studies/fixup-plumbing/04.webp",
        width: 1400,
        height: 964,
      },
      {
        src: "/images/case-studies/fixup-plumbing/05.webp",
        width: 1400,
        height: 1040,
      },
      {
        src: "/images/case-studies/fixup-plumbing/06.webp",
        width: 1400,
        height: 1225,
      },
    ],
  },
  {
    slug: "thawhouse-heat-pump",
    industry: "home-services",
    name: "Thawhouse",
    title: "A heat pump website that turns a cold night into a quote",
    kind: "concept",
    summary:
      "A concept website for a heat pump installer that takes a visitor from a cold evening to a written estimate on one long page.",
    brief:
      "Nobody buys a heat pump because of a spec sheet. The page had to make the benefit felt before asking for a quote.",
    work: [
      "One long story page: the visitor opens the unit, picks a cold night and watches the house go from drawing to render",
      "A four-question estimator before the quote request",
      "3D renders and motion to explain how the system works",
      "UX/UI, 3D and motion design in one system",
    ],
    services: ["UI/UX design", "3D and motion", "Lead generation"],
    tools: ["Figma", "After Effects", "Photoshop"],
    images: [
      {
        src: "/images/case-studies/thawhouse-heat-pump/03.webp",
        width: 1400,
        height: 1050,
      },
      {
        src: "/images/case-studies/thawhouse-heat-pump/05.webp",
        width: 1400,
        height: 2150,
      },
      {
        src: "/images/case-studies/thawhouse-heat-pump/04.webp",
        width: 1400,
        height: 2240,
      },
      {
        src: "/images/case-studies/thawhouse-heat-pump/06.webp",
        width: 1400,
        height: 2240,
      },
    ],
  },
  {
    slug: "legalone-law-firm",
    industry: "law-firms",
    name: "LegalOne",
    title: "A law firm website built on a clear grid and plain answers",
    kind: "client",
    summary: "UX/UI web design for LegalOne, a legal services firm.",
    brief:
      "LegalOne wanted a site that explains its services clearly, shows its lawyers and makes it easy to book a consultation.",
    work: [
      "A design process from research to wireframes to final screens",
      "A 12-column grid system for consistent, calm layouts",
      "Service plans laid out so clients can compare them",
      "Responsive designs for desktop, tablet and phone",
    ],
    services: ["UI/UX design", "Website design"],
    tools: ["Figma"],
    images: [
      {
        src: "/images/case-studies/legalone-law-firm/06.webp",
        width: 1400,
        height: 1938,
      },
      {
        src: "/images/case-studies/legalone-law-firm/02.webp",
        width: 1400,
        height: 2240,
      },
      {
        src: "/images/case-studies/legalone-law-firm/03.webp",
        width: 1400,
        height: 1819,
      },
      {
        src: "/images/case-studies/legalone-law-firm/04.webp",
        width: 1400,
        height: 2240,
      },
      {
        src: "/images/case-studies/legalone-law-firm/05.webp",
        width: 1400,
        height: 2240,
      },
    ],
  },
  {
    slug: "lawline-law-firm",
    industry: "law-firms",
    name: "Lawline",
    title: "A brand and website for a modern law firm",
    kind: "client",
    summary:
      "A complete visual identity and website for a modern law firm in Astana.",
    brief:
      "The firm wanted to move away from the usual legal website and look premium, modern and trustworthy from the first screen.",
    work: [
      "Logo, brand system, typography and colour",
      "A website designed as one cohesive system with the brand",
      "A clear service structure so clients find the right lawyer quickly",
      "Mobile screens and brand applications",
    ],
    services: ["Branding", "Website design"],
    tools: ["Figma", "Illustrator", "Photoshop", "ChatGPT"],
    images: [
      {
        src: "/images/case-studies/lawline-law-firm/06.webp",
        width: 1400,
        height: 958,
      },
      {
        src: "/images/case-studies/lawline-law-firm/04.webp",
        width: 1400,
        height: 675,
      },
      {
        src: "/images/case-studies/lawline-law-firm/05.webp",
        width: 1400,
        height: 843,
      },
    ],
  },
  {
    slug: "red-lawyers-law-firm",
    industry: "law-firms",
    name: "Red Lawyers",
    title: "A law firm redesign built around the questions clients ask",
    kind: "client",
    summary:
      "A website redesign and development for Red Lawyers, a law firm in Kyiv.",
    brief:
      "Most law firm websites list services. Red Lawyers wanted a site that starts from the questions business owners ask at a first consultation.",
    work: [
      "Visitors can start from a common request or browse seven practice areas",
      "Each service page explains what the lawyers do and how the process works",
      "Design, motion and 3D, then development on WordPress and Webflow",
      "A mobile-first layout for clients who search on their phones",
    ],
    services: ["Website redesign", "Development", "UI/UX design"],
    tools: [
      "Figma",
      "Adobe XD",
      "After Effects",
      "Blender",
      "WordPress",
      "Webflow",
    ],
    images: [
      {
        src: "/images/case-studies/red-lawyers-law-firm/06.webp",
        width: 1400,
        height: 1180,
      },
      {
        src: "/images/case-studies/red-lawyers-law-firm/05.webp",
        width: 1400,
        height: 1279,
      },
    ],
  },
  {
    slug: "atrium-london-offices",
    industry: "real-estate",
    name: "Atrium",
    title: "An office search platform for a London real estate agency",
    kind: "client",
    summary:
      "A commercial real estate website for Atrium, a London agency that helps teams of 20 to 500 find, compare and lease offices.",
    brief:
      "Atrium needed to show what a floor really costs before the first viewing: a layout drawn to scale, a monthly price and a broker in one place.",
    work: [
      "Search by district, team size and budget",
      "Listings with a 3D floor plan, a monthly cost breakdown and scaled drawings",
      "A broker contact on every listing",
      "Clean, print-quality layouts that work on any screen",
    ],
    services: ["UI/UX design", "Website design"],
    tools: ["Figma", "Photoshop", "Jitter"],
    images: [
      {
        src: "/images/case-studies/atrium-london-offices/02.webp",
        width: 1400,
        height: 1073,
      },
      {
        src: "/images/case-studies/atrium-london-offices/03.webp",
        width: 1400,
        height: 828,
      },
      {
        src: "/images/case-studies/atrium-london-offices/04.webp",
        width: 1400,
        height: 827,
      },
      {
        src: "/images/case-studies/atrium-london-offices/05.webp",
        width: 1400,
        height: 828,
      },
      {
        src: "/images/case-studies/atrium-london-offices/06.webp",
        width: 1400,
        height: 827,
      },
    ],
  },
  {
    slug: "havenly-real-estate",
    industry: "real-estate",
    name: "Havenly",
    title: "A property listing website on Wix",
    kind: "concept",
    summary:
      "A concept UI/UX design for a residential property platform built on Wix.",
    brief:
      "Home buyers want to search quickly and picture themselves in the house. The site needed a warm look and a simple search.",
    work: [
      "Search and featured property sections",
      "Listing pages with photos, details and an enquiry form",
      "A warm visual style with a defined type and colour system",
      "Built to be managed in Wix by the client's team",
    ],
    services: ["Wix website", "UI/UX design"],
    tools: ["Wix", "Figma"],
    images: [
      {
        src: "/images/case-studies/havenly-real-estate/03.webp",
        width: 1400,
        height: 1751,
      },
      {
        src: "/images/case-studies/havenly-real-estate/01.webp",
        width: 1400,
        height: 1750,
      },
      {
        src: "/images/case-studies/havenly-real-estate/02.webp",
        width: 1400,
        height: 1749,
      },
      {
        src: "/images/case-studies/havenly-real-estate/04.webp",
        width: 1400,
        height: 1751,
      },
    ],
  },
  {
    slug: "ambrel-estates",
    industry: "real-estate",
    name: "Ambrel Estates",
    title: "A luxury villa website that sells the evening light",
    kind: "client",
    summary:
      "UX/UI design for Ambrel Estates, a real estate brand for high-end villas.",
    brief:
      "Luxury buyers browse slowly and judge everything. The site had to feel calm and expensive, with every villa presented like a magazine feature.",
    work: [
      "An image-led home page for sea-view villas",
      "Villa pages that tell the story of each home",
      "A refined colour palette and serif type system",
      "Responsive layouts for desktop and phone",
    ],
    services: ["UI/UX design", "Website design"],
    tools: ["Figma"],
    images: [
      {
        src: "/images/case-studies/ambrel-estates/05.webp",
        width: 1400,
        height: 1120,
      },
      {
        src: "/images/case-studies/ambrel-estates/02.webp",
        width: 1400,
        height: 1050,
      },
      {
        src: "/images/case-studies/ambrel-estates/03.webp",
        width: 1400,
        height: 788,
      },
      {
        src: "/images/case-studies/ambrel-estates/04.webp",
        width: 1400,
        height: 1190,
      },
      {
        src: "/images/case-studies/ambrel-estates/06.webp",
        width: 1400,
        height: 2063,
      },
    ],
  },
  {
    slug: "scrapejack-burger-builder",
    industry: "restaurants",
    name: "Scrapejack",
    title: "A smash burger brand with a live burger builder",
    kind: "concept",
    summary:
      "A self-initiated brand and website for a smash burger shop with two locations, named after the flat steel scraper that presses the patty.",
    brief:
      "A burger shop website usually stops at the menu. Scrapejack lets visitors build their burger and order it online.",
    work: [
      "Brand identity, packaging and the website in one system",
      "A live burger builder that lets visitors stack and order a burger",
      "Menu filters for what you can and can't eat",
      "Pick-up slots and order receipts",
    ],
    services: ["Branding", "Website design", "Online ordering"],
    tools: ["Figma"],
    images: [
      {
        src: "/images/case-studies/scrapejack-burger-builder/01.webp",
        width: 1400,
        height: 1381,
      },
      {
        src: "/images/case-studies/scrapejack-burger-builder/02.webp",
        width: 1400,
        height: 1723,
      },
      {
        src: "/images/case-studies/scrapejack-burger-builder/03.webp",
        width: 1400,
        height: 1771,
      },
      {
        src: "/images/case-studies/scrapejack-burger-builder/04.webp",
        width: 1400,
        height: 2170,
      },
      {
        src: "/images/case-studies/scrapejack-burger-builder/05.webp",
        width: 1400,
        height: 2046,
      },
      {
        src: "/images/case-studies/scrapejack-burger-builder/06.webp",
        width: 1400,
        height: 2003,
      },
    ],
  },
  {
    slug: "melt-burger-bar",
    industry: "restaurants",
    name: "MELT",
    title: "A late-night burger bar website with ordering in two languages",
    kind: "concept",
    summary:
      "A concept website for a late-night smash burger bar with a burger builder, full menu, cart and checkout.",
    brief:
      "MELT's customers order late, on their phones, in two languages and two currencies. Ordering had to be quick and clear.",
    work: [
      "A live burger builder with 13 ingredients",
      "A full menu of 41 dishes, cart, checkout and order receipt",
      "English with prices in dollars and Ukrainian with prices in hryvnia",
      "A dark, high-contrast design made for night-time browsing",
    ],
    services: ["Website design", "Online ordering"],
    tools: ["Figma"],
    images: [
      {
        src: "/images/case-studies/melt-burger-bar/01.webp",
        width: 1400,
        height: 850,
      },
      {
        src: "/images/case-studies/melt-burger-bar/02.webp",
        width: 1400,
        height: 1929,
      },
      {
        src: "/images/case-studies/melt-burger-bar/03.webp",
        width: 1400,
        height: 2240,
      },
      {
        src: "/images/case-studies/melt-burger-bar/04.webp",
        width: 1400,
        height: 2121,
      },
      {
        src: "/images/case-studies/melt-burger-bar/05.webp",
        width: 1400,
        height: 2057,
      },
      {
        src: "/images/case-studies/melt-burger-bar/06.webp",
        width: 1400,
        height: 1689,
      },
    ],
  },
  {
    slug: "quickbite-food-ordering",
    industry: "restaurants",
    name: "QuickBite",
    title: "A food delivery website with a simple ordering flow",
    kind: "concept",
    summary:
      "A modern food delivery website concept that makes online ordering simple and convenient.",
    brief:
      "Food delivery customers are hungry and impatient. The design focuses on a clear ordering flow and easy menu browsing.",
    work: [
      "A home page that gets visitors to the menu in one tap",
      "Menu browsing by category with clear prices",
      "A short checkout flow",
      "Mobile and desktop layouts",
    ],
    services: ["Website design", "Online ordering"],
    tools: ["Photoshop", "Illustrator", "InDesign"],
    images: [
      {
        src: "/images/case-studies/quickbite-food-ordering/04.webp",
        width: 1400,
        height: 933,
      },
      {
        src: "/images/case-studies/quickbite-food-ordering/05.webp",
        width: 1400,
        height: 2240,
      },
    ],
  },
];

export const caseStudyBySlug = (slug: string) =>
  caseStudies.find((c) => c.slug === slug);

/** Picked for the home page: one per industry plus extras for the Work scroll. */
export const featuredCases = [
  "revora-car-dealership",
  "red-lawyers-law-firm",
  "melt-burger-bar",
].map((s) => caseStudyBySlug(s)!);
export const workCases = [
  "revora-car-dealership",
  "fixup-plumbing",
  "atrium-london-offices",
  "scrapejack-burger-builder",
  "lawline-law-firm",
  "ambrel-estates",
  "ocean-trading-car-auction",
  "thawhouse-heat-pump",
].map((s) => caseStudyBySlug(s)!);
