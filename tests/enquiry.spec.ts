import { expect, test } from "@playwright/test";

test.describe("enquiry API", () => {
  test.beforeEach(() => test.skip(test.info().project.name !== "desktop", "API checks run once"));

  test("rejects invalid input", async ({ request }) => {
    expect((await request.post("/api/enquiry", { data: { name: "", email: "x", message: "" } })).status()).toBe(400);
    expect((await request.post("/api/enquiry", { data: "not json", headers: { "content-type": "application/json" } })).status()).toBe(400);
    expect((await request.post("/api/enquiry", { data: { name: "A", email: "a@b.co", message: "x".repeat(6000) } })).status()).toBe(400);
  });

  test("silently accepts honeypot submissions", async ({ request }) => {
    const res = await request.post("/api/enquiry", { data: { name: "Bot", email: "bot@x.co", message: "spam", website: "http://spam" } });
    expect(res.status()).toBe(200);
  });

  test("reports when SMTP is not configured", async ({ request }) => {
    test.skip(Boolean(process.env.SMTP_USER), "SMTP configured");
    const res = await request.post("/api/enquiry", { data: { name: "Jane", email: "jane@example.com", message: "Hello" }, headers: { "x-forwarded-for": "10.0.0.9" } });
    expect(res.status()).toBe(503);
  });
});

test("form shows a fallback with the email address when sending fails", async ({ page }) => {
  await page.route("**/api/enquiry", (route) => route.fulfill({ status: 503, body: '{"ok":false}' }));
  await page.goto("/contact");
  const form = page.getByRole("form", { name: "Project enquiry" });
  await form.getByLabel("Full name").fill("Jane Smith");
  await form.getByLabel("Email").fill("jane@example.com");
  await form.getByLabel("Project details").fill("We need a new website.");
  await form.getByRole("button", { name: "Send my enquiry" }).click();
  await expect(form.getByRole("status")).toContainText("could not be sent");
  await expect(form.getByRole("status").getByRole("link")).toHaveAttribute("href", /^mailto:/);
});

test("form confirms when the enquiry is sent", async ({ page }) => {
  let payload: Record<string, string> = {};
  await page.route("**/api/enquiry", (route) => {
    payload = route.request().postDataJSON();
    return route.fulfill({ status: 200, body: '{"ok":true}', contentType: "application/json" });
  });
  await page.goto("/contact");
  const form = page.getByRole("form", { name: "Project enquiry" });
  await form.getByLabel("Full name").fill("Jane Smith");
  await form.getByLabel("Email").fill("jane@example.com");
  await form.getByLabel("Project details").fill("We need a new website.");
  await form.getByRole("button", { name: "Send my enquiry" }).click();
  await expect(form.getByRole("status")).toContainText("has been sent");
  expect(payload).toMatchObject({ name: "Jane Smith", email: "jane@example.com", page: "/contact" });
  await expect(form.getByLabel("Full name")).toHaveValue("");
});
