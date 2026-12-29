import { photos } from "./site";
import { visuals } from "./visuals";
import type { ServicePage } from "./services";

/* ------------------------------------------------------------------ */
/* Extra content for the "light mix" service layouts (Figma, 2026-12).  */
/*   Layout A -> platform & build pages (CMS websites, stores, custom)  */
/*   Layout B -> AI & integration pages (AI Solutions, CRM & ERP)       */
/*   Layout C -> marketing & retainer pages (SEO, social media)         */
/* PLACEHOLDER: tier prices marked `null` need the owner's sign-off.    */
/* Prices that are set ($299 websites, $999 stores) come from the       */
/* owner's Figma design.                                                */
/* ------------------------------------------------------------------ */

export type Kind = "website" | "store" | "custom" | "ai" | "crm" | "seo" | "smm";

const kindBySlug: Record<string, Kind> = {
  "wix-website-design": "website",
  "squarespace-website-design": "website",
  "wordpress-development": "website",
  "webflow-development": "website",
  "odoo-website-development": "website",
  "shopify-development": "store",
  "woocommerce-development": "store",
  "magento-development": "store",
  "bigcommerce-development": "store",
  "react-development": "custom",
  "nextjs-development": "custom",
  "vuejs-development": "custom",
  "nodejs-development": "custom",
  "laravel-development": "custom",
  "ai-chatbots": "ai",
  "ai-voice-assistants": "ai",
  "whatsapp-ai-agents": "ai",
  "ai-automation": "ai",
  "ai-integrations": "ai",
  "business-automation": "ai",
  "ai-agents": "ai",
  "odoo-erp-integration": "crm",
  "hubspot-integration": "crm",
  "zoho-crm-integration": "crm",
  "salesforce-integration": "crm",
  seo: "seo",
  "social-media-marketing": "smm",
};

export const kindOf = (svc: Pick<ServicePage, "slug">): Kind => kindBySlug[svc.slug] ?? "website";
export const layoutOf = (svc: Pick<ServicePage, "slug">) => {
  const k = kindOf(svc);
  return k === "ai" || k === "crm" ? "b" : k === "seo" || k === "smm" ? "c" : "a";
};

/* ---------- Cards on the Services overview and price lines ---------- */

export type Tile = { mark: string; bg: string; fg?: string };

