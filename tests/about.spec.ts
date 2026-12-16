import { expect, test } from "@playwright/test";

test.describe("About Us page", () => {
  test("renders hero, sections and one h1", async ({ page }) => {
    await page.goto("/about");
    await expect(page).toHaveTitle(/About Us/);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toContainText("stand out");
    for (const id of ["story-title", "values-title", "tools-title", "testimonials-title", "cta-title"]) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
    await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toContainText("About Us");
  });

  test("has canonical, breadcrumb and AboutPage structured data", async ({ page }) => {
    await page.goto("/about");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/about$/);
    const types = await page.locator('script[type="application/ld+json"]').evaluateAll((els) =>
      els.flatMap((e) => {
        const d = JSON.parse(e.textContent || "{}");
        return d["@graph"] ? d["@graph"].map((g: { "@type": string | string[] }) => g["@type"]).flat() : [d["@type"]];
      }),
    );
    expect(types).toEqual(expect.arrayContaining(["BreadcrumbList", "AboutPage", "Organization"]));
  });

  test("testimonial slider moves with arrows and dots", async ({ page }) => {
    await page.goto("/about");
    const dots = page.getByRole("group", { name: "Choose a testimonial" }).getByRole("button");
    await expect(dots.first()).toHaveAttribute("aria-current", "true");
    await page.getByRole("button", { name: "Next testimonial" }).click();
    await expect(dots.nth(1)).toHaveAttribute("aria-current", "true");
    await page.getByRole("button", { name: "Previous testimonial" }).click();
    await expect(dots.first()).toHaveAttribute("aria-current", "true");
  });

  test("has no horizontal overflow", async ({ page }) => {
    await page.goto("/about");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test("is listed in the sitemap", async ({ request }) => {
    const res = await request.get("/sitemap.xml");
    expect(await res.text()).toContain("/about");
  });
});
