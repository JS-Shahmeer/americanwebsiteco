import { photos, work } from "./site";

/* ------------------------------------------------------------------ */
/* Service pages (Module 3). Three page designs, two services each:     */
/*   A = deswave service page      -> Graphic Design, AI Solutions       */
/*   B = Highnote service page     -> Website Design, Web Development    */
/*   C = HashOne service page      -> SEO/GEO/AEO, Digital Marketing     */
/* Numbers on these pages describe deliverables, not client results.   */
/* ------------------------------------------------------------------ */

type Faq = { q: string; a: string };
type Base = {
  slug: string;
  name: string;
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
  industries: string[];
};

export type ServicePage = ServiceA | ServiceB | ServiceC;

const industries = ["Healthcare", "Dental", "Law Firms", "Restaurants", "Automotive", "Real Estate", "Home Services", "Retail & E-commerce", "Professional Services"];

export const graphicDesign: ServiceA = {
  template: "a",
  slug: "graphic-design",
  name: "Graphic Design & Branding",
  metaTitle: "Graphic Design & Branding Services",
  metaDescription:
    "Logo design, brand identity and marketing graphics for US businesses. American Website Co creates memorable brands that look consistent on your website, socials and print.",
  h1: { before: "Build a brand people", accent: "remember", after: "and trust." },
  lead: "Logos, brand identities and marketing graphics that make your business instantly recognizable, on your website, your socials and everything you print.",
  heroPhoto: photos.swatches,
  introTitle: "Design that makes your business unforgettable",
  subServices: [
    { title: "Logo Design", body: "A distinctive, versatile mark built to work at every size, from a favicon to a storefront sign.", icon: "pen" },
    { title: "Brand Identity", body: "Colors, typography and visual rules that make every touchpoint feel like the same confident business.", icon: "palette" },
    { title: "Marketing Graphics", body: "Social posts, ads, flyers and presentations designed to stop the scroll and drive action.", icon: "image" },
    { title: "Brand Guidelines", body: "A clear, practical guide so your team and partners use your brand correctly every time.", icon: "doc" },
  ],
  bandPhoto: photos.brandingMockup,
  bandTitle: { before: "Every touchpoint,", accent: "one clear brand" },
  solutionsTitle: { before: "Custom branding for", accent: "growing businesses" },
  solutionsBody: [
    "Great branding is more than a nice logo. We start by learning what makes your business different and who you want to attract, then turn that into a visual system that communicates it at a glance.",
    "Every identity we design is built for real use: it reads clearly on phones, prints cleanly and works across your website, Google Business Profile, social media and signage.",
  ],
  capabilities: ["Logo design", "Brand identity systems", "Brand guidelines", "Social media graphics", "Print & collateral", "Pitch decks & presentations"],
  facts: [
    { value: "3", label: "Logo concepts to start" },
    { value: "2–4", label: "Weeks for a full identity" },
    { value: "100%", label: "Ownership of final files" },
  ],
  faqs: [
    { q: "What do I get with a logo design project?", a: "You get three initial logo concepts, refinement rounds on your favorite, and final files in every format you need (SVG, PNG, PDF and EPS) in full color, one color and reversed versions." },
    { q: "How long does a brand identity take?", a: "A logo alone usually takes one to two weeks. A full identity with colors, typography, guidelines and templates typically takes two to four weeks." },
    { q: "Can you refresh my existing brand instead of starting over?", a: "Yes. We can modernize your current logo and visuals while keeping the recognition you have already built with customers." },
    { q: "Do I own the designs?", a: "Yes. Once the project is paid, you own the final artwork and can use it anywhere without extra licensing fees." },
    { q: "Can you also design my website to match the new brand?", a: "Yes. Branding and website design work best together, and we can roll your new identity straight into a website build." },
  ],
  cta: { before: "Ready for a brand that", accent: "stands out?" },
};

