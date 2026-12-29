import { photos, work, type MenuGroup } from "./site";
import { cmsPages, wix, squarespace, wordpress, webflow, odoo, shopify, woocommerce, magento, bigcommerce } from "./services-cms";
import { customPages } from "./services-custom";
import { aiPages } from "./services-ai";
import { crmPages } from "./services-crm";

/* ------------------------------------------------------------------ */
/* Service pages. The site sells Website + SEO + SMM bundles.           */
/*   Template 1 (a) -> Custom websites (services-custom.ts)              */
/*   Template 2 (b) -> CMS websites (services-cms.ts)                    */
/*   Template 3 (c) -> SEO, GEO & AEO, Social Media Marketing and        */
/*                     AI Solutions (services-ai.ts) and CRM & ERP       */
/*                     Integrations (services-crm.ts)                    */
/* Numbers on these pages describe deliverables, not client results.   */
/* ------------------------------------------------------------------ */

type Faq = { q: string; a: string };
type Base = {
  slug: string;
  name: string;
  /** Short label for menus (defaults to name). */
  menu?: string;
  metaTitle: string;
  metaDescription: string;
  h1: { before: string; accent: string; after?: string };
  lead: string;
  heroPhoto: string;
  faqs: Faq[];
  cta: { before: string; accent: string };
};

export type ServiceA = Base & {
  template: "a";
  introTitle: string;
  subServices: { title: string; body: string; icon: string }[];
  bandPhoto: string;
  bandTitle: { before: string; accent: string };
  solutionsTitle: { before: string; accent: string };
  solutionsBody: string[];
  capabilities: string[];
  facts: { value: string; label: string }[];
};

export type ServiceB = Base & {
  template: "b";
  platformsTitle: { before: string; accent: string };
  platforms: { title: string; body: string; icon: string }[];
  approachTitle: string;
  approachBody: string[];
  offerings: string[];
  processPhoto: string;
  process: { title: string; accent: string; body: string }[];
  expertise: { title: string; accent: string; body: string[]; photo: string };
  faqPhoto: string;
};

export type ServiceC = Base & {
  template: "c";
  intro: { before: string; accent: string; after: string; sub: string; body: string; photo: string };
  facts: { value: string; label: string; wide?: boolean }[];
  featuresTitle: string;
  featuresSub: string;
  featuresBody: string;
  features: { title: string; body: string; icon: string }[];
  ctaCard: { title: string; body: string; photo: string };
  blueprint: { before: string; accent: string; after: string; body: string; steps: { tab: string; title: string; body: string; photo: string }[] };
  why: { title: string; accent: string; body: string }[];
};

export type ServicePage = ServiceA | ServiceB | ServiceC;

