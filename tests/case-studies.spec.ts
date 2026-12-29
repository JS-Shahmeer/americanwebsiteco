import { expect, test } from "@playwright/test";

test.describe("Case Studies page", () => {
  test("renders projects with SEO essentials", async ({ page }) => {
    await page.goto("/case-studies");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/case-studies$/);
    await expect(page.locator("main article")).toHaveCount(14);
    await expect(page.getByText(/Sample/)).toHaveCount(0);
    const types = await page.locator('script[type="application/ld+json"]').evaluateAll((els) =>
      els.map((e) => JSON.parse(e.textContent || "{}")["@type"] ?? JSON.parse(e.textContent || "{}")["@graph"]?.[0]?.["@type"]),
    );
    expect(types).toEqual(expect.arrayContaining(["CollectionPage", "BreadcrumbList"]));
  });

  test("filters by industry", async ({ page }) => {
    await page.goto("/case-studies");
    const filters = page.getByRole("group", { name: "Filter case studies" });
    await filters.getByRole("button", { name: "Law firms" }).click();
    await expect(filters.getByRole("button", { name: "Law firms" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("main article")).toHaveCount(3);
    await filters.getByRole("button", { name: "All" }).click();
    await expect(page.locator("main article")).toHaveCount(14);
  });

  test("project pages render with screens and schema", async ({ page }) => {
    await page.goto("/case-studies");
    await page.getByRole("link", { name: /REVORA Motors/ }).first().click();
    await expect(page).toHaveURL(/\/case-studies\/revora-car-dealership$/);
    await page.goto("/case-studies/revora-car-dealership");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/case-studies\/revora-car-dealership$/);
    await expect(page.getByRole("heading", { name: "What we built" })).toBeVisible();
    await expect(page.locator("#screens-title + ul img")).toHaveCount(5);
    const types = await page.locator('script[type="application/ld+json"]').evaluateAll((els) => els.map((e) => JSON.parse(e.textContent || "{}")["@type"]));
    expect(types).toEqual(expect.arrayContaining(["CreativeWork", "BreadcrumbList"]));
  });

  test("home Work cards open project pages", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('#work a[href^="/case-studies/"]')).toHaveCount(8);
    await expect(page.locator('section[aria-labelledby="cases-title"] a[href^="/case-studies/"]')).toHaveCount(3);
    await expect(page.getByText(/\+180%|Top 3 Rankings|2× Online Orders/)).toHaveCount(0);
  });

  test("home page links to it", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /All case studies/ }).click();
    await expect(page).toHaveURL(/\/case-studies$/);
  });
});
