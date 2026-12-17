import { photos } from "./site";
import type { ServiceC } from "./services";

/* ------------------------------------------------------------------ */
/* AI Solutions pages, all on Template 3 (c).                           */
/* Shared: delivery roadmap, "why us" and two FAQs. Numbers describe    */
/* deliverables and scope, never client results.                        */
/* ------------------------------------------------------------------ */

type AiInput = Omit<ServiceC, "template" | "blueprint" | "why" | "faqs" | "cta"> & {
  roadmapAccent: string;
  faqs: ServiceC["faqs"];
  cta: ServiceC["cta"];
};

const roadmap = (accent: string, after: string): ServiceC["blueprint"] => ({
  before: "Our",
  accent,
  after,
  body: "AI projects work best in small, measurable steps. We start with research into your industry, audience and competitors, pick one clear use case, prove it works with your real data, then roll it out and keep improving it.",
  steps: [
    { tab: "Research & Map", title: "Research & map", body: "We research your industry, audience and competitors, learn how your team works today and pick the use case with the clearest payback.", photo: photos.whiteboard },
    { tab: "Design & Data", title: "Design & data", body: "We design the conversation or workflow, connect your knowledge and systems, and set the rules for what the AI may and may not do.", photo: photos.wireframe },
    { tab: "Build & Test", title: "Build & test", body: "We build a working pilot, test it against real examples and edge cases, and tune it with your team until the answers are right.", photo: photos.code },
    { tab: "Launch & Train", title: "Launch & train", body: "We launch on your website, phone line or tools, train your staff and set up a simple hand-off to a person whenever it is needed.", photo: photos.meetingLaptop },
    { tab: "Monitor & Improve", title: "Monitor & improve", body: "Every month you get a report on usage, accuracy and time saved, plus the next improvements we recommend.", photo: photos.sofaAnalytics },
  ],
});

const why: ServiceC["why"] = [
  { title: "Built around", accent: "your business", body: "We start from your processes, data and customers, not from a generic bot, so the AI sounds like you and follows your rules." },
  { title: "Safe and", accent: "under control", body: "Clear limits, human hand-off, access controls and logs, so you always know what the AI did and why." },
  { title: "Connected to", accent: "your website", body: "Because we also build websites, SEO and social, your AI tools plug straight into the pages and channels that bring customers." },
];

const sharedFaqs: ServiceC["faqs"] = [
  { q: "Is my business data safe with AI tools?", a: "Yes. We use business-grade AI providers that do not train on your data, limit access to only the information each tool needs, and keep logs so every action can be reviewed." },
  { q: "Can AI solutions be bundled with a website, SEO and social media?", a: "Yes. Many clients add an AI chatbot, voice assistant or automation to their Website + SEO + Social bundle, so leads from every channel are answered and followed up automatically." },
];

const ai = ({ roadmapAccent, faqs, cta, ...page }: AiInput): ServiceC => ({
  ...page,
  template: "c",
  blueprint: roadmap(roadmapAccent, `for ${page.menu ?? page.name}`),
  why,
  faqs: [...faqs, ...sharedFaqs],
  cta,
});

