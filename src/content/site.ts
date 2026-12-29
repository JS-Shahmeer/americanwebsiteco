import { visuals } from "./visuals";
/**
 * Single source of truth for brand + homepage content.
 *
 * Items marked `// PLACEHOLDER` are sample content to show the layout.
 * Replace them with real, verifiable facts before launch: search engines and
 * AI answer engines penalize (and quote) unverifiable claims.
 *
 * Photos are free-to-use Unsplash images (https://unsplash.com/license),
 * referenced by photo id and served through the Unsplash CDN loader.
 */

export const site = {
  name: "American Website Co",
  legalName: "American Website Co", // PLACEHOLDER: registered company name
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://americanwebsiteco.com",
  tagline: "We turn websites into measurable business growth.",
  description:
    "American Website Co is a US agency that bundles website design, SEO (with GEO and AEO) and social media marketing in one plan for small and growing businesses, plus AI chatbots, voice and WhatsApp agents, and CRM and ERP integration with Odoo, HubSpot, Zoho and Salesforce.",
  phone: "+1 (000) 000-0000", // PLACEHOLDER
  phoneHref: "tel:+10000000000", // PLACEHOLDER
  email: "contact@americanwebsiteco.com", // PLACEHOLDER
  address: { locality: "United States", region: "", country: "US" }, // PLACEHOLDER
  hours: "Mon to Fri, 9:00 AM to 6:00 PM ET", // PLACEHOLDER
  social: {
    // PLACEHOLDER: add real profile URLs, they feed schema.org `sameAs`
    instagram: "",
    linkedin: "",
    facebook: "",
  },
} as const;

/** Unsplash photo ids used across the page. */
export const photos = {
  teamLaptops: "1522071820081-009f0129c71c",
  whiteboard: "1552664730-d307ca884978",
  stickyPlanning: "1531403009284-440f080d1e12",
  code: "1498050108023-c5249f4df085",
  analytics: "1460925895917-afdab827c52f",
  dashboardDark: "1551288049-bebda4e38f71",
  officeTeam: "1559136555-9303baea8ebd",
  meetingLaptop: "1517245386807-bb43f82c33c4",
  presentation: "1542744173-8e7e53415bb0",
  highFive: "1600880292203-757bb62b4baf",
  sofaAnalytics: "1556155092-490a1ba16284",
  darkDesk: "1467232004584-a241de8bcf5d",
  webDesign: "1547658719-da2b51169166",
  swatches: "1561070791-2526d30994b5",
  wireframe: "1581291518857-4e27b48ff24e",
  phoneApps: "1512941937669-90a1b58e7e9c",
  brandingMockup: "1626785774573-4b799315345d",
  ai: "1677442136019-21780ecad995",
  laptopStats: "1504868584819-f8e8b4b6d7e3",
  dental: "1606811841689-23dfddce3e95",
  law: "1589829545856-d10d557cf95f",
  restaurant: "1517248135467-4c7edcad34c4",
  car: "1492144534655-ae79c964c9d7",
  realEstate: "1560518883-ce09059eeffa",
  teamTable: "1519389950473-47ba0277781c",
  teamDiverse: "1531482615713-2afd69097998",
  presenter: "1573164713988-8665fc963095",
  dashboardScreen: "1559028012-481c04fa702d",
  tablet: "1586717791821-3f44a563fa4c",
} as const;

export type NavItem = { label: string; href: string; children?: NavItem[]; mega?: boolean };
/** Column of the Services mega menu (built from serviceGroups in the layout). */
export type MenuGroup = { title: string; href: string; column?: number; blurb?: string; items: { label: string; href: string }[] };

/** Information architecture. The Services entry opens the mega menu of service groups. */
export const nav: NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", mega: true },
  { label: "Calculator", href: "/website-calculator" },
  { label: "Blogs", href: "/blog" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Contact Us", href: "/contact" },
];

export const hero = {
  titleTop: "Website, SEO",
  titleAccent: "& social",
  titleBottom: "in one plan.",
  lead: "We build fast websites, get them found on Google and AI assistants, and keep your social media working, with AI chatbots and automation when you need them. One US team, one plan, more enquiries.",
  primary: { label: "Start a project", href: "#contact" },
  secondary: { label: "View work", href: "#work" },
};

