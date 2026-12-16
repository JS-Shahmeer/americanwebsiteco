import { expect, test } from "@playwright/test";

// Page-to-page navigation must land instantly at the very top, even with smooth scrolling enabled.
test("navigating between pages starts at the top", async ({ page }) => {
  test.skip(page.viewportSize()!.width < 1280, "uses the desktop header links");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.evaluate(() => window.scrollTo({ top: 3000, behavior: "instant" }));
  await page.locator("header").getByRole("link", { name: "About Us", exact: true }).first().click();
  await page.waitForURL("**/about");
  await page.waitForTimeout(150);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);

  await page.evaluate(() => window.scrollTo({ top: 2000, behavior: "instant" }));
  await page.locator('header a[href="/"]').first().click();
  await page.waitForURL((url) => url.pathname === "/");
  await page.waitForTimeout(150);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});
