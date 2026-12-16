import { photos } from "./site";
import type { ServiceA } from "./services";

/* ------------------------------------------------------------------ */
/* Custom website pages (Template 1), one per framework. Shared facts,  */
/* closing FAQs and CTA are added by `custom()` below.                  */
/* Facts are delivery commitments, not client results.                  */
/* ------------------------------------------------------------------ */

type Faq = { q: string; a: string };
type CustomInput = Omit<ServiceA, "template" | "facts" | "cta" | "menu"> & { menu: string; faqs: Faq[] };

const facts: ServiceA["facts"] = [
  { value: "100%", label: "Code and design ownership" },
  { value: "90+", label: "Mobile performance score target" },
  { value: "1", label: "Team for site, SEO and social" },
];

const sharedFaqs = (tech: string): Faq[] => [
  {
    q: `Can you bundle SEO and social media with a custom ${tech} website?`,
    a: `Yes. Our Website + SEO + Social Media bundle means your ${tech} site launches with technical SEO, structured data and analytics in place, and our social team promotes it from day one.`,
  },
  {
    q: "Will I own the code?",
    a: "Yes. Once the project is paid, you own the source code, designs and content. We use your own repository and hosting accounts wherever possible.",
  },
];

function custom(p: CustomInput): ServiceA {
  return {
    ...p,
    template: "a",
    facts,
    faqs: [...p.faqs, ...sharedFaqs(p.menu)],
    cta: { before: `Ready to build with`, accent: `${p.menu}?` },
  };
}

export const react = custom({
  slug: "react-development",
  name: "React Development",
  menu: "React",
  metaTitle: "React Website & Web App Development Services",
  metaDescription:
    "Custom React website and web app development for US businesses. Fast, interactive interfaces built by American Website Co and bundled with SEO and social media.",
  h1: { before: "Custom", accent: "React", after: "websites and web apps." },
  lead: "Fast, interactive React interfaces for websites, customer portals and dashboards, built with clean, reusable components your team can grow.",
  heroPhoto: photos.code,
  introTitle: "React builds for experiences that templates cannot handle",
  subServices: [
    { title: "React Websites", body: "Marketing sites with rich interactions, paired with server rendering so pages stay fast and indexable.", icon: "code" },
    { title: "Web Apps & Portals", body: "Customer portals, booking flows and internal tools with secure logins and real-time data.", icon: "users" },
    { title: "Dashboards", body: "Clear, responsive dashboards that turn your data into decisions on any screen.", icon: "chart" },
    { title: "Component Libraries", body: "Reusable, documented UI components that keep every page consistent and on brand.", icon: "box" },
  ],
  bandPhoto: photos.darkDesk,
  bandTitle: { before: "Interactive interfaces,", accent: "built to scale" },
  solutionsTitle: { before: "React development for", accent: "growing businesses" },
  solutionsBody: [
    "React is the most popular library for building modern interfaces. We use it with TypeScript and well-tested patterns, so features are quick to add and easy to maintain.",
    "For public pages we render on the server, which keeps load times low and lets search engines and AI assistants read every word.",
  ],
  capabilities: ["React & TypeScript", "Server rendering", "API integrations", "Authentication & roles", "Accessible UI components", "Testing & CI"],
  faqs: [
    { q: "Is React good for SEO?", a: "React itself runs in the browser, so for SEO we pair it with server rendering, usually through Next.js. That way every page is delivered as fast, crawlable HTML." },
    { q: "Can you add React features to my existing website?", a: "Yes. We can add interactive React components, such as calculators, configurators or booking tools, to an existing site without a full rebuild." },
    { q: "How long does a React project take?", a: "A focused marketing site often takes four to eight weeks. Web apps and portals vary with features, and we agree a phased plan up front." },
  ],
});