export type ReviewPlatform = {
  id: "designrush" | "clutch" | "thumbtack" | "bark" | "trustpilot";
  name: string;
  /** Public profile URL. The badge links to it when set. */
  url: string;
  /** Average star rating (e.g. 5.0). Shown ONLY when filled in: never publish a rating you don't have. */
  rating: number | null;
  /** Number of reviews behind the rating. */
  reviews: number | null;
  /** DesignRush only: true once the agency profile is actually verified. */
  verified?: boolean;
};

// PLACEHOLDER: add the real profile URLs and ratings for each platform before launch.
// Badges without a rating show the platform name only; stars appear automatically once a rating is set.
export const reviewPlatforms: ReviewPlatform[] = [
  { id: "designrush", name: "DesignRush", url: "", rating: null, reviews: null, verified: false },
  { id: "clutch", name: "Clutch", url: "", rating: null, reviews: null },
  { id: "thumbtack", name: "Thumbtack", url: "", rating: null, reviews: null },
  { id: "bark", name: "Bark", url: "", rating: null, reviews: null },
  { id: "trustpilot", name: "Trustpilot", url: "", rating: null, reviews: null },
];

/**
 * Partner credentials, worded exactly as the owner supplied them (2026-12-17).
 * PLACEHOLDER: add each partner directory URL and the official badge image from each partner portal
 * before launch. Microsoft replaced "Gold Partner" with "Solutions Partner" designations in 2022,
 * so confirm the Microsoft wording.
 */
export type Partner = { id: string; name: string; tier: string; url: string };
export const partners: Partner[] = [
  { id: "shopify", name: "Shopify", tier: "Certified Partner", url: "" },
  { id: "odoo", name: "Odoo", tier: "Certified Partner", url: "" },
  { id: "zoho", name: "Zoho", tier: "Advanced Partner", url: "" },
  { id: "microsoft", name: "Microsoft", tier: "Gold Partner", url: "" },
];

/** Owner-supplied company statement (2026-12-17), shown on the home and About pages. */
export const partnerStatement = {
  title: { before: "Certified partners,", accent: "research first" },
  paragraphs: [
    "American Website Co is a certified Shopify, Odoo, Zoho Advanced and Microsoft Gold partner. Our team works daily in WordPress, WooCommerce, Shopify, Wix, Squarespace, Odoo, React and Next.js, and integrates CRMs and ERPs including Odoo, HubSpot, Zoho and Salesforce.",
    "Our AI team builds chatbots and voice and WhatsApp agents that qualify leads and book appointments. Every project starts with research into your industry, audience and competitors, so the site is built for how your business actually sells.",
  ],
  platforms: [
    { label: "WordPress", href: "/services/wordpress-development" },
    { label: "WooCommerce", href: "/services/woocommerce-development" },
    { label: "Shopify", href: "/services/shopify-development" },
    { label: "Wix", href: "/services/wix-website-design" },
    { label: "Squarespace", href: "/services/squarespace-website-design" },
    { label: "Odoo", href: "/services/odoo-website-development" },
    { label: "React", href: "/services/react-development" },
    { label: "Next.js", href: "/services/nextjs-development" },
  ],
  integrations: [
    { label: "Odoo", href: "/services/odoo-erp-integration" },
    { label: "HubSpot", href: "/services/hubspot-integration" },
    { label: "Zoho", href: "/services/zoho-crm-integration" },
    { label: "Salesforce", href: "/services/salesforce-integration" },
  ],
  ai: [
    { label: "AI chatbots", href: "/services/ai-chatbots" },
    { label: "Voice agents", href: "/services/ai-voice-assistants" },
    { label: "WhatsApp agents", href: "/services/whatsapp-ai-agents" },
  ],
};

// PLACEHOLDER numbers: replace with real, verifiable figures.
export const heroStats = [
  { value: "+300%", label: "Avg. organic traffic growth" },
  { value: "150+", label: "Websites launched" },
  { value: "<1s", label: "Target load time" },
];

/** Rolling word band (deswave-style). */
export const rollWords = ["Websites", "SEO", "GEO", "AEO", "Social Media", "AI Chatbots", "WhatsApp Agents", "Shopify", "Odoo", "HubSpot", "Zoho", "Salesforce", "Next.js"];