export const aiSolutions: ServiceA = {
  template: "a",
  slug: "ai-solutions",
  name: "AI Solutions",
  metaTitle: "AI Solutions for Small Businesses",
  metaDescription:
    "AI chat assistants, lead qualification and workflow automation for US businesses. American Website Co connects AI to your website and CRM so you answer faster and close more.",
  h1: { before: "Put AI to work", accent: "for your business", after: "today." },
  lead: "Chat assistants, lead qualification and workflow automation connected to your website and CRM, so you answer every enquiry faster and spend less time on busywork.",
  heroPhoto: photos.ai,
  introTitle: "Practical AI that saves time and wins customers",
  subServices: [
    { title: "AI Chat Assistants", body: "A website assistant trained on your services and FAQs that answers questions and books appointments around the clock.", icon: "chat" },
    { title: "Lead Qualification", body: "Smart forms and chat flows that score enquiries and send hot leads straight to your team.", icon: "target" },
    { title: "Workflow Automation", body: "Connect your forms, inbox, calendar and CRM so repetitive tasks happen automatically.", icon: "flow" },
    { title: "AI Content Systems", body: "On-brand drafts for service pages, emails and social posts, reviewed by people before anything goes live.", icon: "sparkle" },
  ],
  bandPhoto: photos.dashboardDark,
  bandTitle: { before: "Faster answers,", accent: "fewer missed leads" },
  solutionsTitle: { before: "AI built around", accent: "how you work" },
  solutionsBody: [
    "We start with the jobs that eat your team's time: answering the same questions, chasing leads, copying data between tools. Then we design AI and automation that handle them reliably, with clear hand-offs to a real person.",
    "Every solution is built with privacy in mind, uses well-supported platforms and comes with monitoring, so you always know what the AI is doing and how it is performing.",
  ],
  capabilities: ["Website chat assistants", "Appointment booking bots", "Lead scoring & routing", "CRM integrations", "Email & follow-up automation", "Reporting dashboards"],
  facts: [
    { value: "24/7", label: "Answers for website visitors" },
    { value: "2–6", label: "Weeks to launch a first workflow" },
    { value: "1", label: "Dashboard to see it all" },
  ],
  faqs: [
    { q: "What can an AI assistant do on my website?", a: "It can answer common questions about your services, prices and hours, collect contact details, qualify leads and book appointments, then hand the conversation to your team when needed." },
    { q: "Will the AI make things up?", a: "We limit the assistant to your approved content and add clear fallbacks, so when it does not know an answer it says so and offers to connect the visitor with a person." },
    { q: "Which tools can you connect?", a: "We commonly connect website forms, Google Workspace, Microsoft 365, calendars, HubSpot and other popular CRMs, plus thousands of apps through automation platforms." },
    { q: "Is my customer data safe?", a: "We use reputable providers, avoid sending sensitive data where it is not needed and document exactly where data goes, so you can meet your privacy obligations." },
    { q: "How much does an AI solution cost?", a: "Simple chat assistants and automations start small and grow with you. Use our website calculator or book a call and we will scope a fixed quote." },
  ],
  cta: { before: "Ready to let AI handle", accent: "the busywork?" },
};

