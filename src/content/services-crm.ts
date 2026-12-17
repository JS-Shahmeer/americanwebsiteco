import { photos } from "./site";
import type { ServiceC } from "./services";

/* ------------------------------------------------------------------ */
/* CRM & ERP Integration pages, all on Template 3 (c).                  */
/* Shared: research-first roadmap, "why us" and two FAQs. Numbers       */
/* describe deliverables and scope, never client results.               */
/* ------------------------------------------------------------------ */

type CrmInput = Omit<ServiceC, "template" | "blueprint" | "why" | "faqs" | "cta"> & {
  system: string;
  faqs: ServiceC["faqs"];
};

const roadmap = (system: string): ServiceC["blueprint"] => ({
  before: "Our",
  accent: "integration roadmap",
  after: `for ${system}`,
  body: "Every integration starts with research into your industry, audience and competitors and how your team sells today, so the system is set up for how your business actually works.",
  steps: [
    { tab: "Research & Map", title: "Research & map", body: "We research your industry, customers and competitors, then map how leads, orders and data move between your website, sales team and back office.", photo: photos.whiteboard },
    { tab: "Plan & Design", title: "Plan & design", body: `We design the ${system} setup: pipelines, fields, automations, user roles and which data syncs in which direction.`, photo: photos.wireframe },
    { tab: "Connect & Migrate", title: "Connect & migrate", body: `We connect your website forms, store, chat and AI agents to ${system} and move your existing contacts and records across cleanly.`, photo: photos.code },
    { tab: "Test & Train", title: "Test & train", body: "We test every sync and automation with real examples, then train your team with short, role-based sessions.", photo: photos.meetingLaptop },
    { tab: "Support & Improve", title: "Support & improve", body: "After go-live we monitor syncs, fix issues quickly and add improvements as your processes grow.", photo: photos.sofaAnalytics },
  ],
});

const why: ServiceC["why"] = [
  { title: "Website and CRM", accent: "from one team", body: "We build the website and set up the CRM, so every form, chat and order lands in the right place without gaps between agencies." },
  { title: "Research", accent: "comes first", body: "We learn your industry, audience and sales process before configuring anything, so the system fits how you actually sell." },
  { title: "AI that", accent: "books and qualifies", body: "Our AI team connects chatbots, voice and WhatsApp agents to your CRM, so leads are qualified and appointments booked automatically." },
];

const sharedFaqs: ServiceC["faqs"] = [
  { q: "Can you connect my website forms and chat to my CRM?", a: "Yes. Contact forms, quote requests, live chat, AI chatbots and online orders can all create or update records in your CRM automatically, with the source of each lead tracked." },
  { q: "Can a CRM integration be bundled with a new website, SEO and social media?", a: "Yes. Many clients combine a new website, SEO, social media and CRM setup, so every lead from every channel is captured, followed up and reported in one place." },
];

const crm = ({ system, faqs, ...page }: CrmInput): ServiceC => ({
  ...page,
  template: "c",
  blueprint: roadmap(system),
  why,
  faqs: [...faqs, ...sharedFaqs],
  cta: { before: `Ready to connect`, accent: `${system}?` },
});

