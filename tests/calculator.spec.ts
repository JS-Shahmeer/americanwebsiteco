import { expect, test } from "@playwright/test";

test("calculator page has one h1, canonical and structured data", async ({ page }) => {
  await page.goto("/website-calculator");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toContainText("Website calculator");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/website-calculator$/);
  await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toContainText("Website Calculator");
  const types = await page.locator('script[type="application/ld+json"]').evaluateAll((els) => els.map((e) => JSON.parse(e.textContent || "{}")["@type"]));
  expect(types).toEqual(expect.arrayContaining(["BreadcrumbList", "WebApplication"]));
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});

test("website calculator updates the estimate", async ({ page }) => {
  await page.goto("/website-calculator");
  const calc = page.locator("#calculator");
  const hours = calc.getByText(/^\d+ Hours$/);
  const before = Number((await hours.textContent())!.split(" ")[0]);
  await calc.getByRole("switch", { name: "E-commerce" }).check({ force: true });
  await expect(calc.getByText("E-commerce", { exact: true }).last()).toBeVisible();
  const after = Number((await hours.textContent())!.split(" ")[0]);
  expect(after).toBeGreaterThan(before);
  await calc.getByRole("radio", { name: /Standard Website/ }).check({ force: true });
  expect(Number((await hours.textContent())!.split(" ")[0])).toBeLessThan(after);
  await calc.getByLabel("Currency").selectOption("EUR");
  await expect(calc.getByText(/€/).first()).toBeVisible();
});

test("calculator fits one screen on desktop", async ({ page, isMobile }) => {
  const vp = page.viewportSize()!;
  test.skip(isMobile || vp.width < 1024, "desktop only");
  await page.goto("/website-calculator");
  const box = await page.locator("#calculator").boundingBox();
  expect(box!.height).toBeLessThanOrEqual(vp.height + 1);
});

test("discuss your project prefills the enquiry form", async ({ page }) => {
  await page.goto("/website-calculator");
  await page.getByRole("link", { name: /Discuss your project/ }).click();
  await expect(page.locator("#contact textarea")).toHaveValue(/^Website calculator estimate:/);
});

test("header and sitemap link to the calculator page", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('header a[href="/website-calculator"]').first()).toBeAttached();
  await expect(page.locator('footer a[href="/website-calculator"]')).toHaveCount(1);
  expect(await (await request.get("/sitemap.xml")).text()).toContain("/website-calculator<");
});
