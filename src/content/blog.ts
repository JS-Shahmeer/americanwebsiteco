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
  category: "SEO" | "Websites" | "Strategy" | "AI" | "CRM";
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
      { label: "Website design", href: "/services/website-design" },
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
  {
    slug: "odoo-vs-shopify",
    title: "Odoo vs. Shopify: which is better for your online store?",
    description: "Odoo vs. Shopify compared for growing businesses: how each platform handles your store, inventory, accounting and CRM, and how to choose the right one.",
    category: "Websites",
    published: "2026-12-18",
    readMinutes: 7,
    photo: photos.phoneApps,
    photoAlt: "Online store open on a phone and laptop",
    summary:
      "Choose Shopify if selling online is the heart of your business and you want the fastest, simplest way to run a polished store. Choose Odoo if you also need inventory, purchasing, accounting, CRM or manufacturing in one system and want your website to run on the same data. Many businesses also combine them, running the store on Shopify and the back office on Odoo.",
    body: [
      { type: "h2", id: "the-short-difference", text: "What is the main difference between Odoo and Shopify?" },
      { type: "p", text: "Shopify is an ecommerce platform first. Everything is built around selling online: themes, checkout, payments, apps and sales channels. Odoo is a business management suite (an ERP) that includes a website and ecommerce app alongside CRM, sales, inventory, accounting, purchasing and many more apps, all sharing one database." },
      { type: "p", text: "So the real question is not which store builder is better. It is whether you mainly need a great online store, or a system that runs most of your business with the store as one part of it." },
      { type: "h2", id: "when-shopify", text: "When is Shopify the better choice?" },
      { type: "ul", items: [
        "Online sales are your main channel and you want to launch quickly.",
        "You want a polished checkout, many payment options and a huge app ecosystem.",
        "Your team is small and wants a platform that is easy to manage without technical help.",
        "You sell on several channels, such as Instagram, TikTok, Google Shopping and marketplaces.",
      ] },
      { type: "h2", id: "when-odoo", text: "When is Odoo the better choice?" },
      { type: "ul", items: [
        "You manage stock across warehouses, buy from suppliers or manufacture products.",
        "You want quotes, orders, invoices, deliveries and accounting to update automatically from website orders.",
        "You sell both online and to business customers with custom price lists.",
        "You are tired of connecting many separate apps and want one system and one login.",
      ] },
      { type: "h2", id: "seo-and-design", text: "Which is better for design and SEO?" },
      { type: "p", text: "Both can rank well when they are built properly. Shopify has a larger choice of themes and design talent, and its stores are easy to make fast. Odoo websites give you control over titles, descriptions, URLs and redirects, and benefit from live product and stock data. In both cases, speed, clear product pages, structured data and helpful content matter far more than the platform." },
      { type: "h2", id: "using-both", text: "Can you use Odoo and Shopify together?" },
      { type: "p", text: "Yes. A common setup keeps the customer-facing store on Shopify and connects it to Odoo for inventory, purchasing and accounting. Orders flow from Shopify into Odoo, and stock levels flow back to the store. This gives you Shopify's selling tools with Odoo's back-office strength, at the cost of maintaining an integration." },
      { type: "callout", text: "Quick rule: if most of your daily work happens after the order is placed (picking, purchasing, invoicing), look closely at Odoo. If most of it happens before (marketing, merchandising, conversion), start with Shopify." },
      { type: "h2", id: "how-to-decide", text: "How should you decide?" },
      { type: "ul", items: [
        "List the tools you use today and the manual work between them.",
        "Decide which matters more right now: selling online or running operations.",
        "Check how each platform handles your products, price lists and fulfillment.",
        "Plan your SEO, URLs and redirects before you migrate, so you keep your rankings.",
      ] },
    ],
    faqs: [
      { q: "Is Odoo cheaper than Shopify?", a: "It depends on how many apps and users you need. Shopify pricing is mainly per store plus apps, while Odoo pricing depends on users and apps. Compare the total cost of the tools each one would replace, not just the subscription." },
      { q: "Can I move from Shopify to Odoo later?", a: "Yes. Products, customers and orders can be migrated, and old URLs can be redirected to protect your search rankings. Planning the move carefully is what keeps traffic and sales steady." },
    ],
    services: [
      { label: "Odoo website development", href: "/services/odoo-website-development" },
      { label: "Shopify development", href: "/services/shopify-development" },
      { label: "Odoo ERP integration", href: "/services/odoo-erp-integration" },
    ],
  },
  {
    slug: "whatsapp-ai-agents-for-business",
    title: "WhatsApp AI agents: how they qualify leads and book appointments",
    description: "How WhatsApp AI agents work for small businesses: answering messages instantly, qualifying leads, booking appointments and passing conversations to your team and CRM.",
    category: "AI",
    published: "2026-12-18",
    readMinutes: 6,
    photo: photos.teamDiverse,
    photoAlt: "Team reviewing customer messages on laptops",
    summary:
      "A WhatsApp AI agent is an assistant on your official WhatsApp Business number that replies to customers instantly, trained on your services, prices and policies. It asks your qualifying questions, books appointments into your calendar, sends reminders and hands the chat to a person whenever needed, saving every lead to your CRM.",
    body: [
      { type: "h2", id: "what-it-is", text: "What is a WhatsApp AI agent?" },
      { type: "p", text: "It is an AI assistant connected to your business number through the official WhatsApp Business Platform. Instead of a person reading and answering every message, the agent understands what the customer wants and replies in seconds, in your brand voice, using only the information you approve." },
      { type: "h2", id: "why-whatsapp", text: "Why use WhatsApp for leads?" },
      { type: "p", text: "Many customers prefer messaging to calling or filling in a form. They can ask a quick question, share a photo and continue the conversation later. If replies are slow, they message a competitor. An AI agent makes sure every message gets a fast, accurate answer, day or night." },
      { type: "h2", id: "how-it-qualifies", text: "How does the agent qualify leads?" },
      { type: "ul", items: [
        "It asks the same questions your best salesperson would, such as service needed, budget, location and timing.",
        "It scores each lead based on your rules and alerts your team about the hottest ones.",
        "It answers common objections and questions using your approved information.",
        "It records everything in your CRM, so your team has the full context before they reply.",
      ] },
      { type: "h2", id: "how-it-books", text: "How does it book appointments?" },
      { type: "p", text: "The agent connects to your calendar or booking system, offers available times, confirms the booking and sends a confirmation on WhatsApp. It can also send reminders before the appointment and help customers reschedule, which reduces no-shows." },
      { type: "callout", text: "Good first use case: answering after-hours messages and booking consultations, so no lead waits until the next morning." },
      { type: "h2", id: "human-handoff", text: "What happens when a customer needs a person?" },
      { type: "p", text: "You decide the rules. The agent hands over the conversation, with the full history, when a customer asks for a person, when a question is outside its knowledge or when a lead is ready to buy. Your team continues in the same chat, so the customer never repeats themselves." },
      { type: "h2", id: "getting-started", text: "What do you need to get started?" },
      { type: "ul", items: [
        "A WhatsApp Business Platform account on your business number, set up and verified.",
        "Your services, prices, policies and FAQs, which the agent is trained on.",
        "Your qualifying questions and booking rules.",
        "A CRM or calendar to connect, such as HubSpot, Zoho, Salesforce, Odoo or Google Calendar.",
      ] },
    ],
    faqs: [
      { q: "Is a WhatsApp AI agent allowed by WhatsApp?", a: "Yes, when it runs on the official WhatsApp Business Platform and follows its messaging policies, including approved templates for messages you start." },
      { q: "Can the same agent work on my website and Instagram?", a: "Yes. The same trained assistant can answer on your website chat, WhatsApp, Facebook Messenger and Instagram, with every conversation saved in one place." },
    ],
    services: [
      { label: "WhatsApp AI agents", href: "/services/whatsapp-ai-agents" },
      { label: "AI chatbots", href: "/services/ai-chatbots" },
      { label: "AI voice assistants", href: "/services/ai-voice-assistants" },
    ],
  },
  {
    slug: "hubspot-vs-zoho-crm",
    title: "HubSpot vs. Zoho CRM: which is right for your small business?",
    description: "HubSpot vs. Zoho CRM compared for small businesses: ease of use, marketing tools, customization, the wider app suites and how to choose.",
    category: "CRM",
    published: "2026-12-18",
    readMinutes: 7,
    photo: photos.meetingLaptop,
    photoAlt: "Sales team reviewing a CRM pipeline on a laptop",
    summary:
      "HubSpot is usually the better fit if you want the easiest CRM to adopt with strong built-in marketing tools, and you value simplicity over deep customization. Zoho CRM is usually the better fit if you want a highly customizable CRM and a wide suite of business apps (Zoho One) at a lower overall cost. Both connect well to your website.",
    body: [
      { type: "h2", id: "quick-comparison", text: "What is the main difference between HubSpot and Zoho CRM?" },
      { type: "p", text: "HubSpot is known for being easy to use and for combining CRM with marketing, sales and service tools in one clean interface. Zoho CRM is known for flexibility and value: it can be customized deeply, and it is part of a large family of Zoho apps for accounting, help desk, email marketing and more." },
      { type: "h2", id: "ease-of-use", text: "Which is easier for my team to use?" },
      { type: "p", text: "HubSpot is generally faster to adopt. Its interface is simple and most teams can start working with little training. Zoho CRM has more settings and options, which is powerful but takes more setup and training to get right. Either way, a CRM succeeds when it is set up around how your team actually sells." },
      { type: "h2", id: "marketing", text: "Which has better marketing tools?" },
      { type: "p", text: "HubSpot's marketing tools are a major strength: forms, email, landing pages, lead scoring and reporting work closely with the CRM. Zoho offers marketing through separate apps such as Zoho Campaigns and Zoho Marketing Automation, which integrate with Zoho CRM and are often more affordable." },
      { type: "h2", id: "customization", text: "Which is more customizable?" },
      { type: "ul", items: [
        "Zoho CRM: custom modules, layouts, blueprints (step-by-step sales processes) and scripting for complex workflows.",
        "HubSpot: custom properties, pipelines and workflows, with deeper customization on higher tiers.",
        "Both offer APIs and integrations with popular website platforms, ecommerce and accounting tools.",
      ] },
      { type: "h2", id: "cost", text: "Which costs less?" },
      { type: "p", text: "Both have free or entry-level plans. Costs grow differently: HubSpot can become expensive as you add contacts, seats and advanced marketing features, while Zoho tends to stay lower, especially with the Zoho One bundle. Compare the plans you would actually need in a year, not just the starting price." },
      { type: "callout", text: "Rule of thumb: marketing-led businesses that want simplicity often pick HubSpot. Operations-heavy businesses that want one affordable suite often pick Zoho." },
      { type: "h2", id: "website", text: "How do they connect to my website?" },
      { type: "p", text: "Both connect to WordPress, Shopify, WooCommerce and custom websites. Website forms, live chat and AI chatbots can create contacts and deals automatically, with the source of each lead tracked, so you can see which pages, posts and ads bring customers." },
    ],
    faqs: [
      { q: "Can I switch from Zoho to HubSpot, or the other way?", a: "Yes. Contacts, companies, deals and notes can be migrated. The key is mapping fields and pipelines carefully and cleaning duplicates before the move." },
      { q: "Do I need a CRM if I am a small business?", a: "If leads come from several places, or more than one person follows up, a CRM helps you respond faster and stop losing enquiries. Many small businesses start on a free plan." },
    ],
    services: [
      { label: "HubSpot integration", href: "/services/hubspot-integration" },
      { label: "Zoho CRM integration", href: "/services/zoho-crm-integration" },
      { label: "Salesforce integration", href: "/services/salesforce-integration" },
    ],
  },
  {
    slug: "connect-website-to-crm",
    title: "How to connect your website to your CRM (and why it matters)",
    description: "A practical guide to connecting your website forms, chat, store and AI agents to your CRM, so every lead is captured, tracked and followed up automatically.",
    category: "CRM",
    published: "2026-12-18",
    readMinutes: 6,
    photo: photos.dashboardScreen,
    photoAlt: "CRM dashboard showing leads from a website",
    summary:
      "Connecting your website to your CRM means every form, chat, booking and order automatically creates or updates a record, with its source tracked. You stop copying leads by hand, follow up faster and finally see which pages and campaigns bring customers. It works with HubSpot, Zoho, Salesforce, Odoo and most other CRMs.",
    body: [
      { type: "h2", id: "why-connect", text: "Why connect your website to your CRM?" },
      { type: "ul", items: [
        "No lost leads: every enquiry lands in the CRM, even at night and on weekends.",
        "Faster follow-up: the right person is notified instantly with the full details.",
        "Clear attribution: see which pages, posts, ads and keywords bring real customers.",
        "Less admin: no copying details from emails into spreadsheets.",
      ] },
      { type: "h2", id: "what-to-connect", text: "What should you connect?" },
      { type: "ul", items: [
        "Contact and quote forms on every page.",
        "Live chat, AI chatbots, and voice and WhatsApp agents.",
        "Online bookings and appointment requests.",
        "Store orders and customer accounts, if you sell online.",
        "Newsletter sign-ups and downloads.",
      ] },
      { type: "h2", id: "how-it-works", text: "How does the connection work?" },
      { type: "p", text: "There are three common ways. Many CRMs offer native forms or plugins for WordPress and Shopify. Integration platforms like Zapier, Make or n8n can pass data between tools without code. For custom websites, a direct API integration gives the most control and reliability. The right choice depends on your website platform, your CRM and how much data you need to sync." },
      { type: "h2", id: "track-source", text: "How do you track where each lead came from?" },
      { type: "p", text: "Capture the page the lead came from and any campaign tags (UTM parameters) with every form submission, and store them in CRM fields. Over time this shows which services, articles and campaigns produce enquiries and sales, not just traffic." },
      { type: "callout", text: "Start simple: connect your main contact form, tag the lead source and set up an instant notification. Then add chat, bookings and automations." },
      { type: "h2", id: "automations", text: "What automations should you add first?" },
      { type: "ul", items: [
        "Assign new leads to the right person by service or location.",
        "Send an instant confirmation email or WhatsApp message to the customer.",
        "Create a follow-up task if a lead has not been contacted within a set time.",
        "Move deals through your pipeline automatically when bookings or orders happen.",
      ] },
      { type: "h2", id: "common-mistakes", text: "What are the common mistakes?" },
      { type: "ul", items: [
        "Creating duplicate contacts because emails are not matched.",
        "Sending every lead to one shared inbox with no owner.",
        "Not testing forms after website updates.",
        "Collecting more fields than you need, which lowers form completion.",
      ] },
    ],
    faqs: [
      { q: "Which CRMs can my website connect to?", a: "Almost all of them, including HubSpot, Zoho, Salesforce, Odoo, Pipedrive and Microsoft Dynamics, through native plugins, integration platforms or APIs." },
      { q: "Is it safe to send website data to my CRM?", a: "Yes, when it is done over secure connections, with only the fields you need and access limited to your team. Your privacy policy should explain how enquiry data is used." },
    ],
    services: [
      { label: "HubSpot integration", href: "/services/hubspot-integration" },
      { label: "Zoho CRM integration", href: "/services/zoho-crm-integration" },
      { label: "Salesforce integration", href: "/services/salesforce-integration" },
      { label: "Odoo ERP integration", href: "/services/odoo-erp-integration" },
    ],
  },
];

export const findArticle = (slug: string) => articles.find((a) => a.slug === slug);
