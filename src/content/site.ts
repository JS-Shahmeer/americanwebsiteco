/**
 * Single source of truth for brand + homepage content.
 *
 * NOTE: Items marked `// PLACEHOLDER` are sample content written to show the
 * layout. Replace them with real, verifiable facts before launch. Do not ship
 * invented stats, client names or reviews — search engines and AI answer
 * engines penalize (and quote) unverifiable claims.
 */

export const site = {
  name: "American Website Co",
  legalName: "American Website Co", // PLACEHOLDER: registered company name
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://americanwebsiteco.com",
  tagline: "Websites that get found, get chosen, and grow your business.",
  description:
    "American Website Co is a US web design and development agency building fast, search-ready websites for small and growing businesses. We combine SEO, answer-engine optimization and conversion-focused design.",
  phone: "+1 (000) 000-0000", // PLACEHOLDER
  phoneHref: "tel:+10000000000", // PLACEHOLDER
  email: "hello@americanwebsiteco.com", // PLACEHOLDER
  address: {
    locality: "United States", // PLACEHOLDER: city
    region: "",
    country: "US",
  },
  hours: "Mon to Fri, 9:00 AM to 6:00 PM ET", // PLACEHOLDER
  social: {
    // PLACEHOLDER: add real profile URLs, they feed schema.org `sameAs`
    linkedin: "",
    instagram: "",
    facebook: "",
  },
} as const;

export type NavItem = { label: string; href: string; children?: NavItem[] };

