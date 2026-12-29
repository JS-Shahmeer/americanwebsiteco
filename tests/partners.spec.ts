import { expect, test } from "@playwright/test";

for (const path of ["/", "/about"]) {
  test(`partner badges and statement on ${path}`, async ({ page }) => {
    await page.goto(path);
    const section = page.locator("#partners");
    await expect(section.getByRole("heading", { level: 2 })).toContainText("Certified partners");
    const badges = section.getByRole("list", { name: "Partner certifications" }).getByRole("listitem");
    await expect(badges).toHaveCount(4);
    for (const n of ["Shopify", "Odoo", "Zoho", "Microsoft"]) await expect(section.getByRole("img", { name: `${n} logo` })).toBeVisible();
    for (const t of ["Shopify", "Odoo", "Zoho", "Microsoft", "Advanced Partner", "Gold Partner"]) await expect(section.getByText(t, { exact: true }).first()).toBeVisible();
    await expect(section).toContainText("certified Shopify, Odoo, Zoho Advanced and Microsoft Gold partner");
    await expect(section).toContainText("research into your industry, audience and competitors");
    await expect(section.locator('a[href="/services/whatsapp-ai-agents"]')).toHaveCount(1);
    await expect(section.locator('a[href="/services/salesforce-integration"]')).toHaveCount(1);
  });
}

test("organization schema lists partner credentials and CRM skills", async ({ page }) => {
  await page.goto("/");
  const org = await page.locator('script[type="application/ld+json"]').evaluateAll((els) =>
    els.flatMap((e) => JSON.parse(e.textContent || "{}")["@graph"] ?? []).find((n: { "@type": string | string[] }) => [n["@type"]].flat().includes("Organization")),
  );
  expect(org.hasCredential.map((c: { name: string }) => c.name)).toEqual(["Shopify Certified Partner", "Odoo Certified Partner", "Zoho Advanced Partner", "Microsoft Gold Partner"]);
  expect(org.knowsAbout).toEqual(expect.arrayContaining(["Odoo", "HubSpot", "Zoho CRM", "Salesforce", "WhatsApp AI agents"]));
});

test("footer and contact form include CRM & ERP", async ({ page }) => {
  await page.goto("/contact");
  for (const slug of ["odoo-erp-integration", "hubspot-integration", "zoho-crm-integration", "salesforce-integration"]) {
    await expect(page.locator(`footer a[href="/services/${slug}"]`)).toHaveCount(1);
  }
  await expect(page.locator("option", { hasText: "CRM / ERP integration" }).first()).toBeAttached();
});

test("home process starts with research", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#process")).toContainText("Research & Discovery");
});