export const seo: ServiceC = {
  template: "c",
  slug: "seo",
  name: "SEO, GEO & AEO",
  metaTitle: "SEO, GEO & AEO Services | Rank on Google and AI Search",
  metaDescription:
    "SEO, GEO and AEO services that help US businesses rank on Google, appear in AI Overviews and get cited by ChatGPT, Gemini and Perplexity.",
  h1: { before: "SEO, GEO", accent: "& AEO" },
  lead: "Rank higher on Google, show up in AI Overviews and get recommended by assistants like ChatGPT and Perplexity.",
  heroPhoto: photos.analytics,
  intro: {
    before: "Be found",
    accent: "everywhere",
    after: "people search.",
    sub: "Google, Maps, AI Overviews and AI assistants.",
    body: "Search has changed. Customers still use Google, but more and more of them ask AI assistants for recommendations. Our SEO, GEO and AEO service makes your business easy to find and easy to cite in both: a technically sound website, content that answers real questions, structured data that machines understand and a strong local presence. We track what matters, so you can see rankings, visibility and enquiries grow month by month.",
    photo: photos.laptopStats,
  },
  facts: [
    { value: "3 search surfaces", label: "Google results, Google Maps and AI assistants, covered by one strategy.", wide: true },
    { value: "30 days", label: "To complete your full technical audit and fixes." },
    { value: "Monthly", label: "Plain-English reports on rankings, traffic and leads." },
    { value: "100% white-hat", label: "No shortcuts that risk penalties, only methods Google recommends.", wide: true },
  ],
  featuresTitle: "Rank higher. Get cited. Win more customers.",
  featuresSub: "Search optimization built for Google and AI",
  featuresBody: "Each part of the service builds on the others: a fast, crawlable site, content that answers questions directly and signals that prove you are a trusted local business.",
  features: [
    { title: "Technical SEO", body: "Site speed, crawlability, indexing, clean URLs and Core Web Vitals fixed so search engines can read every page.", icon: "gauge" },
    { title: "Local SEO", body: "Google Business Profile, citations and reviews strategy so you show up in the map pack where nearby customers look.", icon: "map" },
    { title: "Generative Engine Optimization", body: "Content and entity signals that help ChatGPT, Gemini and Perplexity understand, trust and recommend your business.", icon: "sparkle" },
    { title: "Answer Engine Optimization", body: "Question-led content and FAQ structure that wins featured snippets, AI Overviews and voice search answers.", icon: "chat" },
    { title: "Schema & Structured Data", body: "Organization, service, review and FAQ markup that gives search engines and AI the facts about your business.", icon: "code" },
    { title: "Content & Link Building", body: "Helpful articles and genuine local links that build authority without risky shortcuts.", icon: "link" },
  ],
  ctaCard: {
    title: "Ready to own your local search results?",
    body: "Get a free visibility check showing where you rank on Google today, how AI assistants describe your business and the quickest wins to fix first.",
    photo: photos.dashboardDark,
  },
  blueprint: {
    before: "Our",
    accent: "roadmap",
    after: "to higher rankings",
    body: "SEO works best as a steady, measurable process. Here is how we take you from audit to compounding growth, with clear milestones at every stage.",
    steps: [
      { tab: "Audit & Research", title: "Audit & research", body: "We research your industry, audience and competitors, audit your site and how AI assistants describe you, then find the keywords and questions that bring customers.", photo: photos.analytics },
      { tab: "Technical Fixes", title: "Technical fixes", body: "We fix speed, indexing, broken links and structured data so every important page can be crawled, understood and ranked.", photo: photos.code },
      { tab: "Content & GEO", title: "Content & GEO", body: "We improve key pages and publish question-led content that answers what your customers ask, in a format AI tools can cite.", photo: photos.wireframe },
      { tab: "Local & Authority", title: "Local & authority", body: "We optimize your Google Business Profile, build consistent citations and earn genuine links that prove you are trusted locally.", photo: photos.meetingLaptop },
      { tab: "Report & Improve", title: "Report & improve", body: "Every month you get a clear report on rankings, AI visibility, traffic and leads, plus the next priorities.", photo: photos.sofaAnalytics },
    ],
  },
  why: [
    { title: "Built for", accent: "AI search, too", body: "Most agencies still only optimize for blue links. We optimize for AI Overviews and assistants from day one." },
    { title: "Clear reports,", accent: "no jargon", body: "You see rankings, visibility and enquiries in plain English, with what we did and what comes next." },
    { title: "Fixed monthly scope,", accent: "no lock-in", body: "You know exactly what is included each month and can pause or change plans when your needs change." },
  ],
  faqs: [
    { q: "What is the difference between SEO, GEO and AEO?", a: "SEO helps your site rank in Google and Bing. GEO (generative engine optimization) helps AI tools like ChatGPT, Gemini and Perplexity understand and cite your business. AEO (answer engine optimization) structures content so it can be used as a direct answer in featured snippets, AI Overviews and voice search." },
    { q: "How long does SEO take to work?", a: "Technical fixes can help within weeks, while competitive rankings usually build over three to six months. We report progress monthly so you can see momentum early." },
    { q: "Do you guarantee first-page rankings?", a: "No honest agency can guarantee rankings, because search engines control the results. We commit to proven methods, clear reporting and steady improvement." },
    { q: "Do you help with Google Business Profile?", a: "Yes. Local SEO includes optimizing your profile, categories, photos and posts, plus a strategy for earning more genuine reviews." },
    { q: "Can you optimize a website you did not build?", a: "Yes. We can audit and improve any website, and we will tell you honestly if a rebuild would deliver better results." },
  ],
  cta: { before: "Ready to be found on", accent: "Google and AI?" },
};


