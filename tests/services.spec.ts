import { expect, test } from "@playwright/test";

const pages = [
  { path: "/services/graphic-design", h1: "remember", template: "a" },
  { path: "/services/ai-solutions", h1: "for your business", template: "a" },
  { path: "/services/web-design", h1: "Design", template: "b" },
  { path: "/services/web-development", h1: "Development", template: "b" },
  { path: "/services/seo", h1: "& AEO", template: "c" },
  { path: "/services/marketing", h1: "Marketing", template: "c" },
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
    await page.goto("/services/web-design");
    await expect(page.getByRole("form", { name: "Project enquiry" })).toBeVisible();
    await expect(page.locator("#portfolio-title")).toBeVisible();
    await expect(page.locator("#process-title")).toBeVisible();
  });

  test("design C blueprint tabs switch panels", async ({ page }) => {
    await page.goto("/services/marketing");
    const tabs = page.getByRole("tablist", { name: "Process steps" }).getByRole("tab");
    await expect(tabs).toHaveCount(5);
    await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
    await tabs.nth(2).click();
    await expect(tabs.nth(2)).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toContainText("Creative & landing pages");
    await tabs.nth(2).press("ArrowRight");
    await expect(tabs.nth(3)).toHaveAttribute("aria-selected", "true");
  });

  test("design A shows sub-services and facts", async ({ page }) => {
    await page.goto("/services/graphic-design");
    await expect(page.locator("#intro-title")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Logo Design", exact: true })).toBeVisible();
    await expect(page.locator("#solutions-title")).toBeVisible();
  });

  test("overview links to all six services", async ({ page }) => {
    await page.goto("/services");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/services$/);
    for (const p of pages) await expect(page.locator(`main a[href="${p.path}"]`)).toHaveCount(1);
    expect(await ldTypes(page)).toEqual(expect.arrayContaining(["BreadcrumbList", "CollectionPage"]));
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test("service pages are in the sitemap", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    for (const p of ["/services", ...pages.map((x) => x.path)]) expect(xml).toContain(`${p}<`);
  });
});