export const aiChatbots = ai({
  slug: "ai-chatbots",
  name: "AI Chatbots",
  metaTitle: "AI Chatbot Development for Business Websites",
  metaDescription:
    "Custom AI chatbots for US business websites. American Website Co builds chatbots trained on your services that answer questions, capture leads and book appointments 24/7.",
  h1: { before: "AI", accent: "Chatbots" },
  lead: "Website chatbots trained on your business that answer questions, qualify leads and book appointments around the clock.",
  heroPhoto: photos.ai,
  intro: {
    before: "Answer every visitor,",
    accent: "day or night",
    after: "",
    sub: "Website, WhatsApp, Facebook Messenger and Instagram.",
    body: "Visitors leave when they cannot get a quick answer. We build AI chatbots trained on your own services, prices, policies and FAQs, so they reply accurately in your brand voice, ask the right qualifying questions and pass hot leads to your team with the full conversation. The chatbot can book appointments, collect details and hand over to a person whenever a question needs a human touch.",
    photo: photos.phoneApps,
  },
  facts: [
    { value: "24/7", label: "Answers on your website and messaging channels, including nights and weekends.", wide: true },
    { value: "Your data", label: "Trained on your own services, policies and FAQs." },
    { value: "Human hand-off", label: "Passes the chat to your team when needed." },
    { value: "1 dashboard", label: "Every conversation, lead and booking in one place.", wide: true },
  ],
  featuresTitle: "Answer faster. Capture more leads. Save staff time.",
  featuresSub: "Chatbots that know your business",
  featuresBody: "Each chatbot is designed around the questions your customers really ask and the actions you want them to take next.",
  features: [
    { title: "Website Chat Assistant", body: "A branded chat window that answers questions about your services, prices and opening hours in seconds.", icon: "chat" },
    { title: "Lead Capture & Qualification", body: "Asks the right questions, collects contact details and sends qualified leads straight to your inbox or CRM.", icon: "target" },
    { title: "Appointment Booking", body: "Checks availability and books calls, visits or consultations directly into your calendar.", icon: "doc" },
    { title: "Knowledge Base Training", body: "Trained on your pages, documents and FAQs, and updated whenever your services change.", icon: "layers" },
    { title: "Multichannel Messaging", body: "The same assistant on your website, WhatsApp, Facebook Messenger and Instagram direct messages.", icon: "globe" },
    { title: "Reporting & Improvement", body: "See the top questions, missed answers and leads captured, and we refine the bot every month.", icon: "chart" },
  ],
  ctaCard: {
    title: "Ready to answer every visitor instantly?",
    body: "Get a free chatbot plan showing the questions it would answer, the leads it would capture and how it would fit on your website.",
    photo: photos.dashboardDark,
  },
  roadmapAccent: "roadmap",
  faqs: [
    { q: "How is an AI chatbot different from a normal website chat?", a: "A normal chat needs a person to reply or follows a rigid script. An AI chatbot understands questions written in everyday language and answers from your own business information, any time of day." },
    { q: "Will the chatbot give wrong answers?", a: "We limit it to your approved information, test it against real questions before launch and set it to hand over to a person when it is not sure." },
    { q: "Can the chatbot book appointments?", a: "Yes. It can connect to calendars and booking tools such as Google Calendar, Calendly and many industry booking systems." },
  ],
  cta: { before: "Ready to launch your", accent: "AI chatbot?" },
});