/** Short card copy for the Services overview. `price` null = custom quote. */
export const cardBySlug: Record<string, { bestFor?: string; body: string; price?: string | null; tile?: Tile; title?: string; tags?: string[] }> = {
  "wix-website-design": { bestFor: "local service businesses", body: "Custom-designed Wix sites that look professional and are simple for your team to edit.", price: "$299", tile: { mark: "Wix", bg: "#0b0b0b", fg: "#fff" } },
  "squarespace-website-design": { bestFor: "creatives and bookings", body: "Elegant sites with a custom feel to show your work, take bookings or sell a few products.", price: "$299", tile: { mark: "■", bg: "#0b0b0b", fg: "#fff" } },
  "wordpress-development": { bestFor: "content and blogs", body: "Fast, secure WordPress with an easy block editor, so you can publish content that ranks.", price: "$299", tile: { mark: "W", bg: "#21759b", fg: "#fff" } },
  "webflow-development": { bestFor: "marketing teams", body: "Pixel-perfect sites with smooth interactions and a CMS your team can launch pages from.", price: null, tile: { mark: "W", bg: "#146ef5", fg: "#fff" } },
  "odoo-website-development": { bestFor: "businesses already on Odoo", body: "Sites and stores on the same system as your CRM, inventory and invoicing.", price: null, tile: { mark: "odoo", bg: "#714b67", fg: "#fff" } },
  "shopify-development": { bestFor: "most new stores", body: "Custom themes, smooth checkout and product pages built to rank.", price: "$999", tile: { mark: "S", bg: "#95bf47", fg: "#fff" } },
  "woocommerce-development": { bestFor: "stores with lots of content", body: "Flexible stores on WordPress with the power of a full CMS.", price: "$999", tile: { mark: "Woo", bg: "#7f54b3", fg: "#fff" } },
  "magento-development": { bestFor: "large catalogs and B2B", body: "Adobe Commerce stores for big catalogs and multiple storefronts.", price: null, tile: { mark: "M", bg: "#f26322", fg: "#fff" } },
  "bigcommerce-development": { bestFor: "multi-channel selling", body: "Scalable stores with built-in B2B features, no self-hosting.", price: "$999", tile: { mark: "B", bg: "#121118", fg: "#fff" } },
  "nextjs-development": { title: "Ultra-fast marketing sites", tags: ["Next.js", "Headless CMS"], body: "Sites that load in about a second and rank well, while marketing still publishes without a developer." },
  "react-development": { title: "Customer portals & dashboards", tags: ["React"], body: "Logins, account areas and dashboards your customers and team actually enjoy using." },
  "vuejs-development": { title: "Interactive front ends", tags: ["Vue / Nuxt"], body: "Lightweight, interactive interfaces, or new features for the Vue app you already have." },
  "laravel-development": { title: "Booking & business apps", tags: ["Laravel"], body: "Admin panels, booking systems and the business logic your current tools can't handle." },
  "nodejs-development": { title: "Payments & integrations", tags: ["Node.js", "APIs"], body: "Connect your site to payments, CRMs, inventory and the tools you already use." },
  "ai-chatbots": { body: "Trained on your business to answer questions, qualify leads and book appointments on your website." },
  "ai-voice-assistants": { body: "Natural-sounding AI that answers every call, qualifies the caller and books the slot." },
  "whatsapp-ai-agents": { body: "Replies in seconds on WhatsApp, books the appointment and syncs the chat to your CRM." },
  "ai-automation": { body: "Automate emails, documents, records and follow-ups across your tools, with your team in control." },
  "ai-integrations": { body: "Add AI to the tools you already use: your website, CRM, help desk and inbox." },
  "business-automation": { body: "Remove copy-paste work with automated workflows between your website, CRM and back office." },
  "ai-agents": { body: "Agents that handle multi-step tasks, follow your rules and hand off to a person when needed." },
  "odoo-erp-integration": { body: "Sales, inventory, invoicing and customers in one system, connected to your website." },
  "hubspot-integration": { body: "Every lead captured, scored and followed up automatically." },
  "zoho-crm-integration": { body: "Zoho CRM and Zoho One set up and customised to your sales process." },
  "salesforce-integration": { body: "Leads routed, qualified and followed up without manual entry." },
  seo: { tags: ["Google", "Maps", "ChatGPT", "Perplexity"], body: "Rank higher on Google, show up in AI Overviews and get recommended by AI assistants." },
  "social-media-marketing": { tags: ["Instagram", "Facebook", "LinkedIn", "TikTok"], body: "Content, community and paid social that keep your brand in front of the right people." },
};

/** Partner badge shown on a page hero or overview card (from `partners` in site.ts). */
export const partnerBySlug: Record<string, string> = {
  "shopify-development": "Shopify Certified Partner",
  "odoo-website-development": "Odoo Certified Partner",
  "odoo-erp-integration": "Odoo Certified Partner",
  "zoho-crm-integration": "Zoho Advanced Partner",
};

/* ---------- Layout A ---------- */

type Stat = { value: string; label: string };
export type Tier = { name: string; for: string; price: string | null; items: string[]; popular?: boolean; cta: string };

export function heroStats(svc: ServicePage): Stat[] {
  const k = kindOf(svc);
  const price = cardBySlug[svc.slug]?.price;
  const first: Stat = price ? { value: `From ${price}`, label: "fixed, itemised quote" } : { value: "Fixed", label: "itemised quote" };
  if (k === "custom") return [{ value: "Fixed", label: "quote after a 15-min call" }, { value: "4–8 wks", label: "typical marketing site" }, { value: "100%", label: "code ownership" }];
  if (k === "store") return [first, { value: svc.slug === "magento-development" ? "6–12 wks" : "2–4 wks", label: "customised theme" }, { value: "100%", label: "yours at launch" }];
  return [first, { value: "2–4 wks", label: "typical launch" }, { value: "100%", label: "yours at launch" }];
}

export const storeTiers = (price: string | null): Tier[] => [
  { name: "Launch", for: "New store, up to 50 products", price, items: ["Customised premium theme", "Product & collection setup", "Payments, shipping, taxes"], cta: "Start with Launch" },
  { name: "Grow", for: "Custom theme + migration", price: null, popular: true, items: ["Custom-designed theme", "Full migration with redirects", "Reviews, email & subscription apps"], cta: "Start with Grow" },
  { name: "Scale", for: "B2B, wholesale or multi-store", price: null, items: ["Custom checkout features", "B2B & wholesale pricing", "ERP / CRM integration"], cta: "Talk to us" },
];

