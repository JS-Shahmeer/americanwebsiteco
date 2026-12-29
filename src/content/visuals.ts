// Photos supplied by the owner (Visuals folder), resized into /public/images.
// Missing entries were left out on purpose (third-party brands or off-topic); pages fall back to the older photo.

export type PageVisuals = {
  hero?: string;
  feature?: string;
  cta?: string;
  process?: (string | undefined)[];
};

/** Per service page, keyed by slug. */
export const serviceVisuals: Record<string, PageVisuals> = {
  "ai-agents": {
    feature: "/images/ai-agents/ai-agents-feature.webp",
    cta: "/images/ai-agents/ai-agents-cta.webp",
    process: [
      "/images/ai-agents/ai-agents-process-1.webp",
      "/images/ai-agents/ai-agents-process-2.webp",
      "/images/ai-agents/ai-agents-process-3.webp",
      "/images/ai-agents/ai-agents-process-4.webp",
      undefined,
    ],
  },
  "ai-automation": {
    hero: "/images/ai-automation/ai-automation-hero.webp",
    feature: "/images/ai-automation/ai-automation-feature.webp",
    cta: "/images/ai-automation/ai-automation-cta.webp",
    process: [
      "/images/ai-automation/ai-automation-process-1.webp",
      "/images/ai-automation/ai-automation-process-2.webp",
      "/images/ai-automation/ai-automation-process-3.webp",
      "/images/ai-automation/ai-automation-process-4.webp",
      "/images/ai-automation/ai-automation-process-5.webp",
    ],
  },
  "ai-chatbots": {
    feature: "/images/ai-chatbots/ai-chatbots-feature.webp",
    cta: "/images/ai-chatbots/ai-chatbots-cta.webp",
    process: [
      "/images/ai-chatbots/ai-chatbots-process-1.webp",
      undefined,
      "/images/ai-chatbots/ai-chatbots-process-3.webp",
      "/images/ai-chatbots/ai-chatbots-process-4.webp",
      "/images/ai-chatbots/ai-chatbots-process-5.webp",
    ],
  },
  "ai-integrations": {
    hero: "/images/ai-integrations/ai-integrations-hero.webp",
    feature: "/images/ai-integrations/ai-integrations-feature.webp",
    cta: "/images/ai-integrations/ai-integrations-cta.webp",
    process: [
      "/images/ai-integrations/ai-integrations-process-1.webp",
      undefined,
      "/images/ai-integrations/ai-integrations-process-3.webp",
      "/images/ai-integrations/ai-integrations-process-4.webp",
      undefined,
    ],
  },
  "ai-voice-assistants": {
    hero: "/images/ai-voice-assistants/ai-voice-assistants-hero.webp",
    feature: "/images/ai-voice-assistants/ai-voice-assistants-feature.webp",
    cta: "/images/ai-voice-assistants/ai-voice-assistants-cta.webp",
    process: [
      "/images/ai-voice-assistants/ai-voice-assistants-process-1.webp",
      undefined,
      "/images/ai-voice-assistants/ai-voice-assistants-process-3.webp",
      "/images/ai-voice-assistants/ai-voice-assistants-process-4.webp",
      undefined,
    ],
  },
  "bigcommerce-development": {
    hero: "/images/bigcommerce-development/bigcommerce-hero.webp",
    process: [
      "/images/bigcommerce-development/bigcommerce-process-1-research.webp",
      "/images/bigcommerce-development/bigcommerce-process-2-design.webp",
      undefined,
      "/images/bigcommerce-development/bigcommerce-process-4-launch.webp",
    ],
  },
  "business-automation": {
    hero: "/images/business-automation/business-automation-hero.webp",
    feature: "/images/business-automation/business-automation-feature.webp",
    cta: "/images/business-automation/business-automation-cta.webp",
    process: [
      "/images/business-automation/business-automation-process-1.webp",
      undefined,
      "/images/business-automation/business-automation-process-3.webp",
      "/images/business-automation/business-automation-process-4.webp",
      "/images/business-automation/business-automation-process-5.webp",
    ],
  },
  "hubspot-integration": {
    hero: "/images/hubspot-integration/hubspot-integration-hero.webp",
    feature: "/images/hubspot-integration/hubspot-integration-feature.webp",
    cta: "/images/hubspot-integration/hubspot-integration-cta.webp",
    process: [
      "/images/hubspot-integration/hubspot-integration-process-1.webp",
      undefined,
      "/images/hubspot-integration/hubspot-integration-process-3.webp",
      "/images/hubspot-integration/hubspot-integration-process-4.webp",
      "/images/hubspot-integration/hubspot-integration-process-5.webp",
    ],
  },
  "laravel-development": {
    feature: "/images/laravel-development/laravel-development-feature.webp",
  },
  "magento-development": {
    hero: "/images/magento-development/magento-hero.webp",
    process: [
      "/images/magento-development/magento-process-1-research.webp",
      "/images/magento-development/magento-process-2-design.webp",
      "/images/magento-development/magento-process-3-build.webp",
      "/images/magento-development/magento-process-4-launch.webp",
    ],
  },
  "nextjs-development": {
    hero: "/images/nextjs-development/nextjs-development-hero.webp",
    feature: "/images/nextjs-development/nextjs-development-feature.webp",
  },
  "odoo-erp-integration": {
    hero: "/images/odoo-erp-integration/odoo-erp-integration-hero.webp",
    cta: "/images/odoo-erp-integration/odoo-erp-integration-cta.webp",
    process: [
      "/images/odoo-erp-integration/odoo-erp-integration-process-1.webp",
      "/images/odoo-erp-integration/odoo-erp-integration-process-2.webp",
      "/images/odoo-erp-integration/odoo-erp-integration-process-3.webp",
      "/images/odoo-erp-integration/odoo-erp-integration-process-4.webp",
      "/images/odoo-erp-integration/odoo-erp-integration-process-5.webp",
    ],
  },
  "odoo-website-development": {
    hero: "/images/odoo-website-development/odoo-hero.webp",
    process: [
      "/images/odoo-website-development/odoo-process-1-research.webp",
      "/images/odoo-website-development/odoo-process-2-design.webp",
      "/images/odoo-website-development/odoo-process-3-build.webp",
      "/images/odoo-website-development/odoo-process-4-launch.webp",
    ],
  },
  "react-development": {
    hero: "/images/react-development/react-hero.webp",
    feature: "/images/react-development/react-feature.webp",
  },
  "salesforce-integration": {
    hero: "/images/salesforce-integration/salesforce-integration-hero.webp",
    feature:
      "/images/salesforce-integration/salesforce-integration-feature.webp",
    cta: "/images/salesforce-integration/salesforce-integration-cta.webp",
    process: [
      "/images/salesforce-integration/salesforce-integration-process-1.webp",
      "/images/salesforce-integration/salesforce-integration-process-2.webp",
      "/images/salesforce-integration/salesforce-integration-process-3.webp",
      undefined,
      "/images/salesforce-integration/salesforce-integration-process-5.webp",
    ],
  },
  seo: {
    hero: "/images/seo/seo-hero.webp",
    feature: "/images/seo/seo-feature.webp",
    cta: "/images/seo/seo-cta.webp",
    process: [
      "/images/seo/seo-process-1.webp",
      "/images/seo/seo-process-2.webp",
      "/images/seo/seo-process-3.webp",
      "/images/seo/seo-process-4.webp",
      "/images/seo/seo-process-5.webp",
    ],
  },
  "shopify-development": {
    hero: "/images/shopify-development/shopify-hero.webp",
    process: [
      "/images/shopify-development/shopify-process-1-research.webp",
      undefined,
      "/images/shopify-development/shopify-process-3-build.webp",
      "/images/shopify-development/shopify-process-4-launch.webp",
    ],
  },
  "social-media-marketing": {
    hero: "/images/social-media-marketing/social-media-marketing-hero.webp",
    cta: "/images/social-media-marketing/social-media-marketing-cta.webp",
    process: [
      "/images/social-media-marketing/social-media-marketing-process-1.webp",
      "/images/social-media-marketing/social-media-marketing-process-2.webp",
      "/images/social-media-marketing/social-media-marketing-process-3.webp",
      "/images/social-media-marketing/social-media-marketing-process-4.webp",
      "/images/social-media-marketing/social-media-marketing-process-5.webp",
    ],
  },
  "squarespace-website-design": {
    hero: "/images/squarespace-website-design/squarespace-stock-01-hero-portfolio-laptop.webp",
    feature:
      "/images/squarespace-website-design/squarespace-stock-06-custom-touch-style-guide.webp",
    process: [
      "/images/squarespace-website-design/squarespace-stock-02-how-research-notes.webp",
      "/images/squarespace-website-design/squarespace-stock-03-how-design-moodboard.webp",
      "/images/squarespace-website-design/squarespace-stock-04-how-build-phone-laptop.webp",
      "/images/squarespace-website-design/squarespace-stock-05-how-launch-analytics.webp",
    ],
  },
  "vuejs-development": {
    hero: "/images/vuejs-development/vuejs-development-hero.webp",
    feature: "/images/vuejs-development/vuejs-development-feature.webp",
  },
  "webflow-development": {
    hero: "/images/webflow-development/webflow-hero.webp",
    process: [
      "/images/webflow-development/webflow-process-1-research.webp",
      "/images/webflow-development/webflow-process-2-design.webp",
      "/images/webflow-development/webflow-process-3-build.webp",
      "/images/webflow-development/webflow-process-4-launch.webp",
    ],
  },
  "whatsapp-ai-agents": {
    hero: "/images/whatsapp-ai-agents/whatsapp-ai-agents-hero.webp",
    feature: "/images/whatsapp-ai-agents/whatsapp-ai-agents-feature.webp",
    cta: "/images/whatsapp-ai-agents/whatsapp-ai-agents-cta.webp",
    process: [
      "/images/whatsapp-ai-agents/whatsapp-ai-agents-process-1.webp",
      "/images/whatsapp-ai-agents/whatsapp-ai-agents-process-2.webp",
      "/images/whatsapp-ai-agents/whatsapp-ai-agents-process-3.webp",
      "/images/whatsapp-ai-agents/whatsapp-ai-agents-process-4.webp",
      "/images/whatsapp-ai-agents/whatsapp-ai-agents-process-5.webp",
    ],
  },
  "wix-website-design": {
    hero: "/images/wix-website-design/wix-hero.webp",
    process: [
      "/images/wix-website-design/wix-process-1-research.webp",
      "/images/wix-website-design/wix-process-2-design.webp",
      "/images/wix-website-design/wix-process-3-build.webp",
      undefined,
    ],
  },
  "woocommerce-development": {
    hero: "/images/woocommerce-development/woocommerce-hero.webp",
    process: [
      "/images/woocommerce-development/woocommerce-process-1-research.webp",
      "/images/woocommerce-development/woocommerce-process-2-design.webp",
      "/images/woocommerce-development/woocommerce-process-3-build.webp",
      "/images/woocommerce-development/woocommerce-process-4-launch.webp",
    ],
  },
  "wordpress-development": {
    hero: "/images/wordpress-development/wordpress-hero.webp",
    process: [
      "/images/wordpress-development/wordpress-process-1-research.webp",
      "/images/wordpress-development/wordpress-process-2-design.webp",
      "/images/wordpress-development/wordpress-process-3-build.webp",
      "/images/wordpress-development/wordpress-process-4-launch.webp",
    ],
  },
  "zoho-crm-integration": {
    hero: "/images/zoho-crm-integration/zoho-crm-integration-hero.webp",
    feature: "/images/zoho-crm-integration/zoho-crm-integration-feature.webp",
    cta: "/images/zoho-crm-integration/zoho-crm-integration-cta.webp",
    process: [
      "/images/zoho-crm-integration/zoho-crm-integration-process-1.webp",
      "/images/zoho-crm-integration/zoho-crm-integration-process-2.webp",
      "/images/zoho-crm-integration/zoho-crm-integration-process-3.webp",
      undefined,
      "/images/zoho-crm-integration/zoho-crm-integration-process-5.webp",
    ],
  },
};

