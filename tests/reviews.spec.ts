import { expect, test } from "@playwright/test";

test.describe("Reviews page", () => {
  test("renders platforms, testimonials and review promise", async ({ page }) => {
    await page.goto("/reviews");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/reviews$/);
    await expect(page.getByRole("list", { name: "Review platforms" })).toBeVisible();
    expect(await page.locator("#testimonials-title ~ ul figure").count()).toBeGreaterThan(2);
    await expect(page.locator("#promise-title")).toBeVisible();
    await expect(page.locator("#leave-title")).toBeVisible();
  });

  test("does not claim ratings it cannot back up", async ({ page }) => {
    await page.goto("/reviews");
    const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
    for (const json of ld) {
      expect(json).not.toContain("AggregateRating");
      expect(json).not.toContain('"Review"');
    }
  });

  test("footer links to it", async ({ page }) => {
    await page.goto("/");
    await page.locator("footer").getByRole("link", { name: "Reviews" }).click();
    await expect(page).toHaveURL(/\/reviews$/);
  });
});