export const odooErp = crm({
  slug: "odoo-erp-integration",
  name: "Odoo ERP Integration",
  menu: "Odoo ERP",
  system: "Odoo",
  metaTitle: "Odoo ERP Implementation & Integration Services",
  metaDescription:
    "Odoo ERP implementation and integration for growing businesses. American Website Co sets up Odoo CRM, Sales, Inventory, Accounting and eCommerce and connects it to your website.",
  h1: { before: "Odoo ERP", accent: "Integration" },
  lead: "Odoo set up and connected to your website, store and team, so sales, inventory, invoicing and customers live in one system.",
  heroPhoto: photos.dashboardDark,
  intro: {
    before: "Run your whole business",
    accent: "in one system",
    after: "",
    sub: "CRM, Sales, Inventory, Accounting, eCommerce and more.",
    body: "Spreadsheets and disconnected apps slow growing businesses down. We implement and integrate Odoo so leads from your website flow into the CRM, quotes become orders and invoices, stock updates in real time and your online store stays in sync. We configure only the apps you need, customize them for your workflow and connect Odoo to the tools you already use.",
    photo: photos.laptopStats,
  },
  facts: [
    { value: "One system", label: "Sales, inventory, accounting and customers in a single Odoo database.", wide: true },
    { value: "Odoo apps", label: "Configured for your workflow." },
    { value: "Data migration", label: "Contacts, products and records moved across." },
    { value: "Website sync", label: "Forms, store and chat connected to Odoo.", wide: true },
  ],
  featuresTitle: "Fewer spreadsheets. Faster orders. Clear numbers.",
  featuresSub: "Odoo implemented around your business",
  featuresBody: "We start with the apps that remove the most manual work and add more as your team gets comfortable.",
  features: [
    { title: "Odoo Implementation", body: "Setup and configuration of CRM, Sales, Inventory, Accounting, Purchase and other Odoo apps for your workflow.", icon: "layers" },
    { title: "Website & eCommerce Sync", body: "Connect your website and online store to Odoo so leads, orders, products and stock stay in sync.", icon: "cart" },
    { title: "Custom Odoo Modules", body: "Custom fields, reports and modules when the standard apps do not cover how you work.", icon: "code" },
    { title: "Data Migration", body: "Move customers, products, open orders and balances from spreadsheets or your old system.", icon: "refresh" },
    { title: "Third-Party Integrations", body: "Connect payment gateways, shipping, marketplaces and other business tools through APIs.", icon: "plug" },
    { title: "Training & Support", body: "Role-based training for your team and ongoing support after go-live.", icon: "users" },
  ],
  ctaCard: {
    title: "Ready to bring your business into Odoo?",
    body: "Get a free Odoo plan showing which apps you need, how your data moves and how your website connects.",
    photo: photos.teamTable,
  },
  faqs: [
    { q: "Do you work with Odoo Community and Odoo Enterprise?", a: "Yes. We help you choose the right edition and hosting option, then implement and support it." },
    { q: "Can Odoo replace several of my current tools?", a: "Often, yes. Odoo covers CRM, sales, inventory, accounting, purchasing, eCommerce and more in one database, so many businesses replace several separate apps with it." },
    { q: "Can my existing website connect to Odoo?", a: "Yes. We connect WordPress, WooCommerce, Shopify and custom websites to Odoo, or build your website directly on Odoo." },
  ],
});

export const hubspot = crm({
  slug: "hubspot-integration",
  name: "HubSpot Integration",
  menu: "HubSpot",
  system: "HubSpot",
  metaTitle: "HubSpot CRM Setup & Integration Services",
  metaDescription:
    "HubSpot CRM setup and website integration. American Website Co connects your forms, chat and AI agents to HubSpot, builds pipelines and automates lead follow-up.",
  h1: { before: "HubSpot", accent: "Integration" },
  lead: "HubSpot set up and connected to your website, so every lead is captured, scored and followed up automatically.",
  heroPhoto: photos.meetingLaptop,
  intro: {
    before: "Turn website visitors into",
    accent: "tracked leads",
    after: "",
    sub: "CRM, Marketing Hub, Sales Hub and Service Hub.",
    body: "HubSpot works best when every channel feeds it. We set up your pipelines, properties and lifecycle stages, connect your website forms, chat and AI agents, and build workflows that assign leads, send follow-ups and remind your team. You see exactly which pages, posts and campaigns bring customers.",
    photo: photos.dashboardScreen,
  },
  facts: [
    { value: "Every lead", label: "Captured from forms, chat, calls and social into HubSpot.", wide: true },
    { value: "Pipelines", label: "Deal stages matched to how you sell." },
    { value: "Workflows", label: "Automatic follow-ups and task reminders." },
    { value: "Attribution", label: "See which channels bring customers.", wide: true },
  ],
  featuresTitle: "Capture every lead. Follow up faster. Know what works.",
  featuresSub: "HubSpot configured for your sales process",
  featuresBody: "We set up only what your team will use, then automate the steps that slow follow-up down.",
  features: [
    { title: "CRM Setup", body: "Properties, pipelines, lifecycle stages and user roles that reflect how your team sells.", icon: "layers" },
    { title: "Website & Form Integration", body: "Website forms, live chat and AI chatbots connected so every lead lands in HubSpot with its source.", icon: "plug" },
    { title: "Workflows & Lead Scoring", body: "Automatic assignment, follow-up emails, task reminders and scores that flag your hottest leads.", icon: "flow" },
    { title: "Email & Marketing", body: "Newsletters, nurture sequences and landing pages connected to your website and SEO plan.", icon: "mail" },
    { title: "Data Migration", body: "Move contacts, companies and deals from spreadsheets or another CRM without duplicates.", icon: "refresh" },
    { title: "Dashboards & Reports", body: "Clear reports on leads, deals and revenue by channel, built for owners and sales managers.", icon: "chart" },
  ],
  ctaCard: {
    title: "Ready to get more from HubSpot?",
    body: "Get a free HubSpot plan covering pipelines, integrations and the automations that save your team the most time.",
    photo: photos.presenter,
  },
  faqs: [
    { q: "Do I need a paid HubSpot plan?", a: "Not always. Many small businesses start on HubSpot's free CRM and upgrade when they need automation. We recommend the plan that fits your goals and budget." },
    { q: "Can you move my contacts from another CRM to HubSpot?", a: "Yes. We clean, map and import contacts, companies and deals, and check for duplicates before go-live." },
    { q: "Can HubSpot work with my WordPress or Shopify site?", a: "Yes. We connect HubSpot to WordPress, Shopify, WooCommerce and custom websites so forms, chat and orders sync automatically." },
  ],
});