/** Information architecture, modelled on the reference site's page set. */
export const nav: NavItem[] = [
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Website Design", href: "/services/web-design" },
      { label: "Web Development", href: "/services/web-development" },
      { label: "SEO, GEO & AEO", href: "/services/seo" },
      { label: "Graphic Design & Branding", href: "/services/graphic-design" },
      { label: "Digital Marketing", href: "/services/marketing" },
      { label: "AI Solutions", href: "/services/ai-solutions" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Dental", href: "/industries/dental" },
      { label: "Law Firms", href: "/industries/law-firms" },
      { label: "Restaurants", href: "/industries/restaurants" },
      { label: "Automotive", href: "/industries/automotive" },
      { label: "Real Estate", href: "/industries/real-estate" },
    ],
  },
  { label: "Plans", href: "/plans" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const hero = {
  eyebrow: "Web design & growth agency, USA",
  title: ["Websites built to", "rank, convert", "and grow."],
  lead: "We design and develop fast, search-ready websites that show up on Google, get cited by AI assistants, and turn visitors into customers.",
  primary: { label: "Start a project", href: "#contact" },
  secondary: { label: "See our work", href: "#work" },
};

/** Included in every build. (Swap for review-platform badges once you have real ratings.) */
export const trustBadges = ["Mobile-first", "Schema markup", "Core Web Vitals", "Analytics", "AI-crawler ready"];

// PLACEHOLDER numbers: replace with real, verifiable figures.
export const stats = [
  { value: "150+", label: "Websites launched" },
  { value: "3.2×", label: "Average lift in organic traffic" },
  { value: "98%", label: "Client retention" },
  { value: "<1s", label: "Target load time (LCP)" },
];

export const capabilities = [
  "Web Design",
  "Development",
  "SEO",
  "GEO",
  "AEO",
  "Branding",
  "E-commerce",
  "UI / UX",
  "Content",
  "AI Automation",
];

export const services = [
  {
    slug: "web-design",
    title: "Website Design",
    body: "Custom, mobile-first designs shaped around your customers and the action you want them to take.",
    icon: "layout",
  },
  {
    slug: "web-development",
    title: "Web Development",
    body: "Next.js and headless builds that load in under a second and score green on Core Web Vitals.",
    icon: "code",
  },
  {
    slug: "seo",
    title: "SEO, GEO & AEO",
    body: "Technical SEO, structured data and answer-ready content so you appear in Google, AI Overviews and chat assistants.",
    icon: "search",
  },
  {
    slug: "graphic-design",
    title: "Branding & Graphic Design",
    body: "Logos, identity systems and visual assets that make a small business look established.",
    icon: "pen",
  },
  {
    slug: "marketing",
    title: "Digital Marketing",
    body: "Local SEO, paid search and email campaigns measured against leads and revenue, not vanity metrics.",
    icon: "megaphone",
  },
  {
    slug: "ai-solutions",
    title: "AI Solutions",
    body: "Chat assistants, lead qualification and workflow automation wired into your website and CRM.",
    icon: "spark",
  },
] as const;

export const whyUs = [
  {
    title: "Built for search from day one",
    body: "Clean semantic HTML, schema markup, fast hosting and an llms.txt file are part of every build, not an upsell.",
  },
  {
    title: "Senior team, one point of contact",
    body: "You work directly with the people designing and coding your site, with weekly updates and no hand-offs.",
  },
  {
    title: "Transparent, fixed pricing",
    body: "Clear plans with published prices. You know what you get and what it costs before we start.",
  },
  {
    title: "Long-term partnership",
    body: "Care plans for updates, security and growth after launch, so your site keeps improving.",
  },
];

export const steps = [
  { title: "Discovery", body: "A free call to understand your business, customers, competitors and goals." },
  { title: "Strategy", body: "Sitemap, keyword and question research, and a content plan for search and AI answers." },
  { title: "Design", body: "Wireframes and high-fidelity designs for mobile and desktop, refined with your feedback." },
  { title: "Development", body: "A fast, accessible build with structured data, analytics and conversion tracking." },
  { title: "Launch & Grow", body: "QA, launch, indexing, then monthly reporting and improvements." },
];

// PLACEHOLDER: sample project tiles. Replace with real client work.
export const work = [
  { title: "Dental clinic website", category: "Healthcare", hue: 214 },
  { title: "Law firm lead engine", category: "Legal", hue: 350 },
  { title: "Restaurant ordering site", category: "Hospitality", hue: 28 },
  { title: "Dealership inventory site", category: "Automotive", hue: 199 },
  { title: "Real estate listings portal", category: "Real Estate", hue: 160 },
  { title: "SaaS marketing site", category: "Technology", hue: 262 },
];

// PLACEHOLDER: sample prices. Confirm before launch.
export const plans = [
  {
    name: "Starter",
    price: "$499",
    blurb: "A polished one-page site to get a new business online.",
    features: ["1-page responsive site", "Basic on-page SEO", "Contact form", "Google Business setup"],
  },
  {
    name: "Business",
    price: "$1,499",
    blurb: "The full small-business website most clients choose.",
    features: ["Up to 8 pages", "Technical SEO + schema", "AEO-ready FAQ content", "Analytics & tracking", "30 days support"],
    featured: true,
  },
  {
    name: "Growth",
    price: "$2,999",
    blurb: "For businesses competing hard on search and leads.",
    features: ["Up to 20 pages", "Local SEO + GEO setup", "Blog & CMS", "CRM integration", "90 days support"],
  },
  {
    name: "Custom",
    price: "Let's talk",
    blurb: "E-commerce, web apps and multi-location brands.",
    features: ["Custom scope", "Headless / e-commerce", "AI integrations", "Dedicated team"],
  },
];

// PLACEHOLDER: sample testimonials to show the layout. Replace with real,
// attributable reviews before launch. Not emitted as Review schema.
export const testimonials = [
  {
    quote:
      "Our new site loads instantly and we started showing up for searches we never ranked for. Calls from the website doubled in the first quarter.",
    name: "Sample client",
    role: "Owner, local dental practice",
  },
  {
    quote:
      "They explained every step, hit every deadline, and the site finally looks like the business we are. Leads now come in while we sleep.",
    name: "Sample client",
    role: "Managing partner, law firm",
  },
  {
    quote:
      "Clear pricing, no surprises, and real people answering the phone. The best agency experience we have had.",
    name: "Sample client",
    role: "Founder, home services company",
  },
];

/** Question-and-answer content: powers the visible FAQ and FAQPage schema (AEO). */
export const faqs = [
  {
    q: "How much does a website cost with American Website Co?",
    a: "Most small-business websites cost between $499 and $2,999 depending on the number of pages and features. Custom builds such as e-commerce or web apps are quoted after a free discovery call.",
  },
  {
    q: "How long does it take to build a website?",
    a: "A one-page site usually takes about one week. A typical 5 to 8 page business website takes 2 to 4 weeks from kickoff to launch, depending on how quickly content and feedback are ready.",
  },
  {
    q: "What are SEO, GEO and AEO?",
    a: "SEO (search engine optimization) helps your site rank in Google and Bing. GEO (generative engine optimization) helps AI tools like ChatGPT, Gemini and Perplexity understand and cite your business. AEO (answer engine optimization) structures your content so it can be used as a direct answer in featured snippets, AI Overviews and voice search.",
  },
  {
    q: "Will my website work on mobile phones?",
    a: "Yes. Every site we build is designed mobile-first and tested on phones, tablets and desktops before launch.",
  },
  {
    q: "Do you offer website maintenance after launch?",
    a: "Yes. Our care plans cover hosting, security updates, backups, content edits and monthly performance reports.",
  },
  {
    q: "Do I own my website?",
    a: "Yes. Once the project is paid, you own the design, the code, the content and the domain.",
  },
];