export const customTiers: Tier[] = [
  { name: "Launch", for: "Fast custom marketing site", price: null, items: ["Custom design, server-rendered", "Headless CMS for your team", "SEO, schema and analytics"], cta: "Start with Launch" },
  { name: "Grow", for: "Site + portal or app features", price: null, popular: true, items: ["Logins, accounts and roles", "Dashboards and booking flows", "Payments and API integrations"], cta: "Start with Grow" },
  { name: "Scale", for: "Business platform", price: null, items: ["Admin panels and workflows", "CRM / ERP integration", "Ongoing support and releases"], cta: "Talk to us" },
];

export const websiteTiers = (theme: string, price: string | null): Tier[] => [
  { name: "Launch", for: "New business, first website", price, items: [`${theme}, up to 5 pages`, "Mobile-first design and forms", "SEO basics and analytics"], cta: "Start with Launch" },
  { name: "Grow", for: "Custom design, more pages", price: null, popular: true, items: ["Up to 15 custom-designed pages", "Blog, bookings or member area", "Copy written for key pages"], cta: "Start with Grow" },
  { name: "Scale", for: "Multi-location or complex sites", price: null, items: ["Unlimited pages and languages", "CRM and tool integrations", "Ongoing care plan"], cta: "Talk to us" },
];

export function tiersA(svc: ServicePage): Tier[] {
  const k = kindOf(svc);
  const price = cardBySlug[svc.slug]?.price ?? null;
  if (k === "store") return storeTiers(price);
  if (k === "custom") return customTiers;
  return websiteTiers(`Customised ${svc.menu ?? svc.name} theme`, price);
}

/** Week labels for the four build steps, by kind. */
export const buildWeeks = (svc: ServicePage) =>
  kindOf(svc) === "custom" ? ["Week 1", "Weeks 2–3", "Weeks 3–7", "Week 8"] : ["Week 1", "Weeks 1–2", "Weeks 2–3", "Week 4"];

export const buildSteps = [
  { title: "Research & planning", body: "Your industry, audience and competitors, then a sitemap and page plan." },
  { title: "Design & content", body: "Mobile-first designs and copy written for customers and search." },
  { title: "Build & testing", body: "Build, apps and integrations, tested on every device." },
  { title: "Launch & growth", body: "Analytics, SEO basics and social links live, then ongoing support." },
];

