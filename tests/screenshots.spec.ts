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

// Viewport frames of the hero and the Work scroll section with motion on, to review the scroll effect.
test("capture hero and work scroll frames", async ({ page }, info) => {
  test.setTimeout(120_000);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `screenshots/hero-${info.project.name}.jpg`, type: "jpeg", quality: 60, scale: "css" });
  const { top, height } = await page.evaluate(() => {
    const el = document.querySelector("#work") as HTMLElement;
    return { top: el.getBoundingClientRect().top + window.scrollY, height: el.offsetHeight };
  });
  const vh = page.viewportSize()!.height;
  for (const [i, f] of [0.12, 0.3, 0.55].entries()) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top + f * (height - vh));
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `screenshots/work-${info.project.name}-${i + 1}.jpg`, type: "jpeg", quality: 60, scale: "css" });
  }
});

// Full-page JPEG of each inner page module, printed into the CI log for review.
const innerPages = [
  ["about", "/about"],
  ["services", "/services"],
  ["website-calculator", "/website-calculator"],
  ["svc-shopify", "/services/shopify-development"],
  ["svc-wix", "/services/wix-website-design"],
  ["svc-nextjs", "/services/nextjs-development"],
  ["svc-seo", "/services/seo"],
  ["svc-social", "/services/social-media-marketing"],
  ["svc-ai-chatbots", "/services/ai-chatbots"],
] as const;
for (const [name, path] of innerPages) {
  test(`capture ${name} page`, async ({ page }, info) => {
    test.setTimeout(120_000);
    await page.goto(path);
    const height = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < height; y += 600) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(120);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `screenshots/${name}-${info.project.name}.jpg`, fullPage: true, type: "jpeg", quality: 45, scale: "css" });
  });
}
