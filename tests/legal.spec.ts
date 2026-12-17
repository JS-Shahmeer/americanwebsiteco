import { expect, test } from "@playwright/test";

const pages = [
  { path: "/privacy-policy", h1: "Privacy" },
  { path: "/terms", h1: "Terms" },
  { path: "/refund-policy", h1: "Refund" },
];

for (const p of pages) {
  test(`${p.path} renders with table of contents and SEO essentials`, async ({ page }) => {
    await page.goto(p.path);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toContainText(p.h1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${p.path}$`));
    await expect(page.locator("time")).toHaveAttribute("datetime", /^\d{4}-\d{2}-\d{2}$/);
    const toc = page.getByRole("navigation", { name: "On this page" });
    const links = toc.getByRole("link");
    expect(await links.count()).toBeGreaterThan(4);
    // every table-of-contents link points at a section on the page
    for (const href of await links.evaluateAll((els) => els.map((e) => e.getAttribute("href")))) {
      await expect(page.locator(href!)).toBeAttached();
    }
    await expect(page.locator('[data-sticky-cta]')).toBeHidden();
  });

  test(`footer links to ${p.path}`, async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(`footer a[href="${p.path}"]`)).toHaveCount(1);
  });
}

test("legal pages are in the sitemap", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const p of pages) expect(xml).toContain(`${p.path}<`);
});