/** "Is X right for you?" cards. */
export const fitBySlug: Record<string, { good: string; instead: { name: string; why: string }[] }> = {
  "wix-website-design": {
    good: "You run a local service business, want to edit pages yourself and need a site live fast.",
    instead: [{ name: "Squarespace", why: "for portfolios and bookings" }, { name: "WordPress", why: "for content-heavy sites" }, { name: "Shopify", why: "if selling online is the main goal." }],
  },
  "squarespace-website-design": {
    good: "You're a creative or service business that wants a polished look, bookings or a small shop.",
    instead: [{ name: "Wix", why: "for more apps and layout freedom" }, { name: "WordPress", why: "for large content sites" }, { name: "Shopify", why: "for a full online store." }],
  },
  "shopify-development": {
    good: "You sell physical products, want an easy admin and need checkout you never have to worry about.",
    instead: [{ name: "WooCommerce", why: "for content-heavy stores" }, { name: "Magento", why: "for huge B2B catalogs" }, { name: "Odoo", why: "if you need inventory and accounting in one system." }],
  },
  "wordpress-development": {
    good: "You publish a lot of content, want full control and the widest choice of plugins.",
    instead: [{ name: "Wix", why: "if you want zero maintenance" }, { name: "Webflow", why: "for design-led marketing sites" }, { name: "Shopify", why: "for a store-first business." }],
  },
  "woocommerce-development": {
    good: "You already run WordPress or sell alongside lots of content, and want full ownership of your store.",
    instead: [{ name: "Shopify", why: "for hands-off hosting and checkout" }, { name: "Magento", why: "for huge catalogs" }, { name: "BigCommerce", why: "for multi-channel selling." }],
  },
  "magento-development": {
    good: "You have a large catalog, complex pricing or B2B buyers, and a team to run the store.",
    instead: [{ name: "Shopify", why: "for simpler stores" }, { name: "BigCommerce", why: "for B2B without self-hosting" }, { name: "Odoo", why: "for inventory and accounting in one system." }],
  },
  "bigcommerce-development": {
    good: "You sell across many channels, need built-in B2B features and don't want to manage hosting.",
    instead: [{ name: "Shopify", why: "for the largest app ecosystem" }, { name: "WooCommerce", why: "for content-led stores" }, { name: "Magento", why: "for highly custom catalogs." }],
  },
  "webflow-development": {
    good: "Your marketing team wants pixel-perfect pages, smooth interactions and to launch pages without developers.",
    instead: [{ name: "WordPress", why: "for very large content sites" }, { name: "Wix", why: "for simple local sites" }, { name: "Next.js", why: "for apps and logins." }],
  },
  "odoo-website-development": {
    good: "You already use Odoo, or want your website, CRM, inventory and invoicing in one system.",
    instead: [{ name: "Shopify", why: "for a store-only business" }, { name: "WordPress", why: "for content-first sites" }, { name: "HubSpot", why: "if you only need a CRM." }],
  },
  "react-development": {
    good: "You need rich interactions, customer portals or dashboards that templates can't handle.",
    instead: [{ name: "Next.js", why: "for SEO-critical marketing sites" }, { name: "Webflow or WordPress", why: "for simple brochure sites." }],
  },
  "nextjs-development": {
    good: "Speed and SEO matter, and you want a custom site that marketing can still update without a developer.",
    instead: [{ name: "Webflow", why: "for no-code marketing teams" }, { name: "Shopify", why: "for a store-first business." }],
  },
  "vuejs-development": {
    good: "You want a lightweight, approachable front end, or already have a Vue codebase to extend.",
    instead: [{ name: "React or Next.js", why: "for the biggest ecosystem" }, { name: "WordPress", why: "for content-only sites." }],
  },
  "nodejs-development": {
    good: "You need APIs, real-time features, payments or integrations between your site and business tools.",
    instead: [{ name: "Laravel", why: "for admin-heavy business apps" }, { name: "a CMS", why: "if you only need pages." }],
  },
  "laravel-development": {
    good: "You need booking systems, admin panels or business logic your current tools can't handle.",
    instead: [{ name: "Node.js", why: "for real-time and API-first apps" }, { name: "Odoo", why: "if an ERP already covers it." }],
  },
};

/** Text inside the browser mock on Layout A heroes. */
export const mockBySlug = (svc: ServicePage) =>
  ({
    store: { kicker: "New collection", title: "Fresh arrivals, shipped free over $50", url: "yourstore.com" },
    custom: { kicker: "Dashboard", title: "Every booking, order and customer in one place", url: "app.yourbusiness.com" },
    website: { kicker: "Welcome", title: "Book your free consultation today", url: "yourbusiness.com" },
  })[kindOf(svc) as "store" | "custom" | "website"] ?? { kicker: "Welcome", title: "Book your free consultation today", url: "yourbusiness.com" };

/* ---------- Layout B ---------- */

