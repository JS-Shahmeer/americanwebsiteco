import { expect, test } from "@playwright/test";

test.describe("Home page", () => {
  test("renders key sections with one h1", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("We build websites");
    for (const id of ["services-title", "why-title", "process-title", "work-title", "calculator-title", "values-title", "faq-title", "contact-title"]) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
  });

  test("has no horizontal overflow", async ({ page }) => {
    await page.goto("/");
    const offenders = await page.evaluate(() =>
      [...document.querySelectorAll("body *")]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          if (r.width === 0) return false;
          // ignore content inside elements that clip their own overflow
          for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
            const o = getComputedStyle(p).overflowX;
            if (o !== "visible") return false;
          }
          return r.right > window.innerWidth + 1 || r.left < -1;
        })
        .slice(0, 5)
        .map((el) => `${el.tagName}.${String(el.className).slice(0, 80)}`),
    );
    expect(offenders, "elements wider than the viewport").toEqual([]);
  });

  test("SEO metadata is present", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/American Website Co/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /web design/i);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /americanwebsiteco\.com\/?$/);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    await expect(page.locator("html")).toHaveAttribute("lang", "en-US");
  });

  test("structured data (Organization, WebSite, FAQPage) is valid JSON", async ({ page }) => {
    await page.goto("/");
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = blocks.flatMap((b) => {
      const json = JSON.parse(b);
      const nodes = json["@graph"] ?? [json];
      return nodes.flatMap((n: { "@type": string | string[] }) => n["@type"]);
    });
    expect(types).toEqual(expect.arrayContaining(["Organization", "WebSite", "FAQPage"]));
  });

  test("FAQ items expand", async ({ page }) => {
    await page.goto("/");
    const q = page.getByText("How long does it take to build a website?");
    await q.click();
    await expect(page.getByText(/one-page site usually takes/)).toBeVisible();
  });

  test("tabs switch capability panels", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("tablist", { name: "Capabilities" }).getByRole("tab", { name: "AI Solutions" }).click();
    await expect(page.getByRole("tabpanel", { name: "AI Solutions" })).toBeVisible();
  });

  test("contact form validates required fields", async ({ page }) => {
    await page.goto("/");
    const form = page.getByRole("form", { name: "Project enquiry" });
    await form.getByRole("button", { name: "Send my enquiry" }).click();
    const valid = await form.evaluate((f: HTMLFormElement) => f.checkValidity());
    expect(valid).toBe(false);
    await expect(form.getByRole("status")).toHaveText("");
  });
});

test.describe("Navigation", () => {
  test("mobile menu opens and closes", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open menu" });
    if (!(await toggle.isVisible())) test.skip(true, "hamburger hidden at this width");
    await toggle.click();
    const menu = page.getByRole("navigation", { name: "Mobile" });
    await expect(menu).toBeVisible();
    await expect(menu.getByRole("link", { name: "Contact Us" })).toBeVisible();
    await page.getByRole("button", { name: "Close menu" }).click();
    await expect(menu).toBeHidden();
  });

  test("desktop nav shows main links", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop only");
    const nav = page.getByRole("navigation", { name: "Main" });
    await page.goto("/");
    if (!(await nav.isVisible())) test.skip(true, "nav collapsed at this width");
    for (const label of ["About Us", "Services", "Industries", "Calculator", "Blogs", "Case Studies", "Contact Us"]) {
      await expect(nav.getByRole("link", { name: label, exact: true })).toBeVisible();
    }
  });
});

test.describe("Crawlability (SEO / GEO)", () => {
  test("robots.txt allows AI crawlers and links sitemap", async ({ request }) => {
    const body = await (await request.get("/robots.txt")).text();
    expect(body).toContain("Sitemap:");
    expect(body).toMatch(/GPTBot/);
    expect(body).not.toMatch(/Disallow: \/\s*$/m);
  });

  test("sitemap.xml, llms.txt, manifest and OG image respond", async ({ request }) => {
    for (const path of ["/sitemap.xml", "/llms.txt", "/manifest.webmanifest", "/opengraph-image", "/icon.svg"]) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
    }
  });
});

test("work section pins the giant word and lists every project", async ({ page }) => {
  await page.goto("/");
  const word = page.locator("#work-title");
  await expect(word).toHaveText("Work");
  const sticky = await word.evaluate((el) => getComputedStyle(el.parentElement!).position);
  expect(sticky).toBe("sticky");
  await expect(page.locator("#work article")).toHaveCount(10);
  await expect(page.locator("#work").getByRole("link", { name: /View all\s*projects/ })).toBeVisible();
});

test("hero shows the review platform badges", async ({ page }) => {
  await page.goto("/");
  const list = page.getByRole("list", { name: "Review platforms" });
  await expect(list.getByRole("listitem")).toHaveCount(5);
  for (const name of ["DesignRush", "Clutch", "Thumbtack", "Bark", "Trustpilot"]) {
    await expect(list.getByText(name, { exact: true })).toBeVisible();
  }
});

test("hero fits in one screen", async ({ page }) => {
  await page.goto("/");
  const vh = page.viewportSize()!.height;
  const box = await page.locator("#hero").boundingBox();
  expect(box!.height).toBeLessThanOrEqual(vh + 1);
  const badges = await page.getByRole("list", { name: "Review platforms" }).boundingBox();
  expect(badges!.y + badges!.height).toBeLessThanOrEqual(vh);
});

test("website calculator updates the estimate", async ({ page }) => {
  await page.goto("/");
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
  await page.goto("/");
  const box = await page.locator("#calculator").boundingBox();
  expect(box!.height).toBeLessThanOrEqual(vp.height + 1);
});

test("services marquee has working navigation dots", async ({ page }) => {
  await page.goto("/");
  const dots = page.getByRole("group", { name: "Choose a service" }).getByRole("button");
  await expect(dots).toHaveCount(6);
  await dots.nth(3).click();
  await expect(dots.nth(3)).toHaveAttribute("aria-current", "true");
  await expect(page.getByRole("button", { name: /Pause services slider|Play services slider/ })).toBeVisible();
});

test("values section lists four detailed values", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator("#values ul.grid > li");
  await expect(cards).toHaveCount(4);
  await expect(cards.first().locator("ul li")).toHaveCount(3);
});

test("section eyebrows are gone", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText(/^\/\/ /)).toHaveCount(0);
});
