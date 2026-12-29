import { expect, test } from "@playwright/test";

const sticky = (page: import("@playwright/test").Page) => page.locator("[data-sticky-cta]").getByRole("button", { name: "Request Proposal" });

test("sticky Request Proposal opens the popup form on an inner page", async ({ page }) => {
  await page.goto("/services/seo");
  await page.evaluate(() => window.scrollTo({ top: 1400, behavior: "instant" }));
  await expect(sticky(page)).toBeVisible();
  await sticky(page).click();

  const dialog = page.getByRole("dialog", { name: "Let's talk." });
  await expect(dialog).toBeVisible();
  const form = dialog.getByRole("form", { name: "Project enquiry" });
  for (const label of ["Full name", "Email", "Phone (optional)", "Project details"]) {
    await expect(form.getByLabel(label)).toBeVisible();
  }
  await expect(form.getByRole("combobox", { name: /^Service/ })).toBeVisible();
  // Service pages preselect their own service.
  await expect(form.getByRole("combobox", { name: /^Service/ })).toHaveValue("SEO, GEO & AEO");
  // Optional SMS consent with the company name and a privacy link, unticked by default.
  const sms = form.getByRole("checkbox", { name: /receive communications by text message/ });
  await expect(sms).not.toBeChecked();
  await expect(form).toContainText("appointment scheduling from American Website Co");
  await expect(form.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute("href", "/privacy-policy#text-messages");
  // Required fields are validated before sending.
  await form.getByRole("button", { name: "Send my enquiry" }).click();
  await expect(dialog).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("sticky button follows client-side navigation", async ({ page }) => {
  test.skip(page.viewportSize()!.width < 1280, "uses the desktop header links");
  await page.goto("/about");
  await page.locator("header").getByRole("link", { name: "Calculator", exact: true }).click();
  await page.waitForURL("**/website-calculator");
  await page.locator("header").getByRole("link", { name: "About Us", exact: true }).click();
  await page.waitForURL("**/about");
  await page.evaluate(() => window.scrollTo({ top: 1200, behavior: "instant" }));
  await expect(sticky(page)).toBeVisible();
});

test("header Request Proposal opens the popup and the close button closes it", async ({ page }) => {
  test.skip(page.viewportSize()!.width < 640, "header button is hidden on small phones");
  await page.goto("/about");
  await page.locator("header").getByRole("button", { name: "Request Proposal" }).click();
  const dialog = page.getByRole("dialog", { name: "Let's talk." });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeHidden();
});

for (const path of ["/contact", "/privacy-policy", "/terms", "/refund-policy"]) {
  test(`no sticky button on ${path}`, async ({ page }) => {
    const res = await page.goto(path);
    test.skip(res?.status() === 404, `${path} is not built yet`);
    await page.evaluate(() => window.scrollTo({ top: 400, behavior: "instant" }));
    await page.waitForTimeout(300);
    await expect(page.locator("[data-sticky-cta]")).toHaveCount(0);
  });
}
