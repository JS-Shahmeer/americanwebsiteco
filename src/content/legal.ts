import { site } from "./site";

/* ------------------------------------------------------------------ */
/* Legal pages: /privacy-policy, /terms, /refund-policy.               */
/* PLACEHOLDER: plain-English starting drafts written for this site.   */
/* Have them reviewed by a lawyer, and fill in the registered company  */
/* name, address and governing state, before launch.                   */
/* ------------------------------------------------------------------ */

export type LegalSection = { id: string; title: string; body: string[]; list?: string[] };
export type LegalPage = {
  slug: "privacy-policy" | "terms" | "refund-policy";
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: { before: string; accent: string };
  intro: string;
  updated: string; // ISO date
  sections: LegalSection[];
};

const company = site.legalName;
const email = site.email;
const updated = "2026-12-29";

export const privacyPolicy: LegalPage = {
  slug: "privacy-policy",
  name: "Privacy Policy",
  metaTitle: "Privacy Policy",
  metaDescription: `How ${company} collects, uses and protects personal information when you visit our website or work with us.`,
  h1: { before: "Privacy", accent: "Policy" },
  intro: `This policy explains what personal information ${company} ("we", "us") collects, why we collect it, and the choices you have. It applies to this website and to the services we provide to clients.`,
  updated,
  sections: [
    {
      id: "information-we-collect",
      title: "Information we collect",
      body: ["We only collect information that helps us reply to you and deliver our services."],
      list: [
        "Details you give us: your name, email address, phone number, company, the service you are interested in and your project details when you contact us or request a proposal.",
        "Client information: billing details, account access and content you share with us during a project.",
        "Technical information: like most websites, our hosting provider automatically records basic data such as your IP address, browser type and the pages you visit, for security and performance.",
      ],
    },
    {
      id: "how-we-use-it",
      title: "How we use your information",
      body: ["We use personal information to:"],
      list: [
        "Reply to your enquiry and prepare proposals and quotes.",
        "Deliver, support and improve the services you buy from us.",
        "Send invoices and manage our business relationship with you.",
        "Keep our website secure and working properly.",
        "Meet legal, tax and accounting obligations.",
      ],
    },
    {
      id: "contact-form",
      title: "Our contact form",
      body: [
        "When you send the enquiry form on this website, your details are emailed to our team so we can reply. They are not stored in a database on this website.",
      ],
    },
    {
      id: "text-messages",
      title: "Text messages",
      body: [
        `If you tick the text message box on our form, ${company} may text you about project updates, service information and appointment scheduling. Message frequency varies, and message and data rates may apply. Reply STOP to opt out at any time, or HELP for more information. Agreeing to texts is not a condition of working with us.`,
        "We do not sell, rent or share your mobile number or text message consent with third parties or affiliates for their marketing purposes. Mobile information is shared only with the providers that deliver our messages.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies and local storage",
      body: [
        "This website does not use advertising or tracking cookies. It may store a small setting in your browser (for example, a display preference) so the site looks the same on your next visit. You can clear this at any time in your browser settings.",
        "If we add analytics or advertising tools in the future, we will update this policy and ask for consent where the law requires it.",
      ],
    },
    {
      id: "sharing",
      title: "Who we share information with",
      body: [
        "We do not sell your personal information. We share it only with trusted providers who help us run our business, such as website hosting, email, file storage, accounting and payment providers, and only as much as they need to do their job. We may also disclose information if the law requires it.",
        "Some images on this website are loaded from a third-party image service, which receives standard technical data such as your IP address when the image loads.",
      ],
    },
    {
      id: "retention",
      title: "How long we keep information",
      body: [
        "We keep enquiry details for as long as needed to respond and follow up, and client records for as long as needed to provide our services and meet legal and tax requirements. We then delete or anonymize them.",
      ],
    },
    {
      id: "security",
      title: "Security",
      body: [
        "We use reasonable technical and organizational measures to protect personal information, including encrypted connections, access controls and reputable service providers. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.",
      ],
    },
    {
      id: "your-rights",
      title: "Your choices and rights",
      body: [
        "You can ask us to access, correct or delete the personal information we hold about you, or to stop sending you marketing emails. Depending on where you live, including California and other US states with privacy laws, you may have additional rights. We will not discriminate against you for using them.",
        `To make a request, email ${email}. We may need to verify your identity before we respond.`,
      ],
    },
    {
      id: "children",
      title: "Children",
      body: ["Our website and services are meant for businesses and are not directed to children under 13. We do not knowingly collect their personal information."],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: ["We may update this policy from time to time. The date at the top of this page shows when it last changed."],
    },
    {
      id: "contact",
      title: "Contact us",
      body: [`Questions about this policy? Email ${email}.`],
    },
  ],
};

export const terms: LegalPage = {
  slug: "terms",
  name: "Terms & Conditions",
  metaTitle: "Terms & Conditions",
  metaDescription: `The terms that apply when you use the ${site.name} website or buy website, SEO, social media and AI services from us.`,
  h1: { before: "Terms &", accent: "Conditions" },
  intro: `These terms apply when you use this website or buy services from ${company}. By using the website or accepting a proposal, you agree to them. A signed proposal or agreement for your project takes priority over these terms where the two differ.`,
  updated,
  sections: [
    {
      id: "services",
      title: "Our services",
      body: [
        "We provide website design and development, SEO, GEO and AEO, social media marketing and AI solutions. The exact scope, deliverables, timeline and price for your project are set out in your proposal.",
      ],
    },
    {
      id: "proposals-and-payment",
      title: "Proposals and payment",
      body: ["Prices in proposals are valid for 30 days unless stated otherwise."],
      list: [
        "Website and fixed-scope projects usually require a deposit before work starts, with the balance due as set out in the proposal.",
        "Monthly services (such as SEO, social media management, hosting or support) are billed in advance each month.",
        "Invoices are due within the period shown on the invoice. We may pause work on overdue accounts.",
        "Third-party costs such as domains, premium plugins, apps, stock content, advertising spend and AI usage fees are paid by you, directly or through us at cost.",
      ],
    },
    {
      id: "your-responsibilities",
      title: "Your responsibilities",
      body: ["To keep your project on schedule, you agree to:"],
      list: [
        "Provide content, feedback, approvals and access in a timely way.",
        "Make sure you have the rights to any text, images, logos and data you give us.",
        "Review work at each stage. Delays in feedback may move the timeline.",
      ],
    },
    {
      id: "changes-to-scope",
      title: "Changes to scope",
      body: [
        "Requests outside the agreed scope are welcome. We will confirm the extra cost and time in writing before doing the work.",
      ],
    },
    {
      id: "ownership",
      title: "Ownership",
      body: [
        "Once your project is paid in full, you own the final design, content and custom code we create for you. Third-party software, themes, plugins and fonts remain subject to their own licenses. We may keep copies for our records and show the finished work in our portfolio unless you ask us not to.",
      ],
    },
    {
      id: "results",
      title: "Results and third-party platforms",
      body: [
        "We use proven methods, but search rankings, AI assistant answers, social media reach and advertising results are controlled by third parties such as Google, Meta and AI providers. We therefore cannot guarantee specific rankings, traffic, leads or sales.",
        "AI tools can make mistakes. Where we build AI chatbots, voice assistants, automations or agents, you are responsible for reviewing their setup and deciding which actions need human approval.",
      ],
    },
    {
      id: "monthly-services",
      title: "Monthly services and cancellation",
      body: [
        "Monthly services run month to month unless your proposal says otherwise. You can cancel with written notice before your next billing date; the service continues until the end of the period already paid.",
      ],
    },
    {
      id: "website-use",
      title: "Using this website",
      body: [
        "The content of this website is provided for general information. You may not copy it for commercial use, attempt to disrupt the website, or use it for anything unlawful. Prices and estimates on the website, including the website calculator, are guides only and are confirmed in a written proposal.",
      ],
    },
    {
      id: "liability",
      title: "Limitation of liability",
      body: [
        "To the extent the law allows, we are not liable for indirect or consequential losses such as lost profits or data, and our total liability for any claim is limited to the amount you paid us for the service concerned in the three months before the claim.",
      ],
    },
    {
      id: "law",
      title: "Governing law",
      body: ["These terms are governed by the laws of the United States and the state in which our business is registered."],
    },
    {
      id: "contact",
      title: "Contact us",
      body: [`Questions about these terms? Email ${email}.`],
    },
  ],
};

export const refundPolicy: LegalPage = {
  slug: "refund-policy",
  name: "Refund Policy",
  metaTitle: "Refund Policy",
  metaDescription: `When and how ${site.name} issues refunds for website, SEO, social media and AI services.`,
  h1: { before: "Refund", accent: "Policy" },
  intro: `We want every client to be happy with our work. This policy explains when refunds are available for services from ${company}. Your signed proposal takes priority where it says something different.`,
  updated,
  sections: [
    {
      id: "before-work-starts",
      title: "Before work starts",
      body: ["If you cancel a project before any work has started, we refund your deposit in full."],
    },
    {
      id: "website-projects",
      title: "Website and fixed-scope projects",
      body: [
        "Once work has started, payments cover the time already spent. If you cancel part way through, we will refund any amount paid beyond the work completed up to the cancellation date, and hand over the work that has been paid for.",
        "Fees are not refundable for stages you have already approved or for a project that has launched.",
      ],
    },
    {
      id: "monthly-services",
      title: "Monthly services",
      body: [
        "SEO, social media, hosting, support and other monthly services can be cancelled at any time before the next billing date. Months already started are not refunded, and you keep access to all work and reports delivered.",
      ],
    },
    {
      id: "third-party-costs",
      title: "Third-party costs",
      body: [
        "Domains, premium themes, plugins, apps, stock content, advertising spend and AI usage fees are paid to other companies and cannot be refunded by us. We will help you request a refund from the provider where their policy allows it.",
      ],
    },
    {
      id: "making-things-right",
      title: "If something is not right",
      body: [
        "If you are unhappy with any part of our work, tell us first. We will fix anything that does not match the agreed scope at no extra cost.",
      ],
    },
    {
      id: "how-to-request",
      title: "How to request a refund",
      body: [
        `Email ${email} with your name, project and the reason for your request. We reply within two business days, and approved refunds are returned to the original payment method within 10 business days.`,
      ],
    },
  ],
};

export const legalPages = [privacyPolicy, terms, refundPolicy];
