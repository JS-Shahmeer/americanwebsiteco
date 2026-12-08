import { test } from "@playwright/test";

// Full-page screenshots for visual review; uploaded as a CI artifact.
test("capture full-page screenshot", async ({ page }, info) => {
  await page.goto("/", { waitUntil: "networkidle" });
  // Scroll through the page so lazy images load.
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 600) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForLoadState("networkidle");
  await page.screenshot({ path: `screenshots/home-${info.project.name}.png`, fullPage: true });
});