export const aiVoiceAssistants = ai({
  slug: "ai-voice-assistants",
  name: "AI Voice Assistants",
  metaTitle: "AI Voice Assistants & AI Receptionists for Business",
  metaDescription:
    "AI voice assistants that answer business calls, book appointments and take messages 24/7. American Website Co builds natural-sounding AI receptionists for US businesses.",
  h1: { before: "AI Voice", accent: "Assistants" },
  lead: "Natural-sounding AI receptionists that answer calls, qualify leads and book appointments, so you never miss a customer again.",
  heroPhoto: photos.presentation,
  intro: {
    before: "Never miss",
    accent: "another call",
    after: "",
    sub: "Inbound calls, after-hours lines and appointment reminders.",
    body: "Missed calls are missed customers. Our AI voice assistants pick up every call in a friendly, natural voice, answer common questions, book or reschedule appointments, take detailed messages and transfer urgent calls to the right person. They work on your existing business number, follow your scripts and policies, and send a summary of every call to your team.",
    photo: photos.teamLaptops,
  },
  facts: [
    { value: "Every call", label: "Answered on your existing number, during and after business hours.", wide: true },
    { value: "Natural voice", label: "Friendly, clear and on your script." },
    { value: "Live transfer", label: "Urgent calls routed to the right person." },
    { value: "Call summaries", label: "A written summary of every call sent to your team.", wide: true },
  ],
  featuresTitle: "Pick up every call. Book more appointments. Free up your team.",
  featuresSub: "Voice AI built for busy front desks",
  featuresBody: "Your voice assistant handles routine calls so your team can focus on the conversations that need them.",
  features: [
    { title: "AI Receptionist", body: "Greets callers, answers common questions and takes messages in a natural, friendly voice.", icon: "phone" },
    { title: "Lead Qualification", body: "Asks your qualifying questions on every call and sends hot leads to your team or CRM with a summary.", icon: "target" },
    { title: "Appointment Scheduling", body: "Books, reschedules and confirms appointments directly in your calendar or booking system.", icon: "doc" },
    { title: "Call Routing & Transfer", body: "Understands what callers need and transfers urgent or complex calls to the right person.", icon: "flow" },
    { title: "Outbound Reminders", body: "Automated reminder and follow-up calls that reduce no-shows and bring customers back.", icon: "refresh" },
    { title: "Call Transcripts & Insights", body: "Searchable transcripts and summaries showing why people call and what they ask most.", icon: "chart" },
  ],
  ctaCard: {
    title: "Ready to stop missing calls?",
    body: "Get a free call-flow plan showing how an AI receptionist would greet, help and route your callers.",
    photo: photos.presenter,
  },
  roadmapAccent: "roadmap",
  faqs: [
    { q: "Will callers know they are talking to an AI?", a: "The assistant sounds natural, and we recommend it introduces itself as a virtual assistant. Callers can ask for a person at any time." },
    { q: "Can I keep my current phone number?", a: "Yes. The voice assistant works with your existing number through call forwarding or your phone provider, so customers dial the number they already know." },
    { q: "What happens with urgent calls?", a: "You decide the rules. Urgent calls can be transferred live to a staff member, sent as an instant text alert or both." },
  ],
  cta: { before: "Ready to launch your", accent: "AI receptionist?" },
});

export const aiAutomation = ai({
  slug: "ai-automation",
  name: "AI Automation",
  metaTitle: "AI Automation Services for Small and Mid-Size Businesses",
  metaDescription:
    "AI automation that handles repetitive work like data entry, document processing, email triage and reporting. American Website Co automates workflows for US businesses.",
  h1: { before: "AI", accent: "Automation" },
  lead: "Let AI handle the repetitive work, from sorting emails and reading documents to updating records and writing first drafts.",
  heroPhoto: photos.code,
  intro: {
    before: "Hand the busywork",
    accent: "to AI",
    after: "",
    sub: "Email, documents, data entry, reports and content.",
    body: "Every business has tasks that eat hours but need little judgment: copying details between systems, reading invoices and forms, sorting enquiries, writing routine replies and building weekly reports. We find those tasks, then build AI automations that do them accurately and in the background, with a person approving anything important. Your team gets time back for customers and growth.",
    photo: photos.darkDesk,
  },
  facts: [
    { value: "Hours back", label: "Repetitive tasks moved from your team to reliable automations.", wide: true },
    { value: "Human approval", label: "You sign off anything important." },
    { value: "Your tools", label: "Works with the apps you already use." },
    { value: "Full logs", label: "Every automated step recorded and easy to review.", wide: true },
  ],
  featuresTitle: "Work faster. Make fewer mistakes. Scale without hiring.",
  featuresSub: "Automations that think, not just move data",
  featuresBody: "AI lets automations read, sort and write, so they can handle tasks that simple rules never could.",
  features: [
    { title: "Email & Enquiry Triage", body: "Reads incoming emails and forms, sorts them by type and urgency, and drafts replies for your team.", icon: "mail" },
    { title: "Document Processing", body: "Pulls details from invoices, receipts, contracts and forms and enters them into the right system.", icon: "doc" },
    { title: "Data Entry & Sync", body: "Keeps your CRM, spreadsheets and accounting tools updated without copy and paste.", icon: "refresh" },
    { title: "Content Drafting", body: "First drafts of product descriptions, social posts, proposals and replies in your brand voice.", icon: "pen" },
    { title: "Automated Reporting", body: "Weekly and monthly reports built and summarized automatically, delivered to your inbox.", icon: "chart" },
    { title: "Approval Workflows", body: "Smart checkpoints so a person reviews anything sensitive before it is sent or saved.", icon: "shield" },
  ],
  ctaCard: {
    title: "Ready to get hours back every week?",
    body: "Get a free automation review listing the tasks AI can take over in your business and the time each one would save.",
    photo: photos.dashboardScreen,
  },
  roadmapAccent: "roadmap",
  faqs: [
    { q: "What kinds of tasks can AI automate?", a: "Tasks that follow a pattern but involve reading or writing, such as sorting emails, extracting details from documents, updating records, drafting replies and building reports." },
    { q: "Will automation replace my staff?", a: "Our goal is to remove repetitive work so your team can spend more time on customers, sales and quality, not to replace the people who know your business." },
    { q: "Which tools do your automations work with?", a: "Most popular business tools, including Google Workspace, Microsoft 365, HubSpot, Salesforce, QuickBooks, Shopify, Slack and many more through their APIs or platforms like Zapier, Make and n8n." },
  ],
  cta: { before: "Ready to automate with", accent: "AI?" },
});