export const nextjs = custom({
  slug: "nextjs-development",
  name: "Next.js Development",
  menu: "Next.js",
  metaTitle: "Next.js Website Development Services",
  metaDescription:
    "Next.js website development for fast, search-ready business websites. American Website Co builds Next.js sites with headless CMS, bundled with SEO and social media.",
  h1: { before: "Lightning-fast", accent: "Next.js", after: "websites." },
  lead: "Next.js websites that load in about a second, rank well and pair with a headless CMS, so marketing can publish while performance stays top tier.",
  heroPhoto: photos.dashboardScreen,
  introTitle: "The framework we trust for speed and search",
  subServices: [
    { title: "Next.js Websites", body: "Marketing and business sites with static and server rendering for instant loads and strong SEO.", icon: "bolt" },
    { title: "Headless CMS", body: "Connect Sanity, Contentful, Storyblok or WordPress so your team edits content in a friendly editor.", icon: "doc" },
    { title: "Headless Commerce", body: "Custom storefronts on Shopify or BigCommerce with the speed and design freedom of Next.js.", icon: "cart" },
    { title: "Migrations to Next.js", body: "Move from a slow theme or page builder to Next.js with your URLs and rankings protected.", icon: "refresh" },
  ],
  bandPhoto: photos.code,
  bandTitle: { before: "Built for speed,", accent: "ready for search" },
  solutionsTitle: { before: "Next.js websites that", accent: "outperform" },
  solutionsBody: [
    "Next.js combines React with server rendering, image optimization and smart caching. The result is a website that feels instant and scores green on Core Web Vitals.",
    "This very website is built with Next.js. We bring the same setup to your project: structured data, sitemaps, metadata and AI-friendly content baked in from day one.",
  ],
  capabilities: ["Next.js App Router", "Headless CMS setup", "Image & font optimization", "Structured data & sitemaps", "Vercel or Netlify hosting", "Analytics & tracking"],
  faqs: [
    { q: "Why choose Next.js for a business website?", a: "Next.js delivers very fast pages, excellent SEO and full design freedom, while a headless CMS keeps content easy to edit. It suits businesses that want performance to be a competitive advantage." },
    { q: "Can my team edit content on a Next.js site?", a: "Yes. We connect a headless CMS with a visual editor, so your team can update pages, posts and images without touching code." },
    { q: "Where is a Next.js site hosted?", a: "We usually deploy to Vercel or Netlify for global speed and zero-downtime updates, and can also host on your own cloud if required." },
  ],
});

export const vue = custom({
  slug: "vuejs-development",
  name: "Vue.js Development",
  menu: "Vue.js",
  metaTitle: "Vue.js & Nuxt Development Services",
  metaDescription:
    "Vue.js and Nuxt website and web app development for US businesses. Fast, maintainable interfaces from American Website Co, bundled with SEO and social media.",
  h1: { before: "Elegant", accent: "Vue.js", after: "websites and apps." },
  lead: "Approachable, high-performance Vue.js and Nuxt builds for websites, dashboards and web apps that stay easy to maintain.",
  heroPhoto: photos.wireframe,
  introTitle: "Vue.js for clean, maintainable front ends",
  subServices: [
    { title: "Nuxt Websites", body: "Server-rendered Vue websites with fast loads, clean URLs and full SEO control.", icon: "globe" },
    { title: "Vue Web Apps", body: "Single-page apps, portals and tools with smooth interactions and reliable state management.", icon: "cpu" },
    { title: "Vue Upgrades", body: "Upgrade Vue 2 projects to Vue 3 and modern tooling with minimal disruption.", icon: "refresh" },
    { title: "UI Components", body: "Reusable, accessible component systems that keep your interface consistent.", icon: "box" },
  ],
  bandPhoto: photos.teamLaptops,
  bandTitle: { before: "Simple to build on,", accent: "fast to use" },
  solutionsTitle: { before: "Vue.js development that", accent: "stays tidy" },
  solutionsBody: [
    "Vue is known for its gentle learning curve and clear structure. We use Vue 3, the Composition API and TypeScript to keep code readable for any developer who joins later.",
    "With Nuxt we render pages on the server, so your site is quick, crawlable and ready for search engines and AI assistants.",
  ],
  capabilities: ["Vue 3 & TypeScript", "Nuxt server rendering", "Pinia state management", "API integrations", "Vue 2 to Vue 3 upgrades", "Testing & CI"],
  faqs: [
    { q: "Vue.js or React: which should I choose?", a: "Both are excellent. Vue is often quicker to learn and very tidy to maintain, while React has a larger ecosystem. If your team already uses one, we usually recommend staying with it." },
    { q: "Is a Vue.js website good for SEO?", a: "Yes, when it is server rendered with Nuxt. Pages are delivered as complete HTML that search engines and AI tools can read." },
    { q: "Can you take over an existing Vue project?", a: "Yes. We start with a code review, fix urgent issues and then continue development or plan an upgrade to Vue 3." },
  ],
});

