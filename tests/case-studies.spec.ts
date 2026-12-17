import { expect, test } from "@playwright/test";

test.describe("Case Studies page", () => {
  test("renders projects with SEO essentials", async ({ page }) => {
    await page.goto("/case-studies");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/case-studies$/);
    await expect(page.locator("main article")).toHaveCount(6);
    const types = await page.locator('script[type="application/ld+json"]').evaluateAll((els) =>
      els.map((e) => JSON.parse(e.textContent || "{}")["@type"] ?? JSON.parse(e.textContent || "{}")["@graph"]?.[0]?.["@type"]),
    );
    expect(types).toEqual(expect.arrayContaining(["CollectionPage", "BreadcrumbList"]));
  });

  test("filters by service", async ({ page }) => {
    await page.goto("/case-studies");
    const filters = page.getByRole("group", { name: "Filter case studies" });
    await filters.getByRole("button", { name: "AI" }).click();
    await expect(filters.getByRole("button", { name: "AI" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("main article")).toHaveCount(2);
    await filters.getByRole("button", { name: "All" }).click();
    await expect(page.locator("main article")).toHaveCount(6);
  });

  test("home page links to it", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /All case studies/ }).click();
    await expect(page).toHaveURL(/\/case-studies$/);
  });
});