export const aiIntegrations = ai({
  slug: "ai-integrations",
  name: "AI Integrations",
  metaTitle: "AI Integration Services | Add AI to Your Website and Apps",
  metaDescription:
    "AI integration services that connect OpenAI, Claude and Gemini to your website, CRM and business apps. American Website Co adds secure AI features for US businesses.",
  h1: { before: "AI", accent: "Integrations" },
  lead: "Add AI to the website, apps and tools you already use, connected securely to your own data.",
  heroPhoto: photos.dashboardDark,
  intro: {
    before: "Put AI inside",
    accent: "the tools you use",
    after: "",
    sub: "Websites, CRMs, help desks, stores and internal apps.",
    body: "You do not need a new platform to benefit from AI. We connect leading AI models to your existing website, CRM, help desk, online store or internal tools, so features like smart search, content suggestions, summaries and recommendations appear right where your team and customers already work. Every integration is built with secure access to your data and clear limits on what the AI can do.",
    photo: photos.laptopStats,
  },
  facts: [
    { value: "Leading models", label: "OpenAI, Claude, Gemini and open-source models, chosen for each job.", wide: true },
    { value: "Your systems", label: "Connected to the tools you already use." },
    { value: "Secure access", label: "Only the data each feature needs." },
    { value: "Fully owned", label: "Your code, your accounts and your data stay yours.", wide: true },
  ],
  featuresTitle: "Add AI features. Keep your tools. Protect your data.",
  featuresSub: "AI that fits into your existing stack",
  featuresBody: "We pick the right model for each feature and connect it to your systems with proper security, testing and monitoring.",
  features: [
    { title: "AI Model Integration", body: "OpenAI, Claude, Gemini or open-source models connected to your website or app through secure APIs.", icon: "plug" },
    { title: "Smart Site Search", body: "Search that understands questions and finds the right page, product or answer on your website.", icon: "search" },
    { title: "CRM & Help Desk AI", body: "Summaries, suggested replies and lead scoring inside HubSpot, Salesforce, Zendesk and similar tools.", icon: "users" },
    { title: "Store Recommendations", body: "Product suggestions, descriptions and shopping assistants for Shopify, WooCommerce and custom stores.", icon: "cart" },
    { title: "Private Knowledge Search", body: "Ask questions across your documents, policies and wikis, with answers that cite the source.", icon: "server" },
    { title: "Security & Monitoring", body: "Access controls, usage limits, cost tracking and logs so AI features stay safe and predictable.", icon: "shield" },
  ],
  ctaCard: {
    title: "Ready to add AI to your website or app?",
    body: "Get a free integration plan showing which AI features fit your tools, the model we recommend and what it would take to launch.",
    photo: photos.code,
  },
  roadmapAccent: "roadmap",
  faqs: [
    { q: "Which AI models do you work with?", a: "We work with OpenAI, Anthropic Claude, Google Gemini and leading open-source models, and choose based on quality, speed, cost and privacy needs for each feature." },
    { q: "Can you add AI to a website you did not build?", a: "Yes. We can integrate AI into most websites and apps, including WordPress, Shopify and custom builds, and we will tell you honestly if anything needs updating first." },
    { q: "What do AI integrations cost to run?", a: "Running costs depend on usage and the model chosen. We estimate monthly costs before we build and add limits and tracking so there are no surprises." },
  ],
  cta: { before: "Ready to integrate", accent: "AI?" },
});