export const socialMedia: ServiceC = {
  template: "c",
  slug: "social-media-marketing",
  name: "Social Media Marketing",
  metaTitle: "Social Media Marketing Services for US Businesses",
  metaDescription:
    "Social media management, content creation and paid social ads on Facebook, Instagram, LinkedIn and TikTok. American Website Co turns followers into enquiries for US businesses.",
  h1: { before: "Social Media", accent: "Marketing" },
  lead: "Content, community and paid social campaigns that keep your brand in front of the right people and send them to your website ready to buy.",
  heroPhoto: photos.presentation,
  intro: {
    before: "Show up where your",
    accent: "customers scroll",
    after: "every day.",
    sub: "Facebook, Instagram, LinkedIn, TikTok and YouTube.",
    body: "Most buyers check a business on social media before they call. We plan a content calendar around your services and seasons, create posts, reels and stories in your brand style, reply to comments and messages, and run targeted ads that send traffic to the right page of your website. Because we also build and optimize your site, every post and ad lands on a page designed to convert, and you can see exactly which channels bring enquiries.",
    photo: photos.sofaAnalytics,
  },
  facts: [
    { value: "5 platforms", label: "Facebook, Instagram, LinkedIn, TikTok and YouTube, managed from one plan.", wide: true },
    { value: "Monthly", label: "Content calendar you approve before anything is posted." },
    { value: "Weekly", label: "Ad optimization of audiences, budgets and creative." },
    { value: "1 report", label: "Reach, engagement, clicks and leads from every channel, in plain English.", wide: true },
  ],
  featuresTitle: "Grow your audience. Start conversations. Win customers.",
  featuresSub: "Social media that supports your website and SEO",
  featuresBody: "Organic content builds trust, paid social reaches new buyers and your website turns that attention into enquiries. We run all three as one system.",
  features: [
    { title: "Social Media Strategy", body: "Audience research, platform choice, content pillars and goals tied to leads and sales, not vanity metrics.", icon: "target" },
    { title: "Content Creation", body: "Branded graphics, carousels, short videos and captions written for each platform and your customers.", icon: "image" },
    { title: "Community Management", body: "Timely replies to comments, messages and reviews, so every question becomes a conversation.", icon: "chat" },
    { title: "Paid Social Ads", body: "Meta, LinkedIn and TikTok campaigns with clear budgets, sharp targeting and retargeting of website visitors.", icon: "megaphone" },
    { title: "Profile Optimization", body: "Bios, links, highlights and business details set up so profiles look professional and send people to your site.", icon: "users" },
    { title: "Analytics & Reporting", body: "Tracking from post to page to enquiry, with monthly reports and recommendations.", icon: "chart" },
  ],
  ctaCard: {
    title: "Ready to make social media bring in leads?",
    body: "Get a free review of your profiles and a 30-day content and ads plan built around your services and budget.",
    photo: photos.presenter,
  },
  blueprint: {
    before: "Our",
    accent: "playbook",
    after: "for social growth",
    body: "A clear monthly rhythm, from planning to reporting, so your social channels stay active, on brand and focused on results.",
    steps: [
      { tab: "Audit & Strategy", title: "Audit & strategy", body: "We research your industry, audience and competitors, review your profiles, then set goals, platforms and content pillars.", photo: photos.whiteboard },
      { tab: "Content Calendar", title: "Content calendar", body: "Each month you get a calendar of posts, reels and stories to approve before anything goes live.", photo: photos.stickyPlanning },
      { tab: "Create & Publish", title: "Create & publish", body: "We design, write and schedule content in your brand style, then engage with your community every day.", photo: photos.brandingMockup },
      { tab: "Ads & Retargeting", title: "Ads & retargeting", body: "We launch paid campaigns to reach new buyers and bring back website visitors who did not enquire yet.", photo: photos.laptopStats },
      { tab: "Report & Improve", title: "Report & improve", body: "Monthly reports show reach, engagement, clicks and leads, plus what we will change next month.", photo: photos.highFive },
    ],
  },
  why: [
    { title: "Social, SEO and website", accent: "under one roof", body: "Posts and ads land on pages we built and optimized, so attention turns into enquiries instead of bounces." },
    { title: "You approve", accent: "every post", body: "Nothing goes live without your sign-off, and your brand voice stays consistent everywhere." },
    { title: "Month-to-month,", accent: "no lock-in", body: "No long contracts and you keep full ownership of your pages, ad accounts and content." },
  ],
  faqs: [
    { q: "Which social media platforms should my business be on?", a: "Most local and service businesses do best on Facebook and Instagram, B2B companies on LinkedIn, and brands targeting younger buyers on TikTok. We recommend platforms after reviewing your customers and goals." },
    { q: "How many posts do you create each month?", a: "It depends on your plan. A typical plan covers several posts per week per platform plus stories, and you approve a content calendar before anything is published." },
    { q: "Do you run paid social ads too?", a: "Yes. We manage Meta (Facebook and Instagram), LinkedIn and TikTok ads, including creative, targeting, budgets and retargeting of your website visitors. Ad spend is paid directly to the platforms." },
    { q: "How does social media help my SEO and website?", a: "Social media drives visits, branded searches and mentions that support your SEO, and it gives AI assistants more signals about your business. Sending that traffic to well-built pages turns it into enquiries." },
    { q: "Do I need a long contract?", a: "No. Social media plans are month to month, and you keep ownership of your accounts, content and data." },
  ],
  cta: { before: "Ready to grow on", accent: "social media?" },
};