export const webDesign: ServiceB = {
  template: "b",
  slug: "web-design",
  name: "Website Design",
  metaTitle: "Website Design Services for US Businesses",
  metaDescription:
    "Custom, mobile-first website design that turns visitors into customers. American Website Co designs fast, search-ready websites for small and growing US businesses.",
  h1: { before: "Website", accent: "Design" },
  lead: "Custom, mobile-first websites shaped around your customers and the one action you want them to take.",
  heroPhoto: photos.webDesign,
  platformsTitle: { before: "Our website", accent: "design services" },
  platforms: [
    { title: "Custom Website Design", body: "A one-of-a-kind design built around your brand, your customers and your goals, never a recycled template.", icon: "layers" },
    { title: "Website Redesign", body: "Modernize an outdated site, keep the rankings you have earned and fix what stops visitors from converting.", icon: "refresh" },
    { title: "Landing Page Design", body: "Focused, fast pages for ads and campaigns, designed and tested to turn clicks into calls and bookings.", icon: "target" },
  ],
  approachTitle: "Design that works as hard as you do",
  approachBody: [
    "We start with research: your customers, competitors and what people search for before they buy. That shapes a clear sitemap and a page structure that guides visitors to act.",
    "Then we design every page mobile-first, with readable type, fast-loading images and calls to action placed where people look. You review real designs, not vague mockups, before anything is built.",
  ],
  offerings: ["Mobile-first layouts", "UX research & wireframes", "Conversion-focused copy layout", "Accessible, readable design", "Brand-matched visuals", "Design systems for growth"],
  processPhoto: photos.teamTable,
  process: [
    { title: "Discovery and", accent: "Research", body: "We learn your goals, customers and competitors, and agree what success looks like." },
    { title: "Wireframes and", accent: "Structure", body: "We map every page and the path visitors take to call, book or buy." },
    { title: "Visual", accent: "Design", body: "We design the full site in your brand, mobile first, and refine it with your feedback." },
    { title: "Handoff and", accent: "Launch", body: "We build, test on every device and launch with analytics and SEO in place." },
  ],
  expertise: {
    title: "Websites that",
    accent: "convert visitors.",
    body: [
      "A well-designed website builds trust in seconds. Clear messaging, real photos and simple navigation tell visitors they are in the right place and make it easy to take the next step.",
      "Every design we deliver is planned around search too, so the same pages that convince customers also help Google and AI assistants understand and recommend your business.",
    ],
    photo: photos.wireframe,
  },
  faqPhoto: photos.tablet,
  faqs: [
    { q: "How much does website design cost?", a: "Most small-business websites cost between $299 and $1,799 depending on the number of pages and features. Use our website calculator for an instant estimate." },
    { q: "How long does it take to design a website?", a: "A one-page site usually takes about a week. A typical 5 to 7 page business website takes two to four weeks from kickoff to launch." },
    { q: "Will my website work on phones?", a: "Yes. We design mobile first and test every page on phones, tablets and desktops before launch." },
    { q: "Can you redesign my site without losing my Google rankings?", a: "Yes. We keep your best content, map old URLs to new ones with redirects and carry over your SEO settings so rankings are protected." },
    { q: "Do you write the website content?", a: "We can. Our copywriting pack covers page copy written for your customers and for search, or we can polish content you provide." },
  ],
  cta: { before: "Ready for a website that", accent: "wins customers?" },
};