export const zoho = crm({
  slug: "zoho-crm-integration",
  name: "Zoho CRM Integration",
  menu: "Zoho CRM",
  system: "Zoho",
  metaTitle: "Zoho CRM Implementation & Integration Services",
  metaDescription:
    "Zoho CRM implementation, customization and integration. American Website Co, a Zoho Advanced partner, connects Zoho to your website and automates your sales process.",
  h1: { before: "Zoho CRM", accent: "Integration" },
  lead: "Zoho CRM and Zoho One apps set up, customized and connected to your website, so your sales process runs itself.",
  heroPhoto: photos.teamLaptops,
  intro: {
    before: "A CRM shaped around",
    accent: "how you sell",
    after: "",
    sub: "Zoho CRM, Zoho One, Books, Desk and more.",
    body: "Zoho gives growing businesses a full suite at a sensible price, but it only pays off when it is set up properly. We customize modules, layouts and blueprints, connect your website forms, chat and AI agents, and automate assignments, follow-ups and quotes. Your team gets one clear view of every lead and customer.",
    photo: photos.officeTeam,
  },
  facts: [
    { value: "Zoho One", label: "CRM, Books, Desk, Campaigns and more working together.", wide: true },
    { value: "Blueprints", label: "Your sales process, step by step." },
    { value: "Website sync", label: "Forms, chat and orders flow into Zoho." },
    { value: "Training", label: "Short, role-based sessions for your team.", wide: true },
  ],
  featuresTitle: "One view of every customer, from first click to invoice",
  featuresSub: "Zoho customized for your workflow",
  featuresBody: "We configure the Zoho apps you need and connect them so data is entered once and used everywhere.",
  features: [
    { title: "Zoho CRM Customization", body: "Modules, fields, layouts, blueprints and roles built around your sales process.", icon: "layers" },
    { title: "Website & Chat Integration", body: "Website forms, live chat, AI chatbots and WhatsApp agents connected so every lead lands in Zoho.", icon: "plug" },
    { title: "Workflow Automation", body: "Assignment rules, follow-up emails, reminders and approvals that run automatically.", icon: "flow" },
    { title: "Zoho One Setup", body: "Books, Desk, Campaigns, Forms and other Zoho apps configured to share the same data.", icon: "box" },
    { title: "Data Migration", body: "Move contacts, deals and history from spreadsheets or another CRM into Zoho.", icon: "refresh" },
    { title: "Reports & Dashboards", body: "Sales, pipeline and team dashboards that show what needs attention today.", icon: "chart" },
  ],
  ctaCard: {
    title: "Ready to make Zoho work for your team?",
    body: "Get a free Zoho plan covering customization, integrations and automations for your sales process.",
    photo: photos.teamDiverse,
  },
  faqs: [
    { q: "Do you work with Zoho One?", a: "Yes. We set up and connect Zoho One apps such as CRM, Books, Desk, Campaigns and Forms so they share the same customer data." },
    { q: "Can you fix a Zoho CRM that my team stopped using?", a: "Yes. We review your current setup, simplify layouts and automations, clean the data and retrain your team so the CRM is easy to use again." },
    { q: "Can Zoho connect to my website and online store?", a: "Yes. We connect Zoho to WordPress, WooCommerce, Shopify and custom websites through native integrations or APIs." },
  ],
});