export const services = [
  { slug: "cms", href: "/services/website-design", title: "CMS Websites", body: "Wix, Squarespace, WordPress, Webflow and more: easy-to-edit websites built to rank and convert.", photo: visuals["home-card-cms-websites"], tag: "Build on a CMS" },
  { slug: "custom", href: "/services/custom-web-development", title: "Custom Websites", body: "React, Next.js, Vue, Node.js and Laravel builds for speed, custom features and web apps.", photo: visuals["home-card-custom-websites"], tag: "Build it custom" },
  { slug: "ecommerce", href: "/services/shopify-development", title: "E-commerce Stores", body: "Shopify, WooCommerce, BigCommerce and Magento stores with fast product pages and smooth checkout.", photo: visuals["home-card-ecommerce"], tag: "Sell online" },
  { slug: "seo", href: "/services/seo", title: "SEO, GEO & AEO", body: "Rank higher on Google, get cited by AI assistants, and turn search traffic into real enquiries.", photo: photos.analytics, tag: "Boost my rankings" },
  { slug: "social", href: "/services/social-media-marketing", title: "Social Media Marketing", body: "Content, community management and paid social that send ready-to-buy visitors to your site.", photo: visuals["home-card-social-media"], tag: "Grow my audience" },
  { slug: "ai", href: "/services/ai-solutions", title: "AI Solutions", body: "AI chatbots and voice and WhatsApp agents that qualify leads and book appointments, plus automation that saves your team hours.", photo: visuals["home-card-ai-solutions"], tag: "Automate with AI" },
  { slug: "crm", href: "/services/crm-erp-integration", title: "CRM & ERP Integrations", body: "Odoo, HubSpot, Zoho and Salesforce set up and connected to your website, so every lead and order lands in one place.", photo: visuals["home-card-crm-erp"], tag: "Connect my systems" },
  { slug: "bundle", href: "/services#bundle", title: "Website + SEO + SMM", body: "One plan and one team for your website, search rankings and social media, working together.", photo: visuals["home-card-website-seo-smm"], tag: "Bundle and save time" },
] as const;

export const valuesIntro =
  "Values only matter if you can feel them in the work. These four shape how we quote, design, build and support every website, from a one-page launch to a full e-commerce store.";

export const values = [
  {
    title: "Transparency & Innovation",
    icon: "eye",
    body: "You always know what we're doing, why, and what it costs. We pair that honesty with modern tech: fast Next.js builds, structured data and AI-search readiness from day one.",
    points: ["Fixed, itemised quotes", "Weekly progress updates", "Future-proof tech stack"],
  },
  {
    title: "Flexibility & Adaptability",
    icon: "flex",
    body: "Your business changes, and your website should keep up. We plan in phases, adjust when priorities shift and build on systems your team can update without calling us.",
    points: ["Phased project roadmaps", "Easy-to-edit content", "Room to change priorities"],
  },
  {
    title: "Long-Term Partnerships",
    icon: "hands",
    body: "Launch day is the start, not the finish. We keep watching speed, rankings and leads, and keep improving the site as Google and AI assistants evolve.",
    points: ["Post-launch support", "Monthly performance reviews", "One dedicated contact"],
  },
  {
    title: "Results You Can Measure",
    icon: "chart",
    body: "Every design decision ties back to a business goal: calls, bookings or sales. Tracking goes in before launch, and we report on outcomes, not vanity metrics.",
    points: ["Conversion tracking built in", "KPIs agreed upfront", "Plain-English reports"],
  },
];

export const whyUs = [
  { title: "Customized Solutions", sub: "Built around your goals", icon: "puzzle" },
  { title: "Senior Expertise", sub: "Design, code & SEO in-house", icon: "spark" },
  { title: "Search-First Philosophy", sub: "SEO, GEO & AEO by default", icon: "search" },
  { title: "Client Partnership", sub: "One team, weekly updates", icon: "hands" },
];

export const strategies = [
  "Data-driven strategies",
  "Tailored growth plans",
  "SEO, GEO & AEO expertise",
  "Dedicated client support",
  "Clear performance reports",
  "Continuous optimization",
];

