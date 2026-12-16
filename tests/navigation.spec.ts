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

// A header dropdown used to change page must close, even though the pointer is still over it.
test("services dropdown closes after choosing a page", async ({ page }) => {
  test.skip(page.viewportSize()!.width < 1280, "uses the desktop header dropdown");
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });
  await nav.getByRole("link", { name: "Services", exact: true }).hover();
  const item = nav.getByRole("link", { name: "WordPress", exact: true });
  await expect(item).toBeVisible();
  await item.click();
  await page.waitForURL("**/services/wordpress-development");
  await expect(nav.getByRole("link", { name: "Shopify", exact: true })).toBeHidden();

  // It opens again once the pointer leaves and comes back.
  await page.mouse.move(700, 600);
  await nav.getByRole("link", { name: "Services", exact: true }).hover();
  await expect(nav.getByRole("link", { name: "Shopify", exact: true })).toBeVisible();
});