export const webDevelopment: ServiceB = {
  template: "b",
  slug: "web-development",
  name: "Web Development",
  metaTitle: "Web Development Services | Next.js, WordPress & Shopify",
  metaDescription:
    "Fast, secure web development on Next.js, WordPress and Shopify. American Website Co builds websites and web apps that load in under a second and are easy to manage.",
  h1: { before: "Web", accent: "Development" },
  lead: "Fast, secure websites and web apps that load in a blink, rank well and are easy for your team to update.",
  heroPhoto: photos.code,
  platformsTitle: { before: "Our web", accent: "development services" },
  platforms: [
    { title: "WordPress", body: "Flexible, easy-to-manage websites on the world's most popular CMS, built with clean code and no bloated page builders.", icon: "globe" },
    { title: "Shopify", body: "Secure, high-converting online stores with custom themes, smooth checkout and product pages built for search.", icon: "cart" },
    { title: "Custom Development", body: "Next.js and headless builds for projects that need more speed, custom features or app-like experiences.", icon: "code" },
  ],
  approachTitle: "Built right, built fast, built to last",
  approachBody: [
    "We choose the platform that fits your business, not the other way round. Simple content sites get an easy CMS; stores get a proven commerce platform; complex projects get a modern custom stack.",
    "Every build follows the same standards: fast load times, clean semantic code, structured data, strong security and a setup your team can update without calling a developer.",
  ],
  offerings: ["Next.js & React builds", "WordPress development", "Shopify stores", "API & CRM integrations", "Speed optimization", "Ongoing care & updates"],
  processPhoto: photos.darkDesk,
  process: [
    { title: "Discovery and", accent: "Planning", body: "We confirm features, integrations and the right platform for your goals and budget." },
    { title: "Website", accent: "Development", body: "We build on a clean, modern stack with reusable components and an easy CMS." },
    { title: "Testing and", accent: "Quality", body: "We test speed, accessibility, forms and every device before anything goes live." },
    { title: "Deployment and", accent: "Launch", body: "We handle hosting, domain, SSL and redirects, then monitor the site after launch." },
  ],
  expertise: {
    title: "Expertise in",
    accent: "web development.",
    body: [
      "Speed is a feature. Our sites are built to pass Core Web Vitals, which keeps visitors on the page and gives you an edge in search.",
      "We write clean, documented code and use well-supported platforms, so your website stays secure, easy to maintain and ready to grow with your business.",
    ],
    photo: photos.dashboardScreen,
  },
  faqPhoto: photos.laptopStats,
  faqs: [
    { q: "Which platforms do you build on?", a: "We build on WordPress, Shopify and modern custom stacks such as Next.js and React, and recommend the one that best fits your goals, budget and team." },
    { q: "Will I be able to update the website myself?", a: "Yes. Every site comes with an easy content editor and a short training session, so you can change text, images and blog posts without code." },
    { q: "How fast will my website be?", a: "We aim for pages that load in about a second on a good connection and pass Google's Core Web Vitals on mobile." },
    { q: "Can you help with hosting, domain and launch?", a: "Yes. We set up hosting, connect your domain, install SSL, add redirects and monitor the site after launch." },
    { q: "Will I own the website and its code?", a: "Yes. Once the project is paid you own the website, its content and its code." },
  ],
  cta: { before: "Ready to build something", accent: "fast and reliable?" },
};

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
      { tab: "Audit & Research", title: "Audit & research", body: "We audit your site, rankings, competitors and how AI assistants currently describe you, then find the keywords and questions that bring customers.", photo: photos.analytics },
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
  industries,
  faqs: [
    { q: "What is the difference between SEO, GEO and AEO?", a: "SEO helps your site rank in Google and Bing. GEO (generative engine optimization) helps AI tools like ChatGPT, Gemini and Perplexity understand and cite your business. AEO (answer engine optimization) structures content so it can be used as a direct answer in featured snippets, AI Overviews and voice search." },
    { q: "How long does SEO take to work?", a: "Technical fixes can help within weeks, while competitive rankings usually build over three to six months. We report progress monthly so you can see momentum early." },
    { q: "Do you guarantee first-page rankings?", a: "No honest agency can guarantee rankings, because search engines control the results. We commit to proven methods, clear reporting and steady improvement." },
    { q: "Do you help with Google Business Profile?", a: "Yes. Local SEO includes optimizing your profile, categories, photos and posts, plus a strategy for earning more genuine reviews." },
    { q: "Can you optimize a website you did not build?", a: "Yes. We can audit and improve any website, and we will tell you honestly if a rebuild would deliver better results." },
  ],
  cta: { before: "Ready to be found on", accent: "Google and AI?" },
};