export const nodejs = custom({
  slug: "nodejs-development",
  name: "Node.js Development",
  menu: "Node.js",
  metaTitle: "Node.js Backend & API Development Services",
  metaDescription:
    "Node.js backend, API and integration development for US businesses. American Website Co builds secure, scalable back ends that power websites, apps and automations.",
  h1: { before: "Scalable", accent: "Node.js", after: "back ends and APIs." },
  lead: "Secure, scalable Node.js back ends, APIs and integrations that connect your website to payments, CRMs, inventory and the tools you already use.",
  heroPhoto: photos.darkDesk,
  introTitle: "The engine behind fast websites and apps",
  subServices: [
    { title: "REST & GraphQL APIs", body: "Well-documented APIs that power your website, mobile app and partner integrations.", icon: "server" },
    { title: "Integrations", body: "Connect CRMs, payment providers, ERPs and marketing tools so data flows automatically.", icon: "plug" },
    { title: "Real-time Features", body: "Live chat, notifications and dashboards that update instantly using WebSockets.", icon: "bolt" },
    { title: "Automation", body: "Scheduled jobs and workflows that remove repetitive admin from your team's day.", icon: "flow" },
  ],
  bandPhoto: photos.code,
  bandTitle: { before: "Reliable back ends,", accent: "zero drama" },
  solutionsTitle: { before: "Node.js development for", accent: "connected businesses" },
  solutionsBody: [
    "Node.js lets us use TypeScript across the whole stack, which means faster development and fewer bugs between front end and back end.",
    "We design for security and reliability from the start, with input validation, logging, monitoring and automated tests, so your back end keeps running while you sleep.",
  ],
  capabilities: ["Node.js & TypeScript", "REST & GraphQL", "PostgreSQL & MongoDB", "Auth & security", "Cloud & serverless", "Monitoring & logging"],
  faqs: [
    { q: "What can a Node.js back end do for my website?", a: "It can power logins, bookings, payments, customer portals and integrations with your CRM or inventory, so your website does real work for your business." },
    { q: "Do you build serverless back ends?", a: "Yes. For many projects we use serverless functions on Vercel, AWS or Cloudflare, which scale automatically and keep hosting costs low." },
    { q: "Can you integrate my website with my CRM?", a: "Yes. We regularly connect websites to HubSpot, Salesforce, Zoho and other CRMs, so every lead lands in the right place with full details." },
  ],
});

export const laravel = custom({
  slug: "laravel-development",
  name: "Laravel Development",
  menu: "Laravel",
  metaTitle: "Laravel Web Application Development Services",
  metaDescription:
    "Laravel web application development for US businesses: portals, booking systems, admin panels and APIs built by American Website Co, bundled with SEO and social.",
  h1: { before: "Robust", accent: "Laravel", after: "web applications." },
  lead: "Custom Laravel applications, portals and admin panels with secure logins, clean data models and the business logic your off-the-shelf tools cannot handle.",
  heroPhoto: photos.teamTable,
  introTitle: "Laravel for custom business software on the web",
  subServices: [
    { title: "Custom Web Apps", body: "Booking systems, quoting tools and customer portals built around your exact process.", icon: "wrench" },
    { title: "Admin Panels", body: "Easy back offices for managing content, orders, users and reports in one place.", icon: "gauge" },
    { title: "APIs & Integrations", body: "Laravel APIs that connect your website, mobile apps and third-party services.", icon: "link" },
    { title: "Upgrades & Support", body: "Upgrade older Laravel or PHP projects and keep them secure and maintained.", icon: "shield" },
  ],
  bandPhoto: photos.whiteboard,
  bandTitle: { before: "Your process,", accent: "built in code" },
  solutionsTitle: { before: "Laravel development that", accent: "fits your workflow" },
  solutionsBody: [
    "Laravel is a mature, well-supported PHP framework with excellent tools for authentication, queues, email and payments, which lets us deliver dependable features quickly.",
    "We follow Laravel conventions, write automated tests and document everything, so your application stays easy to extend and any Laravel developer can pick it up.",
  ],
  capabilities: ["Laravel & PHP 8", "Livewire & Inertia", "MySQL & PostgreSQL", "Queues & scheduling", "Payments with Cashier", "Testing & deployment"],
  faqs: [
    { q: "When should I choose Laravel?", a: "Laravel is ideal for custom business applications such as portals, booking or quoting systems and admin panels, especially when you need complex logic and a reliable database." },
    { q: "Can you upgrade my old Laravel application?", a: "Yes. We review your code and dependencies, plan the upgrade path and test carefully, so you get current security updates without breaking features." },
    { q: "Can a Laravel app work alongside my marketing website?", a: "Yes. Many clients run a CMS or Next.js marketing site with a Laravel app for logged-in customers, connected by single sign-on and shared branding." },
  ],
});

export const customPages: ServiceA[] = [react, nextjs, vue, nodejs, laravel];
