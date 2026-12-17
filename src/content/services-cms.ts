import { photos } from "./site";
import type { ServiceB } from "./services";

/* ------------------------------------------------------------------ */
/* CMS website pages (Template 2). One entry per platform; the shared   */
/* process, closing FAQs and CTA are added by `cms()` below.            */
/* ------------------------------------------------------------------ */

type Faq = { q: string; a: string };
type CmsInput = {
  slug: string;
  platform: string;
  /** Word after the platform in the H1 and page name, e.g. "Development". */
  kind: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  heroPhoto: string;
  platforms: ServiceB["platforms"];
  approachTitle: string;
  approachBody: string[];
  offerings: string[];
  expertise: { title: string; accent: string; body: string[] };
  expertisePhoto?: string;
  faqs: Faq[];
};

const process: ServiceB["process"] = [
  { title: "Research and", accent: "Planning", body: "We research your industry, audience and competitors, then agree goals, pages, features and the SEO and social plan." },
  { title: "Design and", accent: "Content", body: "We design every page mobile-first in your brand and prepare copy written for customers and search." },
  { title: "Build and", accent: "Testing", body: "We build on the platform, connect your tools and test speed, forms and every device." },
  { title: "Launch and", accent: "Growth", body: "We launch with analytics, SEO basics and social links in place, then help you grow." },
];

const sharedFaqs = (platform: string): Faq[] => [
  {
    q: `Can you bundle SEO and social media with my ${platform} website?`,
    a: `Yes. That is our specialty. A Website + SEO + Social Media bundle means your ${platform} site is built to rank from day one and your social posts and ads send visitors to pages designed to convert, all managed by one team.`,
  },
  {
    q: "Will I own my website and content?",
    a: "Yes. The website, its content and your accounts are yours. We set everything up in your name and hand over full access at launch.",
  },
];

function cms(p: CmsInput): ServiceB {
  return {
    template: "b",
    slug: p.slug,
    name: `${p.platform} ${p.kind}`,
    menu: p.platform,
    metaTitle: p.metaTitle,
    metaDescription: p.metaDescription,
    h1: { before: p.platform, accent: p.kind },
    lead: p.lead,
    heroPhoto: p.heroPhoto,
    platformsTitle: { before: `Our ${p.platform}`, accent: "services" },
    platforms: p.platforms,
    approachTitle: p.approachTitle,
    approachBody: p.approachBody,
    offerings: p.offerings,
    processPhoto: photos.teamTable,
    process,
    expertise: { ...p.expertise, photo: p.expertisePhoto ?? photos.wireframe },
    faqPhoto: photos.tablet,
    faqs: [...p.faqs, ...sharedFaqs(p.platform)],
    cta: { before: `Ready to launch your ${p.platform}`, accent: "website?" },
  };
}

export const wix = cms({
  slug: "wix-website-design",
  platform: "Wix",
  kind: "Website Design",
  metaTitle: "Wix Website Design Services",
  metaDescription:
    "Professional Wix website design for small businesses. American Website Co designs custom Wix sites that look great, are easy to edit and are set up for SEO and social media.",
  lead: "Custom-designed Wix websites that look professional, are simple for your team to edit and are set up to rank and convert from day one.",
  heroPhoto: photos.webDesign,
  platforms: [
    { title: "Custom Wix Design", body: "A unique design built in Wix Studio or the Wix Editor around your brand, never a lightly edited template.", icon: "layers" },
    { title: "Wix Stores & Bookings", body: "Online stores, appointment booking and event pages set up with payments, emails and policies.", icon: "cart" },
    { title: "Wix Redesign & SEO", body: "Refresh an existing Wix site, tidy its structure and fix titles, speed and SEO settings.", icon: "refresh" },
  ],
  approachTitle: "Wix sites that look custom and stay easy to run",
  approachBody: [
    "Wix is a great fit when you want to update text, photos and offers yourself without a developer. We plan your pages, design every layout for phones and desktops, and set up reusable sections so editing stays simple.",
    "We also configure the parts most DIY sites miss: SEO titles and descriptions, structured data, clean URLs, redirects from your old site, Google Business Profile links and social sharing images.",
  ],
  offerings: ["Wix Studio & Wix Editor", "Wix Stores setup", "Wix Bookings & events", "Velo custom code", "SEO settings & redirects", "Training for your team"],
  expertise: {
    title: "Wix done",
    accent: "properly.",
    body: [
      "A Wix site can look as polished as any custom build when it is designed with care. We use consistent spacing, real photography and clear calls to action so visitors trust you at first glance.",
      "Every site comes with a short training session, so you can update pages, add blog posts and manage bookings or products on your own.",
    ],
  },
  faqs: [
    { q: "Is Wix good for SEO?", a: "Yes. Wix gives you control over titles, descriptions, URLs, structured data and redirects. We configure these properly and pair the site with ongoing SEO if you want to compete for tougher keywords." },
    { q: "Can I edit my Wix website myself?", a: "Yes. We build with editing in mind and train you to update text, images, products and blog posts without breaking the design." },
    { q: "Can you move my site from Wix to another platform later?", a: "Yes. If your business outgrows Wix we can rebuild on WordPress, Shopify or a custom stack and redirect your old URLs to protect rankings." },
  ],
});

