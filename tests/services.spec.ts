import { expect, test } from "@playwright/test";

const pages = [
  { path: "/services/wix-website-design", h1: "Wix", template: "b" },
  { path: "/services/squarespace-website-design", h1: "Squarespace", template: "b" },
  { path: "/services/shopify-development", h1: "Shopify", template: "b" },
  { path: "/services/wordpress-development", h1: "WordPress", template: "b" },
  { path: "/services/woocommerce-development", h1: "WooCommerce", template: "b" },
  { path: "/services/magento-development", h1: "Magento", template: "b" },
  { path: "/services/bigcommerce-development", h1: "BigCommerce", template: "b" },
  { path: "/services/webflow-development", h1: "Webflow", template: "b" },
  { path: "/services/odoo-website-development", h1: "Odoo", template: "b" },
  { path: "/services/react-development", h1: "React", template: "a" },
  { path: "/services/nextjs-development", h1: "Next.js", template: "a" },
  { path: "/services/vuejs-development", h1: "Vue.js", template: "a" },
  { path: "/services/nodejs-development", h1: "Node.js", template: "a" },
  { path: "/services/laravel-development", h1: "Laravel", template: "a" },
  { path: "/services/ai-chatbots", h1: "Chatbots", template: "c" },
  { path: "/services/ai-voice-assistants", h1: "Assistants", template: "c" },
  { path: "/services/whatsapp-ai-agents", h1: "WhatsApp", template: "c" },
  { path: "/services/ai-automation", h1: "Automation", template: "c" },
  { path: "/services/ai-integrations", h1: "Integrations", template: "c" },
  { path: "/services/business-automation", h1: "Automation", template: "c" },
  { path: "/services/ai-agents", h1: "Agents", template: "c" },
  { path: "/services/odoo-erp-integration", h1: "Odoo ERP", template: "c" },
  { path: "/services/hubspot-integration", h1: "HubSpot", template: "c" },
  { path: "/services/zoho-crm-integration", h1: "Zoho CRM", template: "c" },
  { path: "/services/salesforce-integration", h1: "Salesforce", template: "c" },
  { path: "/services/seo", h1: "& AEO", template: "c" },
  { path: "/services/social-media-marketing", h1: "Marketing", template: "c" },
] as const;

async function ldTypes(page: import("@playwright/test").Page) {
  return page.locator('script[type="application/ld+json"]').evaluateAll((els) =>
    els.flatMap((e) => {
      const d = JSON.parse(e.textContent || "{}");
      return d["@graph"] ? d["@graph"].map((g: { "@type": string | string[] }) => g["@type"]).flat() : [d["@type"]];
    }),
  );
}

test.describe("Service pages", () => {
  for (const p of pages) {
    test(`${p.path} renders with SEO essentials`, async ({ page }) => {
      await page.goto(p.path);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toContainText(p.h1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${p.path}$`));
      await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toContainText("Services");
      expect(await ldTypes(page)).toEqual(expect.arrayContaining(["BreadcrumbList", "Service", "FAQPage"]));
      await expect(page.locator("#faq-title")).toBeVisible();
      await expect(page.locator("#bundle-title")).toContainText("Website + SEO + Social");
      await expect(page.locator("#cta-title")).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(1);
    });
  }

  test("FAQ items expand and collapse", async ({ page }) => {
    await page.goto("/services/seo");
    const second = page.locator('section[aria-labelledby="faq-title"] details').nth(1);
    await expect(second).not.toHaveAttribute("open", "");
    await second.locator("summary").click();
    await expect(second).toHaveAttribute("open", "");
  });

  test("design B has the inline enquiry form and portfolio", async ({ page }) => {
    await page.goto("/services/shopify-development");
    await expect(page.getByRole("form", { name: "Project enquiry" })).toBeVisible();
    await expect(page.locator("#portfolio-title")).toBeVisible();
    await expect(page.locator("#process-title")).toBeVisible();
  });

  test("design C blueprint tabs switch panels", async ({ page }) => {
    await page.goto("/services/social-media-marketing");
    const tabs = page.getByRole("tablist", { name: "Process steps" }).getByRole("tab");
    await expect(tabs).toHaveCount(5);
    await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
    await tabs.nth(2).click();
    await expect(tabs.nth(2)).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toContainText("Create & publish");
    await tabs.nth(2).press("ArrowRight");
    await expect(tabs.nth(3)).toHaveAttribute("aria-selected", "true");
  });

  test("design A shows sub-services and facts", async ({ page }) => {
    await page.goto("/services/nextjs-development");
    await expect(page.locator("#intro-title")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Next.js Websites", exact: true })).toBeVisible();
    await expect(page.locator("#solutions-title")).toBeVisible();
  });

  test("overview groups and links to every service", async ({ page }) => {
    await page.goto("/services");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/services$/);
    for (const p of pages) await expect(page.locator(`main a[href="${p.path}"]`)).toHaveCount(1);
    for (const id of ["cms", "custom", "ai", "crm", "seo", "smm", "bundle"]) await expect(page.locator(`#${id}`)).toBeAttached();
    expect(await ldTypes(page)).toEqual(expect.arrayContaining(["BreadcrumbList", "CollectionPage"]));
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test("service pages are in the sitemap", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    for (const p of ["/services", ...pages.map((x) => x.path)]) expect(xml).toContain(`${p}<`);
  });
});

test("removed service pages redirect", async ({ request }) => {
  for (const [from, to] of [
    ["/services/web-design", "/services"],
    ["/services/graphic-design", "/services"],
    ["/services/marketing", "/services/social-media-marketing"],
  ]) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status()).toBe(308);
    expect(res.headers().location).toBe(to);
  }
});

test("Services mega menu lists the service groups", async ({ page }) => {
  test.skip(page.viewportSize()!.width < 1280, "desktop header only");
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });
  await nav.getByRole("link", { name: "Services", exact: true }).hover();
  for (const name of ["CMS Websites", "Custom Websites", "AI Solutions", "SEO", "Social Media Marketing", "Shopify", "Next.js", "AI Chatbots", "AI Agents", "WhatsApp AI Agents", "CRM & ERP Integrations", "Odoo", "HubSpot", "Zoho CRM", "Salesforce", "Website Calculator"]) {
    await expect(nav.getByRole("link", { name, exact: true }).first()).toBeVisible();
  }
  await expect(nav.getByRole("link", { name: "Industries" })).toHaveCount(0);
});

test("mobile menu shows the service groups", async ({ page }) => {
  test.skip(page.viewportSize()!.width >= 1280, "mobile menu only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("navigation", { name: "Mobile" });
  await menu.getByText("Services", { exact: true }).click();
  await expect(menu.getByRole("link", { name: "WordPress" })).toBeVisible();
  await expect(menu.getByRole("link", { name: "Laravel" })).toBeVisible();
  await expect(menu.getByRole("link", { name: "AI Voice Assistants" })).toBeVisible();
});