export const marketing: ServiceC = {
  template: "c",
  slug: "marketing",
  name: "Digital Marketing",
  metaTitle: "Digital Marketing Services for Small Businesses",
  metaDescription:
    "Paid search, social ads, email and local marketing measured against leads and revenue. American Website Co runs digital marketing for small and growing US businesses.",
  h1: { before: "Digital", accent: "Marketing" },
  lead: "Paid search, social ads and email campaigns measured against leads and revenue, not vanity metrics.",
  heroPhoto: photos.presentation,
  intro: {
    before: "Reach the",
    accent: "right customers",
    after: "at the right time.",
    sub: "Campaigns that pay for themselves.",
    body: "Marketing should bring in more business than it costs. We plan campaigns around your best customers and most profitable services, then run them across Google, Meta and email with tracking in place from day one. Landing pages, ad copy and follow-up are built together, so every click has the best chance of becoming a call, booking or sale, and you always know which channels are working.",
    photo: photos.sofaAnalytics,
  },
  facts: [
    { value: "1 dashboard", label: "Leads, spend and cost per lead from every channel in one place.", wide: true },
    { value: "Weekly", label: "Optimization of bids, audiences and ads." },
    { value: "Monthly", label: "Clear reports and a call to plan what's next." },
    { value: "No long contracts", label: "Month-to-month plans, so we earn your business every month.", wide: true },
  ],
  featuresTitle: "Reach more. Convert more. Grow faster.",
  featuresSub: "Full-funnel marketing for growing businesses",
  featuresBody: "We combine paid and owned channels so new visitors find you, return and become customers, with every step tracked back to revenue.",
  features: [
    { title: "Google Ads", body: "Search and Performance Max campaigns that put you in front of people ready to buy, with tight budgets and negative keywords.", icon: "search" },
    { title: "Social Media Ads", body: "Facebook and Instagram campaigns with scroll-stopping creative, retargeting and audiences built from your best customers.", icon: "megaphone" },
    { title: "Email Marketing", body: "Welcome series, follow-ups and newsletters that turn one-time visitors into repeat customers.", icon: "mail" },
    { title: "Landing Pages", body: "Fast, focused pages for every campaign, tested to raise conversion rates and lower your cost per lead.", icon: "target" },
    { title: "Conversion Tracking", body: "Calls, forms and sales tracked with GA4 and ad platform tags, so you know exactly what each channel returns.", icon: "chart" },
    { title: "Reputation & Reviews", body: "Simple systems that ask happy customers for reviews and help you respond professionally to every one.", icon: "star" },
  ],
  ctaCard: {
    title: "Ready to turn ad spend into revenue?",
    body: "Get a free review of your current campaigns or a launch plan for new ones, with clear budgets, targets and timelines.",
    photo: photos.presenter,
  },
  blueprint: {
    before: "Our",
    accent: "blueprint",
    after: "for profitable campaigns",
    body: "Every campaign follows the same disciplined process, so spend goes where it performs and results improve month after month.",
    steps: [
      { tab: "Research & Strategy", title: "Research & strategy", body: "We study your customers, competitors and margins, then set targets for cost per lead and return on ad spend.", photo: photos.whiteboard },
      { tab: "Tracking Setup", title: "Tracking setup", body: "We install GA4, call tracking and ad platform tags so every lead and sale is measured from the first click.", photo: photos.dashboardScreen },
      { tab: "Creative & Pages", title: "Creative & landing pages", body: "We write ads, design creative and build landing pages that match each audience and offer.", photo: photos.brandingMockup },
      { tab: "Launch & Optimize", title: "Launch & optimize", body: "We launch carefully, then adjust bids, audiences and creative every week based on real results.", photo: photos.laptopStats },
      { tab: "Report & Scale", title: "Report & scale", body: "Monthly reports show what worked and where to invest next, so you can scale the winners with confidence.", photo: photos.highFive },
    ],
  },
  why: [
    { title: "Measured in", accent: "leads and revenue", body: "We report on calls, bookings and sales, not just clicks and impressions." },
    { title: "Website and ads", accent: "under one roof", body: "The same team builds your landing pages and runs your ads, so nothing gets lost between agencies." },
    { title: "Month-to-month,", accent: "no lock-in", body: "No long contracts. If the numbers are not working, we change the plan together." },
  ],
  industries,
  faqs: [
    { q: "How much should I spend on ads?", a: "It depends on your market and goals. We usually recommend a test budget large enough to gather data in the first month, then scale the campaigns that hit your cost-per-lead target." },
    { q: "Which channels are right for my business?", a: "For most local service businesses, Google Search and Maps capture ready-to-buy customers, while Meta ads and email build demand and repeat business. We recommend a mix after reviewing your goals." },
    { q: "How soon will I see results?", a: "Paid search can bring leads within days of launch. Social and email usually improve over the first one to three months as we test and refine." },
    { q: "Do you require a long contract?", a: "No. Our marketing plans are month to month, and you keep ownership of your ad accounts and data." },
    { q: "Do you build landing pages too?", a: "Yes. Landing pages are part of our service, because a strong page often matters more to results than the ad itself." },
  ],
  cta: { before: "Ready to grow with", accent: "marketing that pays?" },
};

export const servicePages: ServicePage[] = [webDesign, webDevelopment, seo, graphicDesign, marketing, aiSolutions];

/** Sample projects shown on the Highnote-style pages (same PLACEHOLDER items as the homepage Work section). */
export const portfolio = work;

export const servicesIndex = {
  metaTitle: "Services | Web Design, Development, SEO & AI",
  metaDescription:
    "Website design, web development, SEO/GEO/AEO, branding, digital marketing and AI solutions for US businesses, from one senior team at American Website Co.",
  h1: { before: "Everything you need to", accent: "grow online" },
  lead: "Strategy, design, development and marketing under one roof. Pick a service to see exactly what is included, or combine them for one joined-up plan.",
};