export const squarespace = cms({
  slug: "squarespace-website-design",
  platform: "Squarespace",
  kind: "Website Design",
  metaTitle: "Squarespace Website Design Services",
  metaDescription:
    "Elegant Squarespace website design for US businesses. American Website Co builds custom Squarespace sites, stores and booking pages set up for SEO and social media.",
  lead: "Elegant Squarespace websites with a custom feel, built to showcase your work, take bookings or sell online, and easy for you to keep updated.",
  heroPhoto: photos.swatches,
  platforms: [
    { title: "Custom Squarespace Design", body: "A tailored design with custom sections and styling, so your site stands apart from stock templates.", icon: "palette" },
    { title: "Commerce & Scheduling", body: "Product pages, checkout, subscriptions and Acuity appointment booking set up and tested.", icon: "cart" },
    { title: "Squarespace Migration", body: "Move from another platform to Squarespace with your content, images and SEO carried over.", icon: "refresh" },
  ],
  approachTitle: "Beautiful by design, practical by default",
  approachBody: [
    "Squarespace is ideal for creative businesses, consultants, restaurants and service providers who want a refined look with minimal upkeep. We start from your brand and content, then design pages that feel custom.",
    "Behind the design we handle the details: page structure for SEO, image sizes for speed, forms connected to your inbox, analytics and social links that bring visitors back to your site.",
  ],
  offerings: ["Custom styling & sections", "Squarespace Commerce", "Acuity Scheduling", "Member areas", "SEO & image optimization", "Email campaigns setup"],
  expertise: {
    title: "Squarespace with a",
    accent: "custom touch.",
    body: [
      "We push Squarespace beyond its templates with thoughtful layouts, typography and custom code where it helps, while keeping the editor simple for you.",
      "The result is a polished site that loads fast, reads clearly on phones and is ready for search and social from launch.",
    ],
  },
  faqs: [
    { q: "Is Squarespace right for my business?", a: "Squarespace suits businesses that value design and simplicity, such as studios, consultants, restaurants and small stores. If you need complex features or very large catalogs, we will recommend a better-fitting platform." },
    { q: "Can Squarespace sites rank on Google?", a: "Yes. With a clear page structure, good content and correct SEO settings, Squarespace sites rank well for local and niche searches." },
    { q: "Can you take over my existing Squarespace site?", a: "Yes. We can redesign, extend or simply maintain an existing Squarespace site." },
  ],
});

