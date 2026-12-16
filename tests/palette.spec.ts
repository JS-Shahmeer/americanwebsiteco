import { expect, test } from "@playwright/test";

const brand = (page: import("@playwright/test").Page) =>
  page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--color-brand").trim().toLowerCase());

test("palette switcher recolours the site and remembers the choice", async ({ page }) => {
  await page.goto("/");
  expect(await brand(page)).toBe("#c9f31d");
  await page.getByRole("button", { name: /Change colour palette/ }).click();
  const group = page.getByRole("radiogroup", { name: "Accent colour" });
  await expect(group.getByRole("radio")).toHaveCount(7);
  await group.getByRole("radio", { name: "Cobalt Blue" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-palette", "blue");
  expect(await brand(page)).toBe("#4d7cff");

  await page.goto("/about");
  await expect(page.locator("html")).toHaveAttribute("data-palette", "blue");

  await page.getByRole("button", { name: /Change colour palette/ }).click();
  await page.getByRole("radio", { name: "Electric Lime" }).click();
  await expect(page.locator("html")).not.toHaveAttribute("data-palette", /.+/);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("radiogroup", { name: "Accent colour" })).toHaveCount(0);
});