export const layoutB = {
  ai: {
    stats: [
      { value: "24/7", label: "answers, nights and weekends" },
      { value: "Your data", label: "trained only on approved info" },
      { value: "Hand-off", label: "to a person when it's unsure" },
      { value: "1 dashboard", label: "leads, questions, missed answers" },
    ],
    flowSub: "From first question to booked appointment, without your team lifting a finger.",
    flow: [
      { title: "Customer asks", body: "On your site, phone, WhatsApp or Instagram", icon: "chat" },
      { title: "AI answers", body: "From your services, prices and FAQs", icon: "sparkle" },
      { title: "Qualifies", body: "Asks your questions, scores the lead", icon: "target" },
      { title: "Books", body: "Checks your calendar and confirms", icon: "bolt" },
      { title: "Syncs", body: "Lead and transcript land in your CRM", icon: "refresh" },
    ],
    channels: ["Website", "WhatsApp", "Messenger", "Instagram", "Phone"],
    tools: ["Google Calendar", "Calendly", "HubSpot", "Zoho CRM", "Salesforce", "Odoo", "WhatsApp Business", "Slack"],
    toolsSub: "Bookings, CRM and email, connected securely.",
    safety: {
      title: "It only does what you approve",
      body: "Business-grade AI providers that don't train on your data, clear limits and a person ready to take over.",
      cards: [
        { title: "Approved answers only", body: "Limited to your information and tested before launch." },
        { title: "Human hand-off", body: "Passes to your team with the full conversation when unsure." },
        { title: "Your data stays yours", body: "Providers that don't train on your data. Access limited to what's needed." },
        { title: "Monthly tuning", body: "We review missed questions and improve it every month." },
      ],
    },
  },
  crm: {
    stats: [
      { value: "1 system", label: "for leads, deals and orders" },
      { value: "Two-way", label: "sync with your website" },
      { value: "Every lead", label: "tracked to its source" },
      { value: "Your team", label: "trained on the new setup" },
    ],
    flowSub: "From the first form fill to a closed deal, with no copy-paste in between.",
    flow: [
      { title: "Lead arrives", body: "Website form, chat, store or AI agent", icon: "mail" },
      { title: "Record created", body: "Contact and deal, no manual entry", icon: "doc" },
      { title: "Scored & routed", body: "To the right person automatically", icon: "target" },
      { title: "Followed up", body: "Emails, tasks and reminders on time", icon: "bolt" },
      { title: "Reported", body: "Pipeline and revenue in one view", icon: "chart" },
    ],
    channels: [] as string[],
    tools: ["Website forms", "Shopify", "WooCommerce", "Google Workspace", "Microsoft 365", "Mailchimp", "WhatsApp Business", "Stripe", "QuickBooks"],
    toolsSub: "Your website, store, inbox and accounting, connected securely.",
    safety: {
      title: "Your data, moved safely",
      body: "Tested imports, clear permissions and a plan to roll back, so nothing gets lost on the way.",
      cards: [
        { title: "Clean migration", body: "Contacts and records cleaned, de-duplicated and tested before go-live." },
        { title: "Roles & permissions", body: "Everyone sees exactly what their job needs, nothing more." },
        { title: "Logs & backups", body: "Every sync is logged and your data is backed up." },
        { title: "Training & support", body: "Short, role-based training and quick fixes after launch." },
      ],
    },
  },
};

/* ---------- Layout C ---------- */

export const layoutC = {
  seo: {
    check: { title: "Free visibility check", placeholder: "yourwebsite.com", button: "Check my visibility", note: "Your Google rankings, how AI assistants describe you and the quickest wins." },
    featuresSub: "Six parts, one strategy, one monthly plan.",
    mostRequested: 1,
    expectSub: "No first-page guarantees. Just honest timelines and steady progress.",
    when: ["Weeks 1–2", "Weeks 2–4", "Months 2–3", "Months 3–6", "Every month"],
    report: { chips: ["Rankings", "Map views", "AI mentions", "Calls & forms"], chart: "Organic enquiries", metrics: ["keywords in the top 3", "AI assistant mentions", "calls from Maps"] },
    plans: [
      { name: "Local", for: "One location, local customers", price: null, items: ["Google Business Profile", "Technical fixes & schema", "2 local pages a month"], cta: "Choose Local" },
      { name: "Growth", for: "Local + AI search", price: null, popular: true, items: ["Everything in Local", "GEO & AEO content", "Local link building"], cta: "Choose Growth" },
      { name: "Authority", for: "Multi-location or national", price: null, items: ["Everything in Growth", "Multi-location pages", "Digital PR & links"], cta: "Choose Authority" },
    ] as Tier[],
    photo: photos.analytics,
  },
  smm: {
    check: { title: "Free social review", placeholder: "@yourbrand or yourwebsite.com", button: "Review my profiles", note: "What's working on your profiles, what to post next and a 30-day plan." },
    featuresSub: "Six parts, one plan, one monthly report.",
    mostRequested: 1,
    expectSub: "A steady monthly rhythm, with nothing posted before you approve it.",
    when: ["Week 1", "Week 2", "Weeks 3–4", "From month 2", "Every month"],
    report: { chips: ["Reach", "Engagement", "Clicks", "Leads"], chart: "Leads from social", metrics: ["posts published", "messages answered", "website visits from social"] },
    plans: [
      { name: "Starter", for: "One or two platforms", price: null, items: ["12 posts a month", "Community management", "Monthly report"], cta: "Choose Starter" },
      { name: "Growth", for: "Organic + paid social", price: null, popular: true, items: ["Everything in Starter", "Paid ads management", "Reels & short video"], cta: "Choose Growth" },
      { name: "Scale", for: "Multi-platform brands", price: null, items: ["Everything in Growth", "Up to 5 platforms", "Weekly ad optimisation"], cta: "Choose Scale" },
    ] as Tier[],
    photo: photos.phoneApps,
  },
};

