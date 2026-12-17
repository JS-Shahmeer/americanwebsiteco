import { photos } from "./site";

/* ------------------------------------------------------------------ */
/* Case Studies page (/case-studies).                                   */
/* PLACEHOLDER: sample projects that show the kind of work we deliver.  */
/* Replace with real, approved client projects (and real results)       */
/* before launch. Do not add made-up numbers here.                      */
/* ------------------------------------------------------------------ */

export type CaseCategory = "Website" | "SEO" | "Social Media" | "AI";

export type CaseStudy = {
  slug: string;
  sector: string;
  title: string;
  challenge: string;
  approach: string[];
  services: string[];
  categories: CaseCategory[];
  photo: string;
};

export const caseCategories: CaseCategory[] = ["Website", "SEO", "Social Media", "AI"];

export const caseStudiesPage = {
  metaTitle: "Case Studies | Website, SEO, Social Media and AI Projects",
  metaDescription:
    "Examples of the websites, SEO, social media and AI projects American Website Co delivers for US businesses, from local clinics and law firms to stores and dealerships.",
  h1: { before: "Case", accent: "Studies" },
  lead: "Examples of the websites, SEO, social media and AI projects we deliver for US businesses. Each one shows the problem, what we built and how the pieces work together.",
  note: "Sample projects shown for layout.",
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "dental-practice-local-growth",
    sector: "Dental",
    title: "A local dental practice that patients can find and book in minutes",
    challenge: "An outdated website that was hard to use on phones, no online booking and almost no presence in Google Maps for nearby searches.",
    approach: [
      "Rebuilt the site on WordPress with service pages for each treatment and a clear booking path.",
      "Set up Local SEO: Google Business Profile, citations, reviews strategy and LocalBusiness schema.",
      "Added FAQ content written to answer the questions patients ask Google and AI assistants.",
    ],
    services: ["WordPress Website", "Local SEO", "AEO content"],
    categories: ["Website", "SEO"],
    photo: photos.dental,
  },
  {
    slug: "law-firm-search-content",
    sector: "Legal",
    title: "A law firm website built to win competitive search terms",
    challenge: "A slow, template site that ranked for the firm's name only, with practice areas buried in one long page.",
    approach: [
      "Built a fast Next.js website with a dedicated page for every practice area and location.",
      "Planned question-led articles and structured data so the firm can be cited in AI Overviews.",
      "Added clear calls to action and a case-evaluation form on every page.",
    ],
    services: ["Next.js Website", "SEO, GEO & AEO", "Content strategy"],
    categories: ["Website", "SEO"],
    photo: photos.law,
  },
  {
    slug: "restaurant-online-ordering",
    sector: "Hospitality",
    title: "Direct online ordering and social content for a family restaurant",
    challenge: "Most orders came through delivery apps that took a large commission, and social media posts were irregular.",
    approach: [
      "Launched a WooCommerce ordering site with pickup and delivery options and a mobile-first menu.",
      "Created a monthly content calendar with reels and stories that link to the ordering page.",
      "Ran local paid social campaigns around weekend and holiday specials.",
    ],
    services: ["WooCommerce Store", "Social Media Marketing", "Paid Social Ads"],
    categories: ["Website", "Social Media"],
    photo: photos.restaurant,
  },
  {
    slug: "dealership-inventory-platform",
    sector: "Automotive",
    title: "A fast inventory website and social ads for a car dealership",
    challenge: "Inventory updates were manual and slow, and ads sent shoppers to a generic homepage instead of the right vehicle.",
    approach: [
      "Built a custom React and Node.js inventory site that syncs vehicles automatically from the dealer feed.",
      "Added vehicle structured data and fast search filters for make, model, price and mileage.",
      "Set up retargeting ads that show shoppers the exact vehicles they viewed.",
    ],
    services: ["React Website", "Node.js Integration", "Social Media Ads"],
    categories: ["Website", "Social Media"],
    photo: photos.car,
  },
  {
    slug: "real-estate-ai-chatbot",
    sector: "Real Estate",
    title: "A listings website with an AI assistant that qualifies buyers",
    challenge: "Agents spent hours answering the same questions about listings, viewings and mortgages, often after hours.",
    approach: [
      "Designed a Webflow listings site the team can update without a developer.",
      "Added an AI chatbot trained on listings and FAQs that books viewings and captures buyer details.",
      "Connected new leads to the CRM with automatic follow-up emails.",
    ],
    services: ["Webflow Website", "AI Chatbot", "Business Automation"],
    categories: ["Website", "AI"],
    photo: photos.realEstate,
  },
  {
    slug: "home-services-full-bundle",
    sector: "Home Services",
    title: "Website, SEO, social media and an AI receptionist in one plan",
    challenge: "A growing home services company was missing calls during jobs and had no consistent marketing.",
    approach: [
      "Launched a Wix website with service and area pages, quote forms and click-to-call buttons.",
      "Set up an AI voice assistant that answers calls, books estimates and texts urgent jobs to the owner.",
      "Combined Local SEO and a monthly social media plan in the Website + SEO + Social bundle.",
    ],
    services: ["Wix Website", "AI Voice Assistant", "Local SEO", "Social Media"],
    categories: ["Website", "SEO", "Social Media", "AI"],
    photo: photos.teamDiverse,
  },
];