export const businessAutomation = ai({
  slug: "business-automation",
  name: "Business Automation",
  metaTitle: "Business Process Automation Services for US Companies",
  metaDescription:
    "Business process automation that connects your apps and removes manual steps from sales, operations and finance. American Website Co automates workflows with Zapier, Make, n8n and custom code.",
  h1: { before: "Business", accent: "Automation" },
  lead: "Connect your apps and remove the manual steps from sales, operations and finance, so work flows on its own.",
  heroPhoto: photos.officeTeam,
  intro: {
    before: "Let your processes",
    accent: "run themselves",
    after: "",
    sub: "Lead follow-up, onboarding, invoicing, inventory and reporting.",
    body: "Most businesses run on a patchwork of apps and manual steps: a form comes in, someone copies it into the CRM, sends an email, creates an invoice and updates a spreadsheet. We map those processes end to end and connect your tools so each step happens automatically and in the right order, with alerts when something needs a person. The result is faster service, fewer mistakes and a business that scales without extra admin.",
    photo: photos.stickyPlanning,
  },
  facts: [
    { value: "End-to-end", label: "Whole processes mapped and automated, not just single tasks.", wide: true },
    { value: "Popular platforms", label: "Zapier, Make, n8n or custom code." },
    { value: "Alerts", label: "You are told when something needs a person." },
    { value: "Documented", label: "Every workflow written down, so your team can maintain it.", wide: true },
  ],
  featuresTitle: "Fewer manual steps. Faster service. Room to grow.",
  featuresSub: "Workflow automation across your whole business",
  featuresBody: "We automate the processes that touch customers and cash first, because that is where speed and accuracy matter most.",
  features: [
    { title: "Lead & Sales Workflows", body: "New enquiries added to your CRM, assigned, followed up by email or text and tracked automatically.", icon: "target" },
    { title: "Customer Onboarding", body: "Welcome emails, contracts, forms and account setup triggered the moment a customer signs.", icon: "users" },
    { title: "Invoicing & Payments", body: "Invoices created, sent and reconciled in QuickBooks, Xero or Stripe without manual entry.", icon: "box" },
    { title: "Operations & Inventory", body: "Orders, stock levels, suppliers and fulfilment kept in sync across your store and back office.", icon: "wrench" },
    { title: "App Integrations", body: "Your website, CRM, email, accounting and project tools connected through Zapier, Make, n8n or custom APIs.", icon: "plug" },
    { title: "Dashboards & Alerts", body: "Live dashboards and instant alerts so you see what is happening without chasing updates.", icon: "gauge" },
  ],
  ctaCard: {
    title: "Ready to remove the manual work?",
    body: "Get a free process map showing where time is lost today and the automations that would fix it first.",
    photo: photos.teamTable,
  },
  roadmapAccent: "roadmap",
  faqs: [
    { q: "What is the difference between business automation and AI automation?", a: "Business automation connects your apps and moves information between them based on clear rules. AI automation adds the ability to read, sort and write, for tasks that need some judgment. Many projects use both." },
    { q: "Do I need to change the software I use?", a: "Usually not. We connect the tools you already use, and only suggest a change when a tool cannot be connected or is costing you more than it saves." },
    { q: "Who looks after the automations after launch?", a: "We document every workflow and offer monthly support plans to monitor, fix and improve them, or we can train your team to manage them." },
  ],
  cta: { before: "Ready to automate your", accent: "business?" },
});