export const steps = [
  { title: "Research & Discovery", body: "Every project starts with research into your industry, audience and competitors, so the site is built for how your business actually sells.", photo: visuals["home-process-1-discovery"] },
  { title: "Strategy & Planning", body: "Sitemap, keyword and question research, and a content plan for search and AI answers.", photo: visuals["home-process-2-strategy"] },
  { title: "Design & Development", body: "High-fidelity designs for every screen, then a fast, accessible build with structured data.", photo: visuals["home-process-3-design"] },
  { title: "Testing & Optimization", body: "Speed, accessibility, SEO and cross-device QA before anything goes live.", photo: visuals["home-process-4-testing"] },
  { title: "Launch & Support", body: "Launch, indexing and tracking, followed by monthly reporting and improvements.", photo: visuals["home-process-5-launch"] },
];

// PLACEHOLDER numbers.
export const counters = [
  { value: "150+", label: "Projects Completed" },
  { value: "120+", label: "Clients Satisfied" },
  { value: "13", label: "Platforms We Build On" },
];

// PLACEHOLDER: sample portfolio tiles. Replace with real client work.
// PLACEHOLDER: sample portfolio items. Swap in real client projects (title, type, screenshot) before launch.
export const work = [
  { title: "Dental Clinic Website", category: "Web Design", photo: photos.dental },
  { title: "Law Firm Lead Engine", category: "Web Design", photo: photos.law },
  { title: "Restaurant Ordering Site", category: "E-commerce", photo: photos.restaurant },
  { title: "Dealership Inventory Site", category: "Web Development", photo: photos.car },
  { title: "Real Estate Listings Portal", category: "Web Development", photo: photos.realEstate },
  { title: "SaaS Analytics Dashboard", category: "UI / UX", photo: photos.dashboardDark },
  { title: "Brand Identity System", category: "Branding", photo: photos.brandingMockup },
  { title: "Mobile Booking App", category: "UI / UX", photo: photos.phoneApps },
  { title: "Local SEO Growth Campaign", category: "SEO & GEO", photo: photos.analytics },
  { title: "Agency Website Redesign", category: "Web Design", photo: photos.webDesign },
];

// PLACEHOLDER: sample case studies.
export const caseStudies = [
  { badge: "+180% Leads", sector: "Dental", title: "Filling a dental practice's calendar from local search.", photo: photos.dental },
  { badge: "Top 3 Rankings", sector: "Legal", title: "Owning competitive legal search terms in the metro area.", photo: photos.law },
  { badge: "2× Online Orders", sector: "Hospitality", title: "Launching direct online ordering for a family restaurant.", photo: photos.restaurant },
];

// PLACEHOLDER: sample prices for the Plans page module. Confirm before launch.
export const pricing = [
  {
    tab: "Web Design",
    plans: [
      { name: "Basic", price: "$299", note: "1-page website", features: ["Custom homepage (1 page)", "Mobile responsive", "Contact form", "Basic on-page SEO", "Google indexing"] },
      { name: "Essential", price: "$549", note: "Up to 3 pages", features: ["Custom design (3 pages)", "Mobile responsive", "Contact / quote form", "On-page SEO + sitemap", "Google Analytics"] },
      { name: "Advanced", price: "$999", note: "Up to 7 pages", featured: true, features: ["Custom design (5 to 7 pages)", "Schema markup + AEO FAQ", "Speed optimization", "Blog / CMS", "30 days support"] },
      { name: "Ultimate", price: "$1,799", note: "Up to 15 pages", features: ["Custom design (15 pages)", "Local SEO + GEO setup", "CRM integration", "Conversion tracking", "90 days support"] },
    ],
  },
  {
    tab: "E-commerce",
    plans: [
      { name: "Starter Store", price: "$999", note: "Up to 25 products", features: ["Shopify or WooCommerce", "Payment setup", "Product SEO", "Mobile responsive", "Training session"] },
      { name: "Growth Store", price: "$1,999", note: "Up to 100 products", featured: true, features: ["Custom theme", "Product schema", "Abandoned cart emails", "Reviews integration", "60 days support"] },
      { name: "Pro Store", price: "$3,499", note: "Unlimited products", features: ["Headless storefront", "Advanced filters", "Integrations", "Speed optimization", "90 days support"] },
      { name: "Enterprise", price: "Custom", note: "Quote-based", features: ["Custom scope", "Multi-store / B2B", "ERP integration", "Dedicated team", "SLA support"] },
    ],
  },
  {
    tab: "SEO, GEO & AEO",
    plans: [
      { name: "Local", price: "$399/mo", note: "One location", features: ["Google Business Profile", "Local citations", "On-page SEO", "Monthly report", "Review strategy"] },
      { name: "Growth", price: "$799/mo", note: "Up to 3 locations", featured: true, features: ["Technical SEO", "Schema + AEO content", "4 articles / month", "Link building", "AI visibility tracking"] },
      { name: "Authority", price: "$1,499/mo", note: "Competitive markets", features: ["Full technical audit", "8 articles / month", "Digital PR", "GEO optimization", "Bi-weekly calls"] },
      { name: "Custom", price: "Custom", note: "Quote-based", features: ["National / multi-site", "Custom strategy", "Content team", "Dedicated strategist", "Executive reporting"] },
    ],
  },
];