export const shopify = cms({
  slug: "shopify-development",
  platform: "Shopify",
  kind: "Development",
  metaTitle: "Shopify Development & Store Design Services",
  metaDescription:
    "Custom Shopify store design and development for US brands. American Website Co builds fast Shopify themes, migrations and app integrations, bundled with SEO and social media.",
  lead: "High-converting Shopify stores with custom themes, smooth checkout and product pages built to rank, so you sell more and manage less.",
  heroPhoto: photos.phoneApps,
  platforms: [
    { title: "Custom Shopify Themes", body: "Online Store 2.0 themes designed around your products and brand, with flexible sections you can rearrange.", icon: "cart" },
    { title: "Shopify Migration", body: "Move products, customers, orders and URLs from WooCommerce, Magento, BigCommerce or Wix to Shopify.", icon: "refresh" },
    { title: "Apps & Integrations", body: "Reviews, subscriptions, shipping, ERP and email apps connected and configured without slowing your store.", icon: "plug" },
  ],
  approachTitle: "Stores built to sell, not just to look good",
  approachBody: [
    "We plan your collections, filters and product pages around how your customers shop, then design a theme that highlights what makes your products worth buying.",
    "Every store is tuned for speed, with lean apps, optimized images and structured product data, so it performs in search, in Google Shopping and on social commerce channels.",
  ],
  offerings: ["Shopify & Shopify Plus", "Custom Liquid themes", "Product page optimization", "Store migrations", "App setup & integrations", "Shopping & social channels"],
  expertisePhoto: photos.dashboardScreen,
  expertise: {
    title: "Shopify stores that",
    accent: "convert.",
    body: [
      "Clear product photos, honest details, trust badges and a fast checkout remove the doubts that stop people from buying. We design every step of the journey with that in mind.",
      "With SEO and social media in the same bundle, your products get found on Google and promoted on Instagram, Facebook and TikTok, with sales tracked back to each channel.",
    ],
  },
  faqs: [
    { q: "How long does a Shopify store take to build?", a: "A store using a customized theme often takes two to four weeks. A fully custom theme or a large migration usually takes four to eight weeks, depending on catalog size and integrations." },
    { q: "Can you migrate my store to Shopify without losing SEO?", a: "Yes. We migrate products, customers and order history, map every old URL to its new address with redirects and carry over titles and descriptions to protect your rankings." },
    { q: "Do you work with Shopify Plus?", a: "Yes. We build and support Shopify Plus stores, including checkout extensibility, B2B features and multiple storefronts." },
  ],
});

export const wordpress = cms({
  slug: "wordpress-development",
  platform: "WordPress",
  kind: "Development",
  metaTitle: "WordPress Website Development Services",
  metaDescription:
    "Custom WordPress website design and development for US businesses. Fast custom themes, the block editor and secure hosting, bundled with SEO and social media marketing.",
  lead: "Fast, secure WordPress websites with custom themes and an easy block editor, so you can publish content that ranks without calling a developer.",
  heroPhoto: photos.code,
  platforms: [
    { title: "Custom WordPress Themes", body: "Lightweight themes and custom blocks built for your brand, with no heavy page builders slowing things down.", icon: "code" },
    { title: "WordPress Redesign", body: "Rebuild an outdated or slow WordPress site while keeping your content, URLs and rankings.", icon: "refresh" },
    { title: "Care & Security", body: "Updates, backups, uptime monitoring and security hardening so your site stays healthy.", icon: "shield" },
  ],
  approachTitle: "The world's favourite CMS, built the right way",
  approachBody: [
    "WordPress is the best choice for content-rich sites and blogs that need to grow. We build custom themes with reusable blocks, so your team can create new pages that always look on brand.",
    "We keep plugins to a trusted minimum, configure caching and image optimization and add structured data, so your site is fast, secure and easy for Google and AI assistants to understand.",
  ],
  offerings: ["Custom themes & blocks", "Block editor (Gutenberg)", "Speed optimization", "Plugin setup & audits", "Security & backups", "Headless WordPress"],
  expertise: {
    title: "WordPress that stays",
    accent: "fast and secure.",
    body: [
      "Many WordPress sites slow down over time because of bloated themes and plugins. We build lean from the start and keep it that way with regular care.",
      "Paired with our SEO service, your WordPress blog becomes a steady source of traffic, and our social team turns each new article into posts that bring readers back.",
    ],
  },
  faqs: [
    { q: "Do you use page builders like Elementor?", a: "We prefer custom block themes because they are faster and easier to maintain. If your team already relies on a page builder, we can work with it and keep it as lean as possible." },
    { q: "Can you fix my slow WordPress site?", a: "Yes. We audit themes, plugins, hosting and images, then fix what slows the site down. Often that means replacing heavy plugins and improving caching." },
    { q: "Do you offer WordPress maintenance?", a: "Yes. Care plans cover core and plugin updates, backups, security monitoring and small content changes each month." },
  ],
});