export const aiAgents = ai({
  slug: "ai-agents",
  name: "AI Agents",
  metaTitle: "Custom AI Agent Development for Business",
  metaDescription:
    "Custom AI agents that research, plan and complete multi-step tasks across your tools. American Website Co builds safe, supervised AI agents for sales, support and operations.",
  h1: { before: "AI", accent: "Agents" },
  lead: "Custom AI agents that plan and complete multi-step tasks across your tools, with your team in control.",
  heroPhoto: photos.ai,
  intro: {
    before: "A digital teammate",
    accent: "that gets work done",
    after: "",
    sub: "Sales research, support resolution, operations and reporting.",
    body: "Chatbots answer questions. AI agents take action. We build agents that can look up information, follow your procedures, use your tools and complete tasks from start to finish, such as researching a new lead and drafting outreach, resolving a support ticket or preparing a weekly operations report. Each agent has clear permissions, asks for approval at key steps and keeps a full record of everything it does.",
    photo: photos.teamDiverse,
  },
  facts: [
    { value: "Multi-step tasks", label: "Agents that plan, use your tools and finish the job.", wide: true },
    { value: "Clear permissions", label: "Access only to what each task needs." },
    { value: "Approval steps", label: "A person signs off key actions." },
    { value: "Full audit trail", label: "Every step the agent takes is logged and reviewable.", wide: true },
  ],
  featuresTitle: "Delegate whole tasks. Stay in control. Scale your team.",
  featuresSub: "Supervised AI agents for real business work",
  featuresBody: "We design each agent around one clear job, give it the right tools and guardrails, and measure how well it does that job.",
  features: [
    { title: "Sales Research Agents", body: "Research new leads, enrich CRM records and draft personalized outreach for your team to review.", icon: "search" },
    { title: "Support Agents", body: "Look up orders and accounts, solve common issues and escalate the rest with a clear summary.", icon: "chat" },
    { title: "Operations Agents", body: "Check stock, schedules and suppliers, flag problems and prepare the next actions.", icon: "cpu" },
    { title: "Reporting Agents", body: "Gather numbers from your tools and write plain-English reports with highlights and risks.", icon: "chart" },
    { title: "Tool & API Access", body: "Agents connected to your CRM, help desk, email, calendar and databases through secure APIs.", icon: "code" },
    { title: "Guardrails & Oversight", body: "Permissions, spending limits, approval steps and logs that keep every agent safe and accountable.", icon: "shield" },
  ],
  ctaCard: {
    title: "Ready to give your team an AI teammate?",
    body: "Get a free agent plan describing the task it would own, the tools it would use and the checks that keep it safe.",
    photo: photos.dashboardScreen,
  },
  roadmapAccent: "roadmap",
  faqs: [
    { q: "What is the difference between an AI agent and a chatbot?", a: "A chatbot mainly answers questions in a conversation. An AI agent can plan steps, use your tools and complete a task, such as updating records or preparing a report, with approval where you want it." },
    { q: "How do you keep AI agents safe?", a: "Each agent gets only the access it needs, follows written procedures, asks for approval on important actions and logs every step, so nothing happens without a record." },
    { q: "What is a good first task for an AI agent?", a: "A repetitive, well-defined task with clear success criteria, such as lead research, ticket triage or weekly reporting. We help you choose one that pays back quickly." },
  ],
  cta: { before: "Ready to build your", accent: "AI agent?" },
});