// PLACEHOLDER: sample testimonials to show the layout. Replace with real,
// attributable reviews before launch. Not emitted as Review schema.
export const testimonials = [
  { quote: "Our new site loads instantly and we started showing up for searches we never ranked for. Calls from the website doubled in the first quarter.", name: "Sample client", role: "Owner, dental practice" },
  { quote: "They explained every step, hit every deadline, and the site finally looks like the business we are. Leads now come in while we sleep.", name: "Sample client", role: "Managing partner, law firm" },
  { quote: "Clear pricing, no surprises, and real people answering the phone. The best agency experience we have had.", name: "Sample client", role: "Founder, home services" },
  { quote: "Our online orders went up within weeks. The site is simple to update and looks great on phones.", name: "Sample client", role: "Owner, restaurant" },
];

/** Extra copy for the home "vision" block (owner asked for more text, 2026-12-29). */
export const aboutMore = {
  paragraphs: [
    "Every project starts with research into your industry, your audience and your competitors, so the plan is built around how your business actually wins customers. From there one team handles design, development, SEO and launch, so nothing gets lost between agencies.",
    "We build on the platform that fits you, from WordPress, Shopify, Wix and Squarespace to Odoo and custom React or Next.js, and connect it to the CRM and tools you already use.",
  ],
  points: ["Research before design", "Mobile-first and fast to load", "Built for Google and AI answers", "You own your site and content"],
};

/** Question-and-answer content: powers the visible FAQ and FAQPage schema (AEO). */
export const faqs = [
  { q: "How much does a website cost with American Website Co?", a: "Most small-business websites cost between $299 and $1,799 depending on the number of pages and features. E-commerce stores start at $999, and custom builds such as web apps are quoted after a free discovery call." },
  { q: "How long does it take to build a website?", a: "A one-page site usually takes about one week. A typical 5 to 7 page business website takes 2 to 4 weeks from kickoff to launch, depending on how quickly content and feedback are ready." },
  { q: "What are SEO, GEO and AEO?", a: "SEO (search engine optimization) helps your site rank in Google and Bing. GEO (generative engine optimization) helps AI tools like ChatGPT, Gemini and Perplexity understand and cite your business. AEO (answer engine optimization) structures your content so it can be used as a direct answer in featured snippets, AI Overviews and voice search." },
  { q: "Will my website work on mobile phones?", a: "Yes. Every site we build is designed mobile-first and tested on phones, tablets and desktops before launch." },
  { q: "Do you offer website maintenance after launch?", a: "Yes. Our care plans cover hosting, security updates, backups, content edits and monthly performance reports." },
  { q: "Do I own my website?", a: "Yes. Once the project is paid, you own the design, the code, the content and the domain." },
];

/* ------------------------------------------------------------------ */
/* Website cost calculator (/website-calculator). Every figure below  */
/* is a PLACEHOLDER: set your real hourly rate, hours and offer before */
/* launch. Results are shown as estimates, never as a binding quote.   */
/* ------------------------------------------------------------------ */
export type CalcTypeId = "custom" | "standard";