export const servicePages: ServicePage[] = [...cmsPages, ...customPages, ...aiPages, ...crmPages, seo, socialMedia];

/**
 * Services menu, footer and overview are built from these groups. `category` is the
 * slug of the group's Template D category page; `column` stacks groups in the mega menu.
 */
export const serviceGroups = [
  { id: "cms", title: "Websites", category: "website-design", column: 0, form: "CMS website", blurb: "Easy-to-manage websites on the platform that suits your business.", pages: [wix, squarespace, wordpress, webflow, odoo] },
  { id: "stores", title: "Online Stores", category: "ecommerce-development", column: 0, form: "CMS website", blurb: "Fast product pages and smooth checkout.", pages: [shopify, woocommerce, magento, bigcommerce] },
  { id: "custom", title: "Custom Websites", category: "custom-web-development", column: 1, form: "Custom website", blurb: "Fast, fully custom websites and web apps built with modern frameworks.", pages: customPages },
  { id: "ai", title: "AI Solutions", category: "ai-solutions", column: 2, form: "AI solutions", blurb: "Chatbots, voice and WhatsApp agents that qualify leads and book appointments, plus automation.", pages: aiPages },
  { id: "crm", title: "CRM & ERP Integrations", category: "crm-erp-integration", column: 3, form: "CRM / ERP integration", blurb: "Odoo, HubSpot, Zoho and Salesforce set up and connected to your website.", pages: crmPages },
  { id: "seo", title: "SEO", category: null, column: 4, form: "SEO, GEO & AEO", blurb: "Rank on Google, Google Maps and AI assistants like ChatGPT.", pages: [seo] },
  { id: "smm", title: "Social Media Marketing", category: null, column: 4, form: "Social media marketing", blurb: "Content, community and paid social that sends buyers to your website.", pages: [socialMedia] },
] as const;

/** Group (menu column) a service page belongs to. */
export const groupOf = (slug: string) => serviceGroups.find((g) => g.pages.some((p) => p.slug === slug));

/** Contact-form option preselected on each service page. */
export const formOptionBySlug: Record<string, string> = Object.fromEntries(
  serviceGroups.flatMap((g) => g.pages.map((p) => [p.slug, g.form])),
);

/** Short menu label for a service page. */
export const menuLabel = (svc: ServicePage) => svc.menu ?? svc.name;

/** Services mega menu and footer columns (labels and links only, safe to send to the browser). */
export const serviceMenu: MenuGroup[] = serviceGroups.map((g) => ({
  title: g.title,
  href: g.category ? `/services/${g.category}` : `/services/${g.pages[0].slug}`,
  column: g.column,
  blurb: g.blurb,
  items: g.pages.map((p) => ({ label: menuLabel(p), href: `/services/${p.slug}` })),
}));

/** Website + SEO + SMM bundle, shown on every service page and the Services overview. */
export const bundle = {
  title: { before: "Website + SEO + Social,", accent: "one plan" },
  lead: "Most businesses juggle a web designer, an SEO agency and a social media freelancer. We bundle all three, so your website, rankings and social channels work together and you have one team to call.",
  parts: [
    { title: "Website", body: "Built on the CMS or custom stack that fits you, mobile-first and fast.", icon: "layers" },
    { title: "SEO, GEO & AEO", body: "Found on Google, Google Maps and AI assistants from launch day.", icon: "search" },
    { title: "Social Media", body: "Content, community and ads that send buyers to your new site.", icon: "megaphone" },
  ],
};

/** Sample projects shown on Template 2 pages (same PLACEHOLDER items as the homepage Work section). */
export const portfolio = work;

export const servicesIndex = {
  metaTitle: "Services | CMS & Custom Websites, SEO and Social Media",
  metaDescription:
    "Website + SEO + social media bundles for US businesses: Shopify, WordPress, Wix, Squarespace and custom React or Next.js websites, plus SEO, GEO, AEO and social media marketing.",
  h1: { before: "Website, SEO and social,", accent: "bundled" },
  lead: "Choose the platform for your website, then add SEO and social media marketing in one plan, from one team. Pick a service to see exactly what is included.",
};