/* ---------- Services overview ---------- */

export const overview = {
  lead: "Pick the platform for your website, then add SEO and social media in one plan, from one US team. Fixed, itemised quotes and a weekly update from us.",
  bullets: [
    { before: "Websites from", strong: "$299" },
    { before: "Online stores from", strong: "$999" },
    { before: "You own your site", strong: "" },
  ],
  includes: ["Mobile-first design, built to load fast", "SEO, GEO & AEO set up from launch day", "Conversion tracking before launch", "One dedicated contact, weekly updates", "Monthly performance report"],
  plans: [
    { name: "Launch", for: "New business, first website", price: null, items: ["5-page CMS website", "Local SEO + Google Business Profile", "8 social posts a month"], cta: "Choose Launch" },
    { name: "Grow", for: "Established local business", price: null, popular: true, items: ["10-page website or store", "SEO, GEO & AEO + 2 blog posts", "12 posts + community management"], cta: "Choose Grow" },
    { name: "Scale", for: "Multi-location or e-commerce", price: null, items: ["Custom site or full store", "National SEO + AI search content", "Paid social + AI chatbot"], cta: "Choose Scale" },
  ] as Tier[],
  /** Platform comparison: 1-3 dots. */
  compare: {
    platforms: ["Wix", "Squarespace", "WordPress", "Shopify", "Webflow"],
    bestFor: ["Local service businesses", "Creatives, bookings", "Content-heavy sites, blogs", "Online stores", "Marketing teams"],
    rows: [
      { label: "Easy to edit yourself", dots: [3, 3, 2, 2, 2] },
      { label: "Selling online", dots: [1, 2, 2, 3, 1], notes: ["", "", "with WooCommerce", "", ""] },
      { label: "Room to grow", dots: [1, 1, 3, 3, 2] },
    ],
  },
  sections: {
    websites: { title: "Websites", sub: "Easy-to-manage websites on the platform that suits your business, built to rank and convert.", photo: visuals["services-category-websites"] },
    stores: { title: "Online stores", sub: "Fast product pages and smooth checkout.", photo: visuals["services-category-online-stores"] },
    custom: { title: "Custom builds", sub: "When off-the-shelf tools can't do it. Named by what you get; the tech is in the tags.", photo: visuals["services-category-custom-builds"] },
    ai: { before: "AI that books", accent: "appointments", sub: "Agents that answer, qualify and book around the clock, then hand every conversation to your team and CRM.", photo: visuals["services-category-ai-appointments"] },
    crm: { title: "CRM & ERP", sub: "Set up and connected to your website, so every lead and order lands in one place.", photo: visuals["services-category-crm-erp"] },
    grow: { before: "Get found,", accent: "get followed", sub: "Rank on Google, Google Maps and AI assistants, and keep social sending buyers to your site." },
  },
  ctaPoints: ["We reply within 1 business day", "15-minute call to understand your goals", "Fixed quote and timeline, no obligation"],
};

/** Example chat for AI mockups. Clearly labelled as an illustration on the page. */
export const chatExample = {
  name: "Your business assistant",
  messages: [
    { from: "bot", text: "Hi! Ask me about services, prices or opening hours." },
    { from: "user", text: "How much is a kitchen remodel consultation?" },
    { from: "bot", text: "Consultations are free and take about 30 minutes. What's your zip code?" },
    { from: "user", text: "78704" },
    { from: "bot", text: "Great, we cover 78704. Pick a time:" },
  ],
  slots: ["Tue 9:00", "Tue 1:30", "Wed 11:00"],
  lead: [
    { k: "Need", v: "Kitchen remodel" },
    { k: "Zip", v: "78704" },
    { k: "Booked", v: "Tue 1:30 PM" },
  ],
};
