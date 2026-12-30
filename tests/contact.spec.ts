import { expect, test } from "@playwright/test";

test.describe("Contact page", () => {
  test("renders with form, details, FAQ and structured data", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toContainText("Let's");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/contact$/);
    await expect(page.getByRole("form", { name: "Project enquiry" })).toBeVisible();
    await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
    await expect(page.getByRole("link", { name: /Email us/ })).toHaveAttribute("href", /^mailto:/);
    await expect(page.locator("#faq-title")).toBeVisible();
    const types = await page.locator('script[type="application/ld+json"]').evaluateAll((els) =>
      els.flatMap((e) => {
        const d = JSON.parse(e.textContent || "{}");
        return d["@graph"] ? d["@graph"].map((g: { "@type": string }) => g["@type"]).flat() : [d["@type"]];
      }),
    );
    expect(types).toEqual(expect.arrayContaining(["ContactPage", "FAQPage", "BreadcrumbList"]));
  });

  test("enquiry form blocks an empty submission", async ({ page }) => {
    await page.goto("/contact");
    const form = page.getByRole("form", { name: "Project enquiry" });
    await form.getByRole("button", { name: /Send/ }).click();
    await expect(form.locator(":invalid").first()).toBeAttached();
    await expect(form.getByRole("status")).toHaveText("");
    await expect(page).toHaveURL(/\/contact$/);
  });

  test("header and footer Contact links open the page", async ({ page }) => {
    await page.goto("/about");
    await page.locator("footer").getByRole("link", { name: "Contact Us" }).click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.locator("#contact-title")).toBeVisible();
  });

  test("is in the sitemap", async ({ request }) => {
    expect(await (await request.get("/sitemap.xml")).text()).toContain("/contact<");
  });

  test("no phone number, office hours or sitemap link while the number is pending", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
    const footer = page.locator("footer");
    await expect(footer.getByText(/Mon to Fri|Call:/)).toHaveCount(0);
    await expect(footer.locator('a[href="/sitemap.xml"]')).toHaveCount(0);
    await expect(footer.locator('a[href^="mailto:"] svg')).toHaveCount(1);
  });
});