export const salesforce = crm({
  slug: "salesforce-integration",
  name: "Salesforce Integration",
  menu: "Salesforce",
  system: "Salesforce",
  metaTitle: "Salesforce Integration & Setup Services",
  metaDescription:
    "Salesforce setup and website integration for growing businesses. American Website Co connects your website, forms, chat and AI agents to Salesforce and automates lead routing.",
  h1: { before: "Salesforce", accent: "Integration" },
  lead: "Salesforce connected to your website, marketing and AI agents, so leads are routed, qualified and followed up without manual entry.",
  heroPhoto: photos.presentation,
  intro: {
    before: "Salesforce that your team",
    accent: "actually uses",
    after: "",
    sub: "Sales Cloud, Service Cloud and website integrations.",
    body: "Salesforce is powerful, but only when the data in it is complete and the process is clear. We connect your website forms, chat, store and AI agents to Salesforce, set up lead routing and automation, and build dashboards your managers trust. Your team spends less time on data entry and more time selling.",
    photo: photos.whiteboard,
  },
  facts: [
    { value: "Clean data", label: "Leads arrive in Salesforce complete, de-duplicated and tagged by source.", wide: true },
    { value: "Lead routing", label: "The right lead to the right rep." },
    { value: "Automation", label: "Flows for follow-ups and approvals." },
    { value: "Dashboards", label: "Pipeline and revenue reports managers trust.", wide: true },
  ],
  featuresTitle: "Less data entry. Faster follow-up. Better forecasts.",
  featuresSub: "Salesforce connected to every channel",
  featuresBody: "We focus on the integrations and automations that make Salesforce reliable for your team.",
  features: [
    { title: "Website & Form Integration", body: "Web-to-lead, custom forms and quote requests that create clean Salesforce records with the lead source.", icon: "plug" },
    { title: "Lead Routing & Assignment", body: "Rules that send each lead to the right rep or team based on location, product or size.", icon: "target" },
    { title: "Flows & Automation", body: "Salesforce Flows for follow-up tasks, approvals, notifications and record updates.", icon: "flow" },
    { title: "AI Agent Integration", body: "Chatbots, voice and WhatsApp agents that qualify leads and log every conversation in Salesforce.", icon: "chat" },
    { title: "Data Migration & Cleanup", body: "Import, de-duplicate and standardize your records so reports are accurate.", icon: "refresh" },
    { title: "Reports & Dashboards", body: "Pipeline, forecast and channel reports built for owners and sales managers.", icon: "chart" },
  ],
  ctaCard: {
    title: "Ready to connect your website to Salesforce?",
    body: "Get a free Salesforce integration plan covering forms, routing, automation and reporting.",
    photo: photos.sofaAnalytics,
  },
  faqs: [
    { q: "Do you build Salesforce integrations for small and mid-sized businesses?", a: "Yes. We focus on practical integrations that connect your website, marketing and AI tools to Salesforce without unnecessary complexity." },
    { q: "Can you connect Salesforce to WordPress or Shopify?", a: "Yes. We connect Salesforce to WordPress, Shopify, WooCommerce and custom websites through native connectors or APIs." },
    { q: "Can AI chatbots log conversations in Salesforce?", a: "Yes. Our chatbots and voice and WhatsApp agents can create leads, log conversations and book appointments directly in Salesforce." },
  ],
});

export const crmPages: ServiceC[] = [odooErp, hubspot, zoho, salesforce];