export const whatsappAgents = ai({
  slug: "whatsapp-ai-agents",
  name: "WhatsApp AI Agents",
  menu: "WhatsApp AI Agents",
  metaTitle: "WhatsApp AI Agents for Lead Qualification & Booking",
  metaDescription:
    "WhatsApp AI agents that reply instantly, qualify leads and book appointments 24/7. American Website Co builds WhatsApp Business agents connected to your CRM and calendar.",
  h1: { before: "WhatsApp", accent: "AI Agents" },
  lead: "AI agents on WhatsApp that reply in seconds, qualify leads and book appointments, then pass every conversation to your team and CRM.",
  heroPhoto: photos.phoneApps,
  intro: {
    before: "Meet customers",
    accent: "where they message",
    after: "",
    sub: "WhatsApp Business Platform, click-to-WhatsApp ads and website chat.",
    body: "Many customers would rather send a WhatsApp message than fill in a form or call. We build WhatsApp AI agents on the official WhatsApp Business Platform, trained on your services, prices and policies. They answer questions instantly, ask your qualifying questions, book appointments into your calendar and send reminders, and they hand the chat to a person whenever it needs a human touch. Every lead and conversation is saved to your CRM.",
    photo: photos.teamDiverse,
  },
  facts: [
    { value: "Instant replies", label: "Every WhatsApp message answered in seconds, day or night.", wide: true },
    { value: "Qualified leads", label: "Your questions asked on every chat." },
    { value: "Bookings", label: "Appointments booked into your calendar." },
    { value: "CRM sync", label: "Chats and leads saved to HubSpot, Zoho, Salesforce or Odoo.", wide: true },
  ],
  featuresTitle: "Reply faster. Qualify every lead. Fill your calendar.",
  featuresSub: "WhatsApp agents that sell and book",
  featuresBody: "Each agent follows your script, your rules and your tone, and knows when to bring in a person.",
  features: [
    { title: "Instant WhatsApp Replies", body: "Answers questions about services, prices, hours and locations in seconds, in your brand voice.", icon: "chat" },
    { title: "Lead Qualification", body: "Asks your qualifying questions, scores each lead and alerts your team about the hottest ones.", icon: "target" },
    { title: "Appointment Booking", body: "Offers available times, books appointments and sends confirmations and reminders on WhatsApp.", icon: "doc" },
    { title: "CRM & ERP Integration", body: "Creates and updates contacts, deals and notes in HubSpot, Zoho, Salesforce or Odoo.", icon: "plug" },
    { title: "Click-to-WhatsApp Ads", body: "Agents that reply to leads from Facebook and Instagram ads the moment they message.", icon: "megaphone" },
    { title: "Human Hand-Off", body: "Passes the chat to your team with the full history whenever a person is needed.", icon: "users" },
  ],
  ctaCard: {
    title: "Ready to turn WhatsApp into a sales channel?",
    body: "Get a free WhatsApp agent plan showing the questions it would answer, how it qualifies leads and how bookings reach your calendar.",
    photo: photos.dashboardDark,
  },
  roadmapAccent: "roadmap",
  faqs: [
    { q: "Do I need a WhatsApp Business account?", a: "Yes. We set up the official WhatsApp Business Platform for your number, including verification and message templates, so your agent is fully compliant." },
    { q: "Can the WhatsApp agent book appointments?", a: "Yes. It connects to calendars and booking tools, offers open times, books the appointment and sends confirmations and reminders on WhatsApp." },
    { q: "Can customers still talk to a person?", a: "Yes. Customers can ask for a person at any time, and the agent hands over the chat with the full history so nobody has to repeat themselves." },
  ],
  cta: { before: "Ready to launch your", accent: "WhatsApp agent?" },
});

export const aiPages: ServiceC[] = [aiChatbots, aiVoiceAssistants, whatsappAgents, aiAutomation, aiIntegrations, businessAutomation, aiAgents];
