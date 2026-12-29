import { visuals } from "./visuals";
import { serviceGroups, type ServicePage } from "./services";
import { customTiers, storeTiers, websiteTiers, type Tier } from "./service-layouts";

/* ------------------------------------------------------------------ */
/* Template D category pages (Figma "Services – Redesign", light mix).  */
/* One page per Services menu group; each lists that group's services. */
/* Comparison dots are our general guidance (1-3), not benchmarks.     */
/* ------------------------------------------------------------------ */

export type Compare = { platforms: string[]; bestFor: string[]; rows: { label: string; dots: number[]; notes?: string[] }[] };
export type CardStyle = "platform" | "custom" | "ai" | "crm";

export type Category = {
  slug: string;
  /** Menu group id in serviceGroups. */
  group: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: { before: string; accent: string };
  lead: string;
  bullets: string[];
  includes: string[];
  photo: string;
  cards: { style: CardStyle; title: { before: string; accent?: string }; sub: string };
  compare: Compare & { title: { before: string; accent: string }; sub: string };
  tiers: { title: { before: string; accent: string }; sub: string; items: Tier[] };
  faqs: { q: string; a: string }[];
  cta: { before: string; accent: string };
};

export const categories: Category[] = [
  {
    slug: "website-design",
    group: "cms",
    name: "Website Design",
    metaTitle: "Website Design Services on Wix, Squarespace, WordPress & Webflow",
    metaDescription:
      "Website design for US small businesses on Wix, Squarespace, WordPress, Webflow and Odoo. Mobile-first sites built to rank and convert, from $299, with SEO and social media in one plan.",
    h1: { before: "Websites built to", accent: "bring customers" },
    lead: "Easy-to-manage websites on the platform that suits your business, designed mobile-first, set up for SEO from launch day and simple for your team to edit.",
    bullets: ["Websites from $299", "Fixed, itemised quotes", "You own your site"],
    includes: ["Mobile-first design, built to load fast", "SEO, GEO & AEO basics from launch day", "Contact forms and analytics set up", "Training so your team can edit pages", "One dedicated contact, weekly updates"],
    photo: visuals["services-category-websites"],
    cards: { style: "platform", title: { before: "Choose your", accent: "platform" }, sub: "Every platform we build on, with who it suits best. Not sure? We'll recommend one on a free call." },
    compare: {
      title: { before: "Which platform is", accent: "right for me?" },
      sub: "Most owners can't tell Wix from WordPress. Here's the short version.",
      platforms: ["Wix", "Squarespace", "WordPress", "Webflow", "Odoo"],
      bestFor: ["Local service businesses", "Creatives, bookings", "Content-heavy sites, blogs", "Marketing teams", "Businesses already on Odoo"],
      rows: [
        { label: "Easy to edit yourself", dots: [3, 3, 2, 2, 2] },
        { label: "Design freedom", dots: [2, 2, 2, 3, 2] },
        { label: "Blogging and content", dots: [2, 2, 3, 3, 2] },
        { label: "Built-in business tools", dots: [1, 1, 1, 1, 3], notes: ["", "", "", "", "CRM, inventory, invoicing"] },
      ],
    },
    tiers: { title: { before: "Website", accent: "packages" }, sub: "Fixed, itemised quotes. Exact price after a 15-minute call.", items: websiteTiers("Customised theme", "$299") },
    faqs: [
      { q: "Which website platform should I choose?", a: "Wix and Squarespace suit owners who want to edit pages themselves with little upkeep, WordPress suits content-heavy sites, Webflow suits design-led marketing teams and Odoo suits businesses that run their operations in Odoo. We recommend one after a short call about how you sell." },
      { q: "How much does a website cost?", a: "Websites on Wix, Squarespace and WordPress start from $299 for a customised theme. Custom designs and larger sites are quoted after a 15-minute call, with a fixed, itemised price." },
      { q: "How long does a new website take?", a: "Most small business websites launch in two to four weeks, depending on the number of pages and how quickly content is approved." },
      { q: "Can I update the website myself?", a: "Yes. Every site comes with training and is set up so your team can edit text, images and pages without a developer." },
    ],
    cta: { before: "Ready for a website that", accent: "brings customers?" },
  },
  {
    slug: "ecommerce-development",
    group: "stores",
    name: "Ecommerce Development",
    metaTitle: "Ecommerce Development on Shopify, WooCommerce, Magento & BigCommerce",
    metaDescription:
      "Ecommerce development for US businesses on Shopify, WooCommerce, Magento and BigCommerce. Fast product pages, smooth checkout and SEO from launch, from $999.",
    h1: { before: "Online stores", accent: "that sell" },
    lead: "Fast product pages, smooth checkout and stores built to rank, on the ecommerce platform that fits your catalog, team and growth plans.",
    bullets: ["Online stores from $999", "SEO-safe migrations", "You own your store"],
    includes: ["Mobile-first theme, built to load fast", "Product, collection and checkout setup", "Payments, shipping and taxes configured", "Product schema and SEO from launch day", "Training and launch support"],
    photo: visuals["services-category-online-stores"],
    cards: { style: "platform", title: { before: "Choose your", accent: "store platform" }, sub: "Fast product pages and smooth checkout on every platform." },
    compare: {
      title: { before: "Which store platform", accent: "fits you?" },
      sub: "The short version. On a free call we'll match it to your catalog and team.",
      platforms: ["Shopify", "WooCommerce", "Magento", "BigCommerce"],
      bestFor: ["Most new stores", "Stores with lots of content", "Large catalogs and B2B", "Multi-channel selling"],
      rows: [
        { label: "Easy to run day to day", dots: [3, 2, 1, 3] },
        { label: "Large catalogs", dots: [2, 2, 3, 3] },
        { label: "B2B and wholesale", dots: [2, 2, 3, 3] },
        { label: "Hosting handled for you", dots: [3, 1, 1, 3], notes: ["", "", "unless on Adobe Commerce Cloud", ""] },
      ],
    },
    tiers: { title: { before: "Store", accent: "packages" }, sub: "Fixed, itemised quotes. Exact price after a 15-minute call.", items: storeTiers("$999") },
    faqs: [
      { q: "Which ecommerce platform is best for a small business?", a: "Shopify suits most new stores because hosting, security and checkout are handled for you. WooCommerce suits stores that publish a lot of content, Magento suits large or B2B catalogs and BigCommerce suits multi-channel sellers who want built-in B2B features." },
      { q: "Can you move my store without losing Google rankings?", a: "Yes. We migrate products, customers, orders and URLs and set up redirects, so your rankings and links carry over to the new store." },
      { q: "How much does an online store cost?", a: "Stores on Shopify, WooCommerce and BigCommerce start from $999 for a customised theme with up to 50 products. Custom themes, migrations and Magento builds are quoted after a short call." },
    ],
    cta: { before: "Ready to launch your", accent: "online store?" },
  },
  {
    slug: "custom-web-development",
    group: "custom",
    name: "Custom Web Development",
    metaTitle: "Custom Web Development: React, Next.js, Vue, Node.js & Laravel",
    metaDescription:
      "Custom web development for US businesses: fast Next.js marketing sites, React portals and dashboards, Node.js integrations and Laravel business apps, with code you own.",
    h1: { before: "Custom builds for what", accent: "templates can't do" },
    lead: "Fast marketing sites, customer portals, dashboards and business apps, built with modern frameworks and handed over with code you own.",
    bullets: ["Fixed quote after a 15-min call", "100% code ownership", "Built to rank and load fast"],
    includes: ["Custom design, server-rendered for speed", "Technical SEO and schema built in", "Secure logins, roles and integrations", "Tests and code reviews on every release", "Your repository, your hosting accounts"],
    photo: visuals["services-category-custom-builds"],
    cards: { style: "custom", title: { before: "Named by", accent: "what you get" }, sub: "Pick the outcome you need. The tech is in the tags." },
    compare: {
      title: { before: "Which framework", accent: "fits the job?" },
      sub: "We choose the stack for your project, not the other way round.",
      platforms: ["React", "Next.js", "Vue.js", "Node.js", "Laravel"],
      bestFor: ["Portals and dashboards", "Fast, SEO-led sites", "Interactive front ends", "APIs and real-time", "Business apps and admin"],
      rows: [
        { label: "Public marketing sites", dots: [2, 3, 2, 1, 2] },
        { label: "Apps with logins", dots: [3, 3, 2, 3, 3] },
        { label: "APIs and integrations", dots: [1, 2, 1, 3, 3] },
      ],
    },
    tiers: { title: { before: "Build", accent: "options" }, sub: "Every custom build gets a fixed quote after a 15-minute call.", items: customTiers },
    faqs: [
      { q: "When do I need a custom website instead of a CMS?", a: "Choose custom when you need logins, dashboards, bookings, payments or integrations a CMS can't handle cleanly, or when speed and SEO matter more than a drag-and-drop editor." },
      { q: "Will I own the code?", a: "Yes. Once the project is paid you own the source code, designs and content. We work in your own repository and hosting accounts wherever possible." },
      { q: "Can marketing still edit a custom site?", a: "Yes. We connect a headless CMS so your team can publish pages and posts without a developer." },
    ],
    cta: { before: "Ready to build something", accent: "custom?" },
  },
  {
    slug: "ai-solutions",
    group: "ai",
    name: "AI Solutions",
    metaTitle: "AI Solutions for Business: Chatbots, Voice & WhatsApp Agents",
    metaDescription:
      "AI solutions for US businesses: chatbots, voice assistants and WhatsApp agents that qualify leads and book appointments, plus automation and agents that save staff hours.",
    h1: { before: "AI that books", accent: "appointments" },
    lead: "Chatbots, voice and WhatsApp agents that answer, qualify and book around the clock, plus automation that takes repetitive work off your team.",
    bullets: ["Free AI plan for your business", "Human hand-off built in", "Connected to your CRM"],
    includes: ["Research into your industry and customers", "Trained only on information you approve", "Hand-off to a person when it's unsure", "Connected to your calendar and CRM", "Monthly review and tuning"],
    photo: visuals["services-category-ai-appointments"],
    cards: { style: "ai", title: { before: "Our AI", accent: "solutions" }, sub: "Agents that answer, qualify and book, then hand every conversation to your team and CRM." },
    compare: {
      title: { before: "Which AI tool", accent: "do I need?" },
      sub: "Start where your customers already reach you. We'll map it on a free call.",
      platforms: ["AI Chatbots", "Voice Assistants", "WhatsApp Agents", "AI Automation", "AI Agents"],
      bestFor: ["Website visitors", "Phone calls", "WhatsApp customers", "Repetitive admin work", "Multi-step tasks"],
      rows: [
        { label: "Answers customers", dots: [3, 3, 3, 1, 2] },
        { label: "Books appointments", dots: [3, 3, 3, 1, 2] },
        { label: "Saves staff time on admin", dots: [1, 2, 1, 3, 3] },
      ],
    },
    tiers: {
      title: { before: "AI", accent: "packages" },
      sub: "Fixed setup quote, then a simple monthly plan. Exact price after a 15-minute call.",
      items: [
        { name: "Start", for: "One assistant, one channel", price: null, items: ["Website chatbot or WhatsApp agent", "Trained on your services and FAQs", "Leads sent to your inbox"], cta: "Start with Start" },
        { name: "Grow", for: "Answer, qualify and book", price: null, popular: true, items: ["Chat and WhatsApp together", "Calendar booking", "CRM sync with transcripts"], cta: "Start with Grow" },
        { name: "Scale", for: "Voice, agents and automation", price: null, items: ["AI voice receptionist", "Back-office automation", "Custom agents and reporting"], cta: "Talk to us" },
      ],
    },
    faqs: [
      { q: "What can AI do for a small business?", a: "AI can answer customer questions on your website, phone and WhatsApp, qualify leads, book appointments and automate repetitive admin like data entry, follow-ups and document handling." },
      { q: "Will the AI say things we haven't approved?", a: "No. It answers only from information you approve, is tested before launch and hands the conversation to a person whenever it's unsure." },
      { q: "Is our data safe?", a: "Yes. We use business-grade AI providers that don't train on your data, limit access to what each tool needs and keep logs you can review." },
    ],
    cta: { before: "Ready to let AI", accent: "book for you?" },
  },
  {
    slug: "crm-erp-integration",
    group: "crm",
    name: "CRM & ERP Integration",
    metaTitle: "CRM & ERP Integration: Odoo, HubSpot, Zoho & Salesforce",
    metaDescription:
      "CRM and ERP integration for US businesses: Odoo, HubSpot, Zoho and Salesforce set up and connected to your website, store and AI agents, so every lead and order lands in one place.",
    h1: { before: "Every lead and order", accent: "in one place" },
    lead: "Odoo, HubSpot, Zoho and Salesforce set up for how you sell, and connected to your website, store, chat and AI agents.",
    bullets: ["Odoo Certified Partner", "Zoho Advanced Partner", "Clean, tested migrations"],
    includes: ["Research into how your team sells today", "Pipelines, fields and automations set up", "Website, store and chat connected", "Existing data cleaned and migrated", "Role-based training for your team"],
    photo: visuals["services-category-crm-erp"],
    cards: { style: "crm", title: { before: "Systems we", accent: "connect" }, sub: "Set up and connected to your website, so every lead and order lands in one place." },
    compare: {
      title: { before: "Which system", accent: "suits you?" },
      sub: "Each is strong at something different. We'll recommend one after mapping your process.",
      platforms: ["Odoo ERP", "HubSpot", "Zoho CRM", "Salesforce"],
      bestFor: ["All-in-one ERP", "Marketing-led sales teams", "Growing teams on a budget", "Large or complex sales teams"],
      rows: [
        { label: "Quick to get started", dots: [2, 3, 3, 1] },
        { label: "Inventory and invoicing", dots: [3, 1, 2, 1], notes: ["", "", "with Zoho One", ""] },
        { label: "Customisation", dots: [3, 2, 2, 3] },
      ],
    },
    tiers: {
      title: { before: "Integration", accent: "packages" },
      sub: "Fixed, itemised quotes after we map your process.",
      items: [
        { name: "Set up", for: "One system, ready to use", price: null, items: ["Pipelines, fields and users", "Website forms connected", "Team training"], cta: "Start with Set up" },
        { name: "Connect", for: "Website, store and chat", price: null, popular: true, items: ["Two-way sync with your website", "Store orders and AI agents", "Automated follow-ups"], cta: "Start with Connect" },
        { name: "Migrate & scale", for: "Move systems and grow", price: null, items: ["Data cleaned and migrated", "Custom workflows and reports", "Ongoing support"], cta: "Talk to us" },
      ],
    },
    faqs: [
      { q: "Which CRM is right for my business?", a: "HubSpot suits marketing-led teams, Zoho suits growing teams that want a lot for the price, Salesforce suits large or complex sales teams, and Odoo suits businesses that want CRM, inventory and invoicing in one system." },
      { q: "Can you connect my website and store to the CRM?", a: "Yes. Forms, quote requests, chat, AI agents and online orders can all create or update records automatically, with the source of each lead tracked." },
      { q: "Can you move our data from another system?", a: "Yes. We clean, de-duplicate and migrate contacts, deals and records, and test everything before your team switches over." },
    ],
    cta: { before: "Ready to connect", accent: "your systems?" },
  },
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);

/** Service pages listed on a category page, in menu order. */
export const categoryPages = (c: Category): readonly ServicePage[] => serviceGroups.find((g) => g.id === c.group)?.pages ?? [];

/** Category a service page belongs to (for breadcrumbs). */
export const categoryOf = (svcSlug: string) => {
  const g = serviceGroups.find((x) => x.pages.some((p) => p.slug === svcSlug));
  return g?.category ? categoryBySlug(g.category) : undefined;
};

/** Breadcrumb trail for a service page: Services / Category / Service. */
export const serviceCrumbs = (svc: { slug: string; name: string; menu?: string }) => {
  const c = categoryOf(svc.slug);
  return [{ name: "Services", href: "/services" }, ...(c ? [{ name: c.name, href: `/services/${c.slug}` }] : []), { name: svc.menu ?? svc.name, href: `/services/${svc.slug}` }];
};
