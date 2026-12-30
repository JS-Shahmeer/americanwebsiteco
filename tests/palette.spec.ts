import { expect, test } from "@playwright/test";

// The colour switcher was a testing-phase tool; the owner had it removed before launch (2026-12-31).
test("site uses the lime accent with no colour switcher", async ({ page }) => {
  await page.goto("/");
  const brand = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--color-brand").trim().toLowerCase());
  expect(brand).toBe("#c9f31d");
  await expect(page.getByRole("button", { name: /Change colour palette/ })).toHaveCount(0);
  await expect(page.locator("html")).not.toHaveAttribute("data-palette", /.+/);
});
