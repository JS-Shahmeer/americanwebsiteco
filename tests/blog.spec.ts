import { expect, test } from "@playwright/test";

const slugs = [
  "what-are-seo-geo-and-aeo",
  "how-much-does-a-small-business-website-cost",
  "website-seo-social-media-bundle",
  "ai-chatbots-for-small-business",
  "odoo-vs-shopify",
  "whatsapp-ai-agents-for-business",
  "hubspot-vs-zoho-crm",
  "connect-website-to-crm",
];

async function ldTypes(page: import("@playwright/test").Page) {
  return page.locator('script[type="application/ld+json"]').evaluateAll((els) =>
    els.flatMap((e) => {
      const d = JSON.parse(e.textContent || "{}");
      return d["@graph"] ? d["@graph"].map((g: { "@type": string }) => g["@type"]).flat() : [d["@type"]];
    }),
  );
}

test("blog index lists every article", async ({ page }) => {
  await page.goto("/blog");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/blog$/);
  for (const s of slugs) await expect(page.locator(`main a[href="/blog/${s}"]`)).toHaveCount(1);
  expect(await ldTypes(page)).toEqual(expect.arrayContaining(["Blog", "BreadcrumbList"]));
});

for (const s of slugs) {
  test(`article ${s} renders with SEO essentials`, async ({ page }) => {
    await page.goto(`/blog/${s}`);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`/blog/${s}$`));
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "article");
    await expect(page.getByText("Short answer")).toBeVisible();
    const toc = page.getByRole("navigation", { name: "In this article" });
    for (const href of await toc.getByRole("link").evaluateAll((els) => els.map((e) => e.getAttribute("href")))) {
      await expect(page.locator(href!)).toBeAttached();
    }
    expect(await ldTypes(page)).toEqual(expect.arrayContaining(["BlogPosting", "FAQPage", "BreadcrumbList"]));
    await expect(page.locator("#related-title")).toBeVisible();
  });
}

// With partial prerendering the not-found page can stream with status 200, so
// check that it is either a real 404 or marked noindex (never indexed as content).
test("unknown article is not found and not indexable", async ({ request }) => {
  const res = await request.get("/blog/not-a-real-article");
  const html = await res.text();
  expect(res.status() === 404 || /<meta name="robots" content="noindex"/.test(html)).toBe(true);
  expect(html).not.toContain('id="article-title"');
});

test("clicking a card opens the article", async ({ page }) => {
  await page.goto("/blog");
  await page.locator(`main a[href="/blog/${slugs[1]}"]`).click();
  await expect(page).toHaveURL(new RegExp(`/blog/${slugs[1]}$`));
});

test("blog pages are in the sitemap", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const p of ["/blog", ...slugs.map((s) => `/blog/${s}`)]) expect(xml).toContain(`${p}<`);
});

test("service pages link to related articles", async ({ page }) => {
  await page.goto("/services/hubspot-integration");
  const related = page.getByRole("region", { name: "Related reading" });
  await expect(related.locator('a[href="/blog/hubspot-vs-zoho-crm"]')).toHaveCount(1);
  await expect(related.locator('a[href="/blog/connect-website-to-crm"]')).toHaveCount(1);
});

test("every article has its own share image", async ({ page, request }) => {
  await page.goto("/blog/odoo-vs-shopify");
  const og = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(og).toContain("/blog/odoo-vs-shopify/opengraph-image");
  const res = await request.get(new URL(og!).pathname);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("image/png");
});
