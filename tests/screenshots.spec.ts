import { test } from "@playwright/test";

// Full-page screenshots for visual review; uploaded as a CI artifact.
test("capture full-page screenshot", async ({ page }, info) => {
  test.setTimeout(120_000);
  await page.goto("/");
  // Scroll through the page so lazy images load.
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 600) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `screenshots/home-${info.project.name}.png`, fullPage: true });
  await page.screenshot({ path: `screenshots/home-${info.project.name}.jpg`, fullPage: true, type: "jpeg", quality: 45, scale: "css" });
});