/** Home, /services, about, blog and calculator photos, keyed by file name. */
export const visuals = {
  "about-growth": "/images/about/about-growth.webp",
  "about-hero": "/images/about/about-hero.webp",
  "blog-featured-article": "/images/blog/blog-featured-article.webp",
  "home-card-ai-solutions": "/images/home/home-card-ai-solutions.webp",
  "home-card-cms-websites": "/images/home/home-card-cms-websites.webp",
  "home-card-crm-erp": "/images/home/home-card-crm-erp.webp",
  "home-card-custom-websites": "/images/home/home-card-custom-websites.webp",
  "home-card-ecommerce": "/images/home/home-card-ecommerce.webp",
  "home-card-social-media": "/images/home/home-card-social-media.webp",
  "home-card-website-seo-smm": "/images/home/home-card-website-seo-smm.webp",
  "home-growth-dashboard": "/images/home/home-growth-dashboard.webp",
  "home-intro-seo": "/images/home/home-intro-seo.webp",
  "home-intro-strategy": "/images/home/home-intro-strategy.webp",
  "home-process-1-discovery": "/images/home/home-process-1-discovery.webp",
  "home-process-2-strategy": "/images/home/home-process-2-strategy.webp",
  "home-process-3-design": "/images/home/home-process-3-design.webp",
  "home-process-4-testing": "/images/home/home-process-4-testing.webp",
  "home-process-5-launch": "/images/home/home-process-5-launch.webp",
  "home-values-meeting": "/images/home/home-values-meeting.webp",
  "home-values-workstation": "/images/home/home-values-workstation.webp",
  "home-visibility-team": "/images/home/home-visibility-team.webp",
  "services-category-ai-appointments":
    "/images/services/services-category-ai-appointments.webp",
  "services-category-crm-erp":
    "/images/services/services-category-crm-erp.webp",
  "services-category-custom-builds":
    "/images/services/services-category-custom-builds.webp",
  "services-category-get-found":
    "/images/services/services-category-get-found.webp",
  "services-category-online-stores":
    "/images/services/services-category-online-stores.webp",
  "services-category-websites":
    "/images/services/services-category-websites.webp",
  "website-calculator-hero":
    "/images/website-calculator/website-calculator-hero.webp",
} as const;

/** The owner's photos for one service page (empty when there are none). */
export const pageVisuals = (slug: string): PageVisuals => serviceVisuals[slug] ?? {};