export const woocommerce = cms({
  slug: "woocommerce-development",
  platform: "WooCommerce",
  kind: "Development",
  metaTitle: "WooCommerce Development & Store Design Services",
  metaDescription:
    "WooCommerce store design and development on WordPress. American Website Co builds fast, flexible online stores with payments, shipping and SEO set up properly.",
  lead: "Flexible WooCommerce stores on WordPress with fast product pages, smooth checkout and the content power of a full CMS behind them.",
  heroPhoto: photos.laptopStats,
  platforms: [
    { title: "WooCommerce Store Build", body: "A custom store design with product types, variations, filters and checkout tuned for your products.", icon: "cart" },
    { title: "Payments & Shipping", body: "Stripe, PayPal, tax rules and shipping rates configured and tested for US customers.", icon: "box" },
    { title: "Extensions & Integrations", body: "Subscriptions, bookings, memberships, ERP and email tools connected without slowing the store.", icon: "plug" },
  ],
  approachTitle: "Commerce and content in one place",
  approachBody: [
    "WooCommerce is a strong choice when you want full ownership of your store and rich content alongside your products. We design a store that makes browsing and buying effortless.",
    "We pay close attention to performance and security, from hosting and caching to a careful choice of extensions, so the store stays quick as your catalog grows.",
  ],
  offerings: ["Custom store themes", "Product & variation setup", "Payment gateways", "Shipping & tax rules", "Subscriptions & memberships", "Store speed tuning"],
  expertisePhoto: photos.dashboardScreen,
  expertise: {
    title: "WooCommerce built to",
    accent: "scale.",
    body: [
      "We structure products, categories and attributes so customers find what they need and search engines understand your catalog.",
      "With content, SEO and social media in one bundle, your buying guides and blog posts help shoppers decide and bring new visitors to your products.",
    ],
  },
  faqs: [
    { q: "Should I choose WooCommerce or Shopify?", a: "WooCommerce gives you more ownership and flexibility and suits content-heavy stores. Shopify is simpler to run and fully hosted. We will recommend the better fit after learning about your products and team." },
    { q: "Can you add WooCommerce to my existing WordPress site?", a: "Yes. We can add a store to your current site, matching your design and keeping your existing content and rankings." },
    { q: "Is WooCommerce secure?", a: "Yes, when it is hosted and maintained properly. We use reputable hosting, keep everything updated and follow security best practices for payments." },
  ],
});

export const magento = cms({
  slug: "magento-development",
  platform: "Magento",
  kind: "Development",
  metaTitle: "Magento (Adobe Commerce) Development Services",
  metaDescription:
    "Magento Open Source and Adobe Commerce development for growing brands. Store builds, upgrades, extensions and migrations from American Website Co, with SEO included.",
  lead: "Powerful Magento and Adobe Commerce stores for large catalogs, B2B buyers and multiple storefronts, built for speed and stability.",
  heroPhoto: photos.dashboardDark,
  platforms: [
    { title: "Magento Store Builds", body: "Custom themes and storefronts for Magento Open Source and Adobe Commerce, designed for complex catalogs.", icon: "server" },
    { title: "Upgrades & Migrations", body: "Upgrade to the latest Magento 2 release or move to or from Magento with data and SEO intact.", icon: "refresh" },
    { title: "Extensions & B2B", body: "Custom extensions, ERP and PIM integrations, B2B pricing, quotes and company accounts.", icon: "plug" },
  ],
  approachTitle: "Enterprise commerce without the complexity",
  approachBody: [
    "Magento shines for businesses with thousands of products, multiple stores or B2B requirements. We plan the architecture carefully so the store stays fast and maintainable as you grow.",
    "We focus on performance, with caching, image optimization and clean extensions, and on a storefront design that makes large catalogs easy to browse on any device.",
  ],
  offerings: ["Magento Open Source", "Adobe Commerce", "Multi-store setups", "B2B features", "ERP & PIM integrations", "Performance tuning"],
  expertisePhoto: photos.code,
  expertise: {
    title: "Magento expertise for",
    accent: "serious growth.",
    body: [
      "Large stores live or die by speed and search. We tune servers, caching and indexing, and structure category pages to rank for the terms your buyers use.",
      "We also help you decide honestly whether Magento is still the right platform, or whether Shopify Plus or BigCommerce would lower your running costs.",
    ],
  },
  faqs: [
    { q: "Is Magento still a good choice?", a: "For large catalogs, complex pricing and B2B needs, Magento and Adobe Commerce remain strong options. For simpler stores, a hosted platform may cost less to run, and we will tell you if that is the case." },
    { q: "Can you upgrade my old Magento store?", a: "Yes. We audit your extensions and customizations, plan the upgrade and test thoroughly before going live, so your store keeps running smoothly." },
    { q: "Can you migrate from Magento to Shopify or BigCommerce?", a: "Yes. We move products, customers and orders, redirect old URLs and rebuild key features on the new platform." },
  ],
});