export const calculator = {
  /** USD per hour of work. */
  hourlyRate: 45,
  /** New-client discount (0.15 = 15%). Set to 0 to hide the offer. */
  newClientDiscount: 0.15,
  /** Hours of work per week, used for the rough timeline. */
  hoursPerWeek: 20,
  types: [
    { id: "custom", title: "Custom Website", body: "A tailored design with advanced features and custom layouts.", hours: 60 },
    { id: "standard", title: "Standard Website", body: "A clean, fast site built on our proven layouts and features.", hours: 20 },
  ] as { id: CalcTypeId; title: string; body: string; hours: number }[],
  features: [
    { id: "ecommerce", label: "E-commerce", hours: 30 },
    { id: "blog", label: "Blog", hours: 8 },
    { id: "booking", label: "Online booking", hours: 10 },
    { id: "portal", label: "Client portal", hours: 30 },
    { id: "multilingual", label: "Multi-language", hours: 12 },
    { id: "crm", label: "CRM & live chat", hours: 8 },
    { id: "events", label: "Events & tickets", hours: 15 },
    { id: "courses", label: "Online courses", hours: 20 },
    { id: "locator", label: "Store locator", hours: 10 },
  ],
  pages: { min: 1, max: 30, initial: 8, included: 5, hoursPerExtraPage: { custom: 3, standard: 1.5 } as Record<CalcTypeId, number> },
  packs: [
    { id: "seo", label: "SEO, GEO & AEO pack", hours: 15 },
    { id: "copy", label: "Copywriting pack", hours: 15 },
    { id: "brand", label: "Logo & brand pack", hours: 12 },
  ],
  /** Approximate rates from USD. Update periodically. */
  currencies: [
    { code: "USD", rate: 1 },
    { code: "CAD", rate: 1.38 },
    { code: "GBP", rate: 0.78 },
    { code: "EUR", rate: 0.92 },
    { code: "AUD", rate: 1.52 },
  ],
  included: {
    custom: ["Sitemap", "{pages} page designs", "Wireframes", "Clickable prototype", "Custom design system", "Responsive layout", "On-page SEO & schema", "Testing & go-live", "Training"],
    standard: ["Sitemap", "{pages} page layouts", "Theme setup & styling", "Responsive layout", "On-page SEO & schema", "Testing & go-live", "Training"],
  } as Record<CalcTypeId, string[]>,
};


/* ------------------------------------------------------------------ */
/* About Us page (Module 2)                                            */
/* ------------------------------------------------------------------ */
export const about = {
  metaTitle: "About Us | US Web Design & Growth Agency",
  metaDescription:
    "Meet American Website Co: a US web design and growth agency building fast, search-ready websites that bring small and growing businesses more calls, bookings and sales.",
  titleBefore: "Helping American businesses",
  titleAccent: "stand out",
  titleAfter: "online.",
  lead: "American Website Co is a US web design and growth agency. We believe a website should do more for your business: more calls, more bookings and more sales.",
  photo: visuals["about-hero"],
  statement:
    "We started American Website Co for one reason: too many good businesses were losing customers to slow, forgettable websites. We fix that with fast, search-ready sites built around the one action you want every visitor to take.",
  pillars: [
    {
      title: "Our mission",
      body: "Give every small and growing business a website that works as hard as they do: easy to find on Google and AI assistants, fast on every phone, and clear about why customers should pick them.",
    },
    {
      title: "Our vision",
      body: "A web where local and independent businesses compete on equal footing with big brands, because great design, clean code and smart search strategy are no longer out of reach.",
    },
    {
      title: "Our approach",
      body: "One senior team covering strategy, design, development and SEO. We agree goals upfront, share progress every week and measure success in leads and revenue, not page views.",
    },
  ],
  storyPhoto: visuals["about-growth"],
  story: [
    "Every project starts with research into your industry, audience and competitors, not a template. We learn who you serve, what they search for and what makes them pick up the phone, then design the shortest path from first click to booked job.",
    "Behind the design sits a modern, fast codebase with structured data, clean URLs and content written to answer real questions. That is what helps your site rank in Google, appear in AI Overviews and get cited by assistants like ChatGPT and Perplexity.",
    "After launch we stay on: monitoring speed, rankings and conversions, and improving the site as your business and the search landscape change.",
  ],
  tools: ["WordPress", "WooCommerce", "Shopify", "Wix", "Squarespace", "Odoo", "React", "Next.js", "HubSpot", "Zoho", "Salesforce", "WhatsApp Business"],
  cta: { before: "Do you have a project", accent: "you'd like to discuss?", link: "Let's talk" },
};
