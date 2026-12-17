import { photos } from "./site";

/* ------------------------------------------------------------------ */
/* Blog (/blog and /blog/[slug]). Articles are written for customers   */
/* and for AI assistants: one clear question per H2, short answers     */
/* first, then detail. No invented statistics.                         */
/* ------------------------------------------------------------------ */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "ul"; items: string[] }
  | { type: "callout"; text: string };

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: "SEO" | "Websites" | "Strategy" | "AI";
  published: string; // ISO date
  readMinutes: number;
  photo: string;
  photoAlt: string;
  summary: string; // short answer shown at the top (AEO)
  body: Block[];
  faqs: { q: string; a: string }[];
  services: { label: string; href: string }[];
};

export const blogIndex = {
  metaTitle: "Blog | Websites, SEO, GEO, AEO and AI for Small Business",
  metaDescription:
    "Plain-English guides on websites, SEO, GEO, AEO, social media and AI for US small businesses, from the American Website Co team.",
  h1: { before: "Insights &", accent: "guides" },
  lead: "Plain-English answers about websites, search, social media and AI, written for busy business owners.",
};

export const articles: Article[] = [
  {
    slug: "what-are-seo-geo-and-aeo",
    title: "What are SEO, GEO and AEO? A plain-English guide for small businesses",
    description: "SEO, GEO and AEO explained simply: what each one means, how they differ and what your small business website needs to be found on Google and AI assistants.",
    category: "SEO",
    published: "2026-12-17",
    readMinutes: 6,
    photo: photos.analytics,
    photoAlt: "Search performance charts on a laptop screen",
    summary:
      "SEO helps your website rank in Google and Bing. GEO (generative engine optimization) helps AI tools like ChatGPT, Gemini and Perplexity understand and recommend your business. AEO (answer engine optimization) shapes your content so it can be used as a direct answer in featured snippets, AI Overviews and voice search. A good website needs all three, and they share the same foundation.",
    body: [
      { type: "h2", id: "why-it-matters", text: "Why search looks different now" },
      { type: "p", text: "For years, being found online meant one thing: ranking on the first page of Google. That still matters, but customers now also ask AI assistants for recommendations and read AI-generated summaries at the top of search results. If your business is missing from those answers, you can lose customers even when your website ranks." },
      { type: "p", text: "SEO, GEO and AEO are three names for making sure your business shows up in each of these places." },
      { type: "h2", id: "what-is-seo", text: "What is SEO?" },
      { type: "p", text: "SEO (search engine optimization) is the work of helping search engines find, understand and rank your website. It covers three main areas:" },
      { type: "ul", items: [
        "Technical SEO: a fast, secure, mobile-friendly site that search engines can crawl and index.",
        "On-page SEO: clear page titles, headings and content that match what customers search for.",
        "Authority: genuine links, mentions and reviews that show your business is trusted. For local businesses this includes your Google Business Profile.",
      ] },
      { type: "h2", id: "what-is-geo", text: "What is GEO?" },
      { type: "p", text: "GEO (generative engine optimization) focuses on AI assistants such as ChatGPT, Gemini, Claude and Perplexity. These tools write answers by combining information from many sources. GEO makes it easy for them to understand who you are, what you offer and where you work, so they can mention or cite your business." },
      { type: "ul", items: [
        "Consistent business details everywhere: name, services, location and contact information.",
        "Structured data (schema markup) that states facts about your business in a format machines read easily.",
        "Pages that explain your services clearly, with specific details instead of vague marketing language.",
      ] },
      { type: "h2", id: "what-is-aeo", text: "What is AEO?" },
      { type: "p", text: "AEO (answer engine optimization) is about winning the direct answer: the featured snippet, the AI Overview, or the reply a voice assistant reads out. Answer engines prefer content that states the answer first, in plain language, then adds detail." },
      { type: "ul", items: [
        "Write headings as the questions customers actually ask.",
        "Answer each question in the first one or two sentences.",
        "Use FAQ sections and FAQ structured data for common questions.",
      ] },
      { type: "h2", id: "how-they-work-together", text: "How SEO, GEO and AEO work together" },
      { type: "p", text: "The three overlap more than they differ. A fast, well-structured website with clear, question-led content and accurate structured data helps all three at once. That is why we treat them as one service rather than three separate projects." },
      { type: "callout", text: "Quick test: ask an AI assistant to recommend a business like yours in your city. If you are not mentioned, or the details are wrong, GEO and AEO work will help." },
      { type: "h2", id: "where-to-start", text: "Where should a small business start?" },
      { type: "ul", items: [
        "Fix the basics: speed, mobile layout, page titles and a working Google Business Profile.",
        "Create one page per service and location, each answering the questions customers ask.",
        "Add structured data for your organization, services and FAQs.",
        "Ask happy customers for reviews and keep your details consistent across directories.",
        "Measure monthly: rankings, AI visibility, traffic and, most importantly, enquiries.",
      ] },
    ],
    faqs: [
      { q: "Is GEO replacing SEO?", a: "No. AI assistants still rely on websites that are crawlable, trustworthy and clearly written, which is what SEO builds. GEO adds to SEO rather than replacing it." },
      { q: "How long does SEO, GEO and AEO take to work?", a: "Technical fixes can help within weeks. Competitive rankings and AI visibility usually build over three to six months of steady work." },
    ],
    services: [
      { label: "SEO, GEO & AEO services", href: "/services/seo" },
      { label: "Website + SEO + Social bundle", href: "/services#bundle" },
    ],
  },
  {
    slug: "how-much-does-a-small-business-website-cost",
    title: "How much does a small business website cost in the US?",
    description: "What a small business website costs in the US, what drives the price, and how to compare quotes for CMS, custom and e-commerce websites.",
    category: "Websites",
    published: "2026-12-17",
    readMinutes: 5,
    photo: photos.wireframe,
    photoAlt: "Website wireframes and design sketches on a desk",
    summary:
      "Most small business websites in the US cost anywhere from a few hundred to a few thousand dollars, depending on the number of pages, the features you need and whether the site is built on a CMS like WordPress or Wix or coded from scratch. E-commerce stores and custom web apps cost more. Always compare what is included, not just the price.",
    body: [
      { type: "h2", id: "what-drives-the-price", text: "What drives the price of a website?" },
      { type: "ul", items: [
        "Number of pages: each page needs design, content and testing.",
        "Platform: CMS websites (WordPress, Wix, Squarespace, Shopify, Webflow) are usually faster to build than fully custom React or Next.js sites.",
        "Features: booking, online payments, member areas, integrations and AI tools add time.",
        "Design: a custom design costs more than adapting proven layouts.",
        "Content: writing, photography and product setup are often overlooked in quotes.",
        "SEO setup: structured data, speed work and on-page SEO at launch.",
      ] },
      { type: "h2", id: "typical-ranges", text: "What do the main types of website cost?" },
      { type: "p", text: "Prices vary between agencies, but projects usually fall into a few bands:" },
      { type: "ul", items: [
        "One-page or small brochure sites: the lowest cost, ideal for new businesses that need a professional presence quickly.",
        "Business websites of 5 to 15 pages: the most common choice for service businesses, with service pages, contact forms and local SEO.",
        "E-commerce stores: priced by number of products, payment setup and integrations.",
        "Custom websites and web apps: quoted after a discovery call because the scope varies widely.",
      ] },
      { type: "callout", text: "Want a number for your project? Our website calculator gives an instant estimate based on pages, features and design level." },
      { type: "h2", id: "ongoing-costs", text: "What ongoing costs should you plan for?" },
      { type: "ul", items: [
        "Domain name and hosting.",
        "Platform or app subscriptions, such as Shopify plans or premium plugins.",
        "Maintenance: updates, backups and security monitoring.",
        "Marketing: SEO and social media are monthly services that keep traffic growing after launch.",
      ] },
      { type: "h2", id: "comparing-quotes", text: "How should you compare website quotes?" },
      { type: "ul", items: [
        "Check exactly which pages and features are included.",
        "Ask who owns the design, code and content when the project is paid.",
        "Confirm that SEO basics, mobile testing and speed optimization are part of the build.",
        "Ask about support after launch and what changes cost.",
        "Look for a clear timeline and who your contact will be.",
      ] },
      { type: "h2", id: "cheap-vs-value", text: "Is a cheaper website a false economy?" },
      { type: "p", text: "Not always. A simple site on a good platform can work very well. The risk with very cheap quotes is missing basics such as speed, SEO setup or ownership, which cost more to fix later. The best value is a site that brings in enquiries and is easy to grow." },
    ],
    faqs: [
      { q: "How long does it take to build a small business website?", a: "A one-page site can take about a week. A typical 5 to 7 page business website takes 2 to 4 weeks, depending on how quickly content and feedback are ready." },
      { q: "Should I choose a CMS or a custom website?", a: "Choose a CMS if you want to edit content easily and launch quickly. Choose custom if you need top performance, complex features or a unique user experience." },
    ],
    services: [
      { label: "Website Calculator", href: "/website-calculator" },
      { label: "CMS Websites", href: "/services#cms" },
      { label: "Custom Websites", href: "/services#custom" },
    ],
  },
  {
    slug: "website-seo-social-media-bundle",
    title: "Website, SEO and social media: why bundling them works better",
    description: "Why small businesses get better results when their website, SEO and social media are planned and run together by one team.",
    category: "Strategy",
    published: "2026-12-17",
    readMinutes: 4,
    photo: photos.teamLaptops,
    photoAlt: "Marketing team working together on laptops",
    summary:
      "Your website, SEO and social media all aim at the same goal: turning strangers into customers. When one team plans them together, posts and ads land on pages built to convert, SEO content feeds your social calendar, and you get one report that shows what is working. Separate vendors often work against each other without meaning to.",
    body: [
      { type: "h2", id: "the-problem", text: "The problem with three separate vendors" },
      { type: "p", text: "Many small businesses hire a web designer, then an SEO agency, then a social media freelancer. Each does their part, but nobody owns the whole journey from first click to enquiry." },
      { type: "ul", items: [
        "Ads and posts send people to a homepage instead of the right service page.",
        "SEO recommendations wait in a queue because the web designer has moved on.",
        "Each vendor reports different numbers, so it is hard to know what is working.",
      ] },
      { type: "h2", id: "how-bundles-work", text: "How a Website + SEO + Social bundle works" },
      { type: "ul", items: [
        "Website: built mobile-first with clear service pages and strong calls to action.",
        "SEO, GEO and AEO: technical setup at launch, then monthly content and local SEO.",
        "Social media: a content calendar and ads that send people to the right pages.",
        "One report: traffic, rankings, social reach and enquiries in one place.",
      ] },
      { type: "h2", id: "benefits", text: "What are the benefits for a small business?" },
      { type: "ul", items: [
        "Faster results, because every channel points to pages designed to convert.",
        "Less management: one team, one contact and one plan.",
        "Better content: one article can become a web page, a set of posts and a short video.",
        "Clearer decisions, because you see the whole funnel in one report.",
      ] },
      { type: "callout", text: "A bundle does not mean paying for things you do not need. A good plan starts with your goals and adds each channel only when it helps." },
      { type: "h2", id: "is-it-right", text: "Is a bundle right for my business?" },
      { type: "p", text: "Bundles suit businesses that want steady growth and do not have an in-house marketing team. If you already have a strong website, you might start with SEO and social media and add website improvements as you go." },
    ],
    faqs: [
      { q: "Can I start with a website and add SEO and social later?", a: "Yes. Many clients launch the website first and add SEO and social media once the site is live. Planning them together from the start still helps, even if they begin later." },
      { q: "Do I keep ownership of my website and accounts?", a: "Yes. You own your website, content, social accounts and ad accounts." },
    ],
    services: [
      { label: "Website + SEO + Social bundle", href: "/services#bundle" },
      { label: "Social Media Marketing", href: "/services/social-media-marketing" },
    ],
  },
  {
    slug: "ai-chatbots-for-small-business",
    title: "AI chatbots for small business: what they can and cannot do",
    description: "A practical guide to AI chatbots for small businesses: what they do well, where they need limits and how to launch one safely on your website.",
    category: "AI",
    published: "2026-12-17",
    readMinutes: 5,
    photo: photos.ai,
    photoAlt: "Abstract illustration of artificial intelligence",
    summary:
      "An AI chatbot trained on your own business information can answer common questions, capture leads and book appointments at any time of day. It works best with clear limits: approved information only, a quick hand-off to a person when it is unsure, and regular reviews of its conversations.",
    body: [
      { type: "h2", id: "what-they-do-well", text: "What can an AI chatbot do for a small business?" },
      { type: "ul", items: [
        "Answer questions about services, prices, hours and policies in seconds.",
        "Ask qualifying questions and collect contact details from new leads.",
        "Book appointments or calls directly into your calendar.",
        "Work on your website and messaging apps like WhatsApp and Facebook Messenger.",
        "Reply after hours, on weekends and during busy periods.",
      ] },
      { type: "h2", id: "limits", text: "What should an AI chatbot not do?" },
      { type: "ul", items: [
        "Give legal, medical or financial advice.",
        "Make promises about prices or terms that are not in your approved information.",
        "Handle complaints or sensitive situations without a person involved.",
        "Make up answers when it does not know. A good setup tells it to hand over instead.",
      ] },
      { type: "h2", id: "how-to-launch", text: "How do you launch an AI chatbot safely?" },
      { type: "ul", items: [
        "Start with your most common questions and one clear goal, such as booking calls.",
        "Train it only on approved content: your website, FAQs and policies.",
        "Test it against real customer questions and tricky edge cases before launch.",
        "Add a visible option to talk to a person, and alerts for your team.",
        "Review conversations monthly and update its knowledge when your business changes.",
      ] },
      { type: "callout", text: "Good chatbots are designed, not just switched on. Most of the value comes from planning the conversation and the hand-off to your team." },
      { type: "h2", id: "chatbot-vs-agent", text: "What is the difference between a chatbot and an AI agent?" },
      { type: "p", text: "A chatbot mainly answers questions in a conversation. An AI agent can plan steps and use your tools to finish a task, such as updating your CRM or preparing a report, usually with approval steps where you want them." },
    ],
    faqs: [
      { q: "Will an AI chatbot replace my staff?", a: "No. It handles repetitive questions so your team can focus on customers who need a person." },
      { q: "Is customer data safe with an AI chatbot?", a: "It can be, with business-grade AI providers that do not train on your data, limited access and clear data retention settings." },
    ],
    services: [
      { label: "AI Chatbots", href: "/services/ai-chatbots" },
      { label: "AI Agents", href: "/services/ai-agents" },
    ],
  },
];

export const findArticle = (slug: string) => articles.find((a) => a.slug === slug);