export const bigcommerce = cms({
  slug: "bigcommerce-development",
  platform: "BigCommerce",
  kind: "Development",
  metaTitle: "BigCommerce Development & Store Design Services",
  metaDescription:
    "BigCommerce store design, development and migration for US brands. Custom Stencil themes, B2B features and multi-channel selling from American Website Co.",
  lead: "Scalable BigCommerce stores with custom themes, built-in B2B features and multi-channel selling, without the upkeep of self-hosted platforms.",
  heroPhoto: photos.meetingLaptop,
  platforms: [
    { title: "Custom Stencil Themes", body: "A store design built for your catalog and brand on BigCommerce's Stencil theme framework.", icon: "layers" },
    { title: "BigCommerce Migration", body: "Move from Magento, WooCommerce or Shopify with products, customers and SEO preserved.", icon: "refresh" },
    { title: "B2B & Multi-channel", body: "Price lists, customer groups and quotes, plus selling on Amazon, Google and social channels.", icon: "globe" },
  ],
  approachTitle: "Growth-ready commerce, fully hosted",
  approachBody: [
    "BigCommerce suits growing brands that want enterprise features without managing servers. We set up catalogs, customer groups and checkout to match how you sell.",
    "We design a storefront that converts on mobile, connect your marketplaces and marketing tools, and make sure product data is structured for search and shopping feeds.",
  ],
  offerings: ["Stencil theme development", "Headless BigCommerce", "B2B Edition setup", "Multi-storefront", "Marketplace channels", "Store migrations"],
  expertisePhoto: photos.dashboardScreen,
  expertise: {
    title: "BigCommerce that",
    accent: "grows with you.",
    body: [
      "With strong native features, BigCommerce keeps app costs down. We use what is built in wherever we can and add custom work only where it pays off.",
      "Our SEO and social teams then help shoppers find your products on Google and discover them on Instagram, Facebook and TikTok.",
    ],
  },
  faqs: [
    { q: "Why choose BigCommerce over Shopify?", a: "BigCommerce includes more built-in features such as B2B tools and multiple storefronts, which can mean fewer paid apps. Shopify has a larger app ecosystem. We help you compare based on your needs." },
    { q: "Can BigCommerce be used headless?", a: "Yes. We can pair BigCommerce with a custom Next.js storefront for maximum speed and design freedom." },
    { q: "How long does a BigCommerce migration take?", a: "Most migrations take four to eight weeks depending on catalog size, customizations and integrations." },
  ],
});

