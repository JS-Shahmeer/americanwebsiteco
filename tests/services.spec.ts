import { expect, test } from "@playwright/test";

const pages = [
  { path: "/services/wix-website-design", h1: "Wix", layout: "a" },
  { path: "/services/squarespace-website-design", h1: "Squarespace", layout: "a" },
  { path: "/services/shopify-development", h1: "Shopify", layout: "a" },
  { path: "/services/wordpress-development", h1: "WordPress", layout: "a" },
  { path: "/services/woocommerce-development", h1: "WooCommerce", layout: "a" },
  { path: "/services/magento-development", h1: "Magento", layout: "a" },
  { path: "/services/bigcommerce-development", h1: "BigCommerce", layout: "a" },
  { path: "/services/webflow-development", h1: "Webflow", layout: "a" },
  { path: "/services/odoo-website-development", h1: "Odoo", layout: "a" },
  { path: "/services/react-development", h1: "React", layout: "a" },
  { path: "/services/nextjs-development", h1: "Next.js", layout: "a" },
  { path: "/services/vuejs-development", h1: "Vue.js", layout: "a" },
  { path: "/services/nodejs-development", h1: "Node.js", layout: "a" },
  { path: "/services/laravel-development", h1: "Laravel", layout: "a" },
  { path: "/services/ai-chatbots", h1: "Chatbots", layout: "b" },
  { path: "/services/ai-voice-assistants", h1: "Assistants", layout: "b" },
  { path: "/services/whatsapp-ai-agents", h1: "WhatsApp", layout: "b" },
  { path: "/services/ai-automation", h1: "Automation", layout: "b" },
  { path: "/services/ai-integrations", h1: "Integrations", layout: "b" },
  { path: "/services/business-automation", h1: "Automation", layout: "b" },
  { path: "/services/ai-agents", h1: "Agents", layout: "b" },
  { path: "/services/odoo-erp-integration", h1: "Odoo ERP", layout: "b" },
  { path: "/services/hubspot-integration", h1: "HubSpot", layout: "b" },
  { path: "/services/zoho-crm-integration", h1: "Zoho CRM", layout: "b" },
  { path: "/services/salesforce-integration", h1: "Salesforce", layout: "b" },
  { path: "/services/seo", h1: "everywhere", layout: "c" },
  { path: "/services/social-media-marketing", h1: "customers scroll", layout: "c" },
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

  test("layout A has the inline form, fit check, packages and build steps", async ({ page }) => {
    await page.goto("/services/shopify-development");
    await expect(page.getByRole("form", { name: "Project enquiry" })).toBeVisible();
    await expect(page.getByText("Shopify Certified Partner").first()).toBeVisible();
    await expect(page.locator("#solutions-title")).toBeVisible();
    await expect(page.getByText("Great fit if")).toBeVisible();
    await expect(page.locator('section[aria-labelledby="packages-title"] li[aria-labelledby]')).toHaveCount(3);
    await expect(page.locator('section[aria-labelledby="process-title"] ol > li')).toHaveCount(4);
    await expect(page.locator("#cta-title")).toContainText("store?");
  });

  test("layout A custom pages show sub-services", async ({ page }) => {
    await page.goto("/services/nextjs-development");
    await expect(page.locator("#intro-title")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Next.js Websites", exact: true })).toBeVisible();
    await expect(page.locator("#solutions-title")).toBeVisible();
  });

  test("layout B shows the product mock, flow and roadmap", async ({ page }) => {
    await page.goto("/services/ai-chatbots");
    await expect(page.getByText("Example conversation for illustration")).toBeVisible();
    await expect(page.locator('section[aria-labelledby="how-title"] ol > li')).toHaveCount(5);
    await expect(page.locator('section[aria-labelledby="blueprint-title"] ol > li')).toHaveCount(5);
    await page.goto("/services/hubspot-integration");
    await expect(page.getByText("Example pipeline for illustration")).toBeVisible();
  });

  test("layout C free check opens the proposal form with the address filled in", async ({ page }) => {
    await page.goto("/services/seo");
    const check = page.getByRole("form", { name: "Free visibility check" }).first();
    await check.getByRole("textbox").fill("example.com");
    await check.getByRole("button").click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('textarea[name="message"]')).toHaveValue(/example\.com/);
  });

  test("overview groups and links to every service", async ({ page }) => {
    await page.goto("/services");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/services$/);
    for (const p of pages) await expect(page.locator(`main a[href="${p.path}"]`)).toHaveCount(1);
    for (const id of ["cms", "stores", "custom", "ai", "crm", "seo", "smm", "bundle"]) await expect(page.locator(`#${id}`)).toBeAttached();
    expect(await ldTypes(page)).toEqual(expect.arrayContaining(["BreadcrumbList", "CollectionPage"]));
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test("category pages (Template 4) list their services", async ({ page }) => {
    for (const [path, h1, links] of [
      ["/services/website-design", "bring customers", ["/services/wix-website-design", "/services/odoo-website-development"]],
      ["/services/ecommerce-development", "that sell", ["/services/shopify-development", "/services/bigcommerce-development"]],
      ["/services/custom-web-development", "templates", ["/services/nextjs-development", "/services/laravel-development"]],
      ["/services/ai-solutions", "appointments", ["/services/ai-chatbots", "/services/ai-agents"]],
      ["/services/crm-erp-integration", "one place", ["/services/hubspot-integration", "/services/salesforce-integration"]],
    ] as const) {
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toContainText(h1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${path}$`));
      for (const l of links) await expect(page.locator(`main a[href="${l}"]`).first()).toBeAttached();
      await expect(page.locator("#compare-title")).toBeVisible();
      await expect(page.locator('section[aria-labelledby="packages-title"] li[aria-labelledby]')).toHaveCount(3);
      expect(await ldTypes(page)).toEqual(expect.arrayContaining(["BreadcrumbList", "CollectionPage", "FAQPage"]));
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(1);
    }
  });

  test("service page breadcrumbs include the category", async ({ page }) => {
    await page.goto("/services/shopify-development");
    const crumbs = page.getByRole("navigation", { name: "Breadcrumb" });
    await expect(crumbs.getByRole("link", { name: "Ecommerce Development" })).toHaveAttribute("href", "/services/ecommerce-development");
  });

  test("service pages are in the sitemap", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    for (const p of ["/services", "/services/website-design", "/services/ai-solutions", ...pages.map((x) => x.path)]) expect(xml).toContain(`${p}<`);
  });
});

test("removed service pages redirect", async ({ request }) => {
  for (const [from, to] of [
    ["/services/web-development", "/services"],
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
  for (const name of ["Websites", "Online Stores", "Custom Websites", "AI Solutions", "SEO", "Social Media Marketing", "Shopify", "Next.js", "AI Chatbots", "AI Agents", "WhatsApp AI Agents", "CRM & ERP Integrations", "Odoo", "HubSpot", "Zoho CRM", "Salesforce", "Website Calculator"]) {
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