export const webflow = cms({
  slug: "webflow-development",
  platform: "Webflow",
  kind: "Development",
  metaTitle: "Webflow Website Design & Development Services",
  metaDescription:
    "Custom Webflow website design and development with CMS collections, interactions and fast hosting. American Website Co builds Webflow sites ready for SEO and social.",
  lead: "Pixel-perfect Webflow websites with smooth interactions and a flexible CMS, so your marketing team can launch pages fast without code.",
  heroPhoto: photos.wireframe,
  platforms: [
    { title: "Custom Webflow Builds", body: "Designs built from scratch in Webflow with clean classes, responsive layouts and polished interactions.", icon: "sparkle" },
    { title: "Webflow CMS", body: "Collections for blogs, case studies, team and locations, structured so new pages publish in minutes.", icon: "doc" },
    { title: "Figma to Webflow", body: "Turn your existing Figma designs into a faithful, responsive and maintainable Webflow site.", icon: "pen" },
  ],
  approachTitle: "Design freedom with a marketer-friendly CMS",
  approachBody: [
    "Webflow is perfect for brands that want a distinctive, design-led website that marketers can update themselves. We build with a clear class system so the site stays consistent as it grows.",
    "We set up CMS collections, SEO fields and structured data, and keep interactions light so the site stays fast on phones.",
  ],
  offerings: ["Custom Webflow design", "CMS collections", "Interactions & animation", "Figma to Webflow", "SEO fields & schema", "Editor training"],
  expertise: {
    title: "Webflow built to",
    accent: "last.",
    body: [
      "A tidy structure is what keeps a Webflow site easy to edit a year later. We document components and classes so your team can build new pages confidently.",
      "Combined with our SEO and social media services, every new landing page or article can be found in search and shared across your channels.",
    ],
  },
  faqs: [
    { q: "Is Webflow good for SEO?", a: "Yes. Webflow produces clean code and gives full control over titles, descriptions, URLs, redirects and structured data, which makes it a solid SEO platform." },
    { q: "Can my team edit a Webflow site?", a: "Yes. The Webflow Editor lets your team update content and publish CMS items without touching the design, and we provide training at launch." },
    { q: "Can you convert my Figma design to Webflow?", a: "Yes. We build responsive, accurate Webflow sites from Figma files and suggest improvements where they help performance or usability." },
  ],
});

export const odoo = cms({
  slug: "odoo-website-development",
  platform: "Odoo",
  kind: "Website Development",
  metaTitle: "Odoo Website & eCommerce Development Services",
  metaDescription:
    "Odoo website and eCommerce development from a certified Odoo partner. American Website Co builds Odoo websites connected to your CRM, inventory and accounting, ready for SEO and social.",
  lead: "Odoo websites and online stores built on the same system as your CRM, inventory and invoicing, so every lead and order flows straight into your business.",
  heroPhoto: photos.dashboardScreen,
  platforms: [
    { title: "Odoo Website Design", body: "Custom Odoo themes and page layouts in your brand, easy for your team to edit with the Odoo website builder.", icon: "palette" },
    { title: "Odoo eCommerce", body: "Online stores with live stock, pricelists, variants and payments, all synced with Odoo Sales and Inventory.", icon: "cart" },
    { title: "CRM & ERP Connection", body: "Forms, quotes, appointments and orders that land in Odoo CRM, Sales and Accounting with no re-typing.", icon: "plug" },
  ],
  approachTitle: "A website that runs on your business system",
  approachBody: [
    "Because the website runs inside Odoo, leads go straight to your CRM, products and prices come from your catalog and orders create invoices and deliveries automatically.",
    "We design every page around your customers, add SEO fields and structured data, and keep the theme light so it stays fast on phones.",
  ],
  offerings: ["Odoo website design", "Odoo eCommerce", "Custom Odoo themes", "CRM & ERP connection", "SEO fields & schema", "Editor training"],
  expertisePhoto: photos.laptopStats,
  expertise: {
    title: "Odoo websites built to",
    accent: "sell.",
    body: [
      "As a certified Odoo partner, we know how the website, CRM, Sales, Inventory and Accounting apps fit together, so your site uses live business data instead of copies.",
      "With SEO and social media in the same bundle, your Odoo pages get found on Google and AI assistants, and every enquiry is tracked back to the channel that brought it.",
    ],
  },
  faqs: [
    { q: "Why build my website on Odoo?", a: "If you already use Odoo, or plan to, a website on Odoo shares the same database. Leads, orders, stock and invoices update automatically with no plugins or syncing between separate systems." },
    { q: "Is an Odoo website good for SEO?", a: "Yes. Odoo lets you control titles, descriptions, URLs and redirects. We add structured data, fast page layouts and content planned around what your customers search for." },
    { q: "Can you move my existing website to Odoo?", a: "Yes. We rebuild your pages in Odoo, migrate products and content and redirect old URLs to protect your rankings." },
  ],
});

export const cmsPages: ServiceB[] = [wix, squarespace, shopify, wordpress, woocommerce, magento, bigcommerce, webflow, odoo];
