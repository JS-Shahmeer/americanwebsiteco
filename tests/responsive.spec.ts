import { expect, test, type Page } from "@playwright/test";

const slugs = [
  "wix-website-design", "squarespace-website-design", "shopify-development", "wordpress-development",
  "woocommerce-development", "magento-development", "bigcommerce-development", "webflow-development", "odoo-website-development",
  "react-development", "nextjs-development", "vuejs-development", "nodejs-development", "laravel-development",
  "ai-chatbots", "ai-voice-assistants", "whatsapp-ai-agents", "ai-automation", "ai-integrations", "business-automation", "ai-agents",
  "odoo-erp-integration", "hubspot-integration", "zoho-crm-integration", "salesforce-integration",
  "seo", "social-media-marketing",
];
const pages = [
  "/",
  "/about",
  "/services",
  "/website-calculator",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/refund-policy",
  "/case-studies",
  "/case-studies/melt-burger-bar",
  "/blog",
  "/blog/what-are-seo-geo-and-aeo",
  "/blog/how-much-does-a-small-business-website-cost",
  "/reviews",
  ...slugs.map((s) => `/services/${s}`),
];

/** The mobile project is 412px wide; also check a small 360px phone. */
async function phoneWidth(page: Page) {
  if (page.viewportSize()!.width < 768) await page.setViewportSize({ width: 360, height: 800 });
}

// body uses overflow-x: clip, so scrollWidth can't catch content that is cut off.
// Instead look for in-flow elements that stick out of the screen (decorations, marquees
// and horizontal scrollers are allowed to).
for (const path of pages) {
  test(`nothing is cut off at the screen edge: ${path}`, async ({ page }) => {
    await phoneWidth(page);
    await page.goto(path);
    const offenders = await page.evaluate(() => {
      const w = window.innerWidth;
      const allowed = (el: Element) => {
        for (let a: Element | null = el; a && a !== document.body; a = a.parentElement) {
          const cs = getComputedStyle(a);
          if (cs.position === "absolute" || cs.position === "fixed" || /auto|scroll/.test(cs.overflowX)) return true;
          if (a.getAttribute("aria-hidden") === "true" || a.tagName === "DIALOG" || a.id === "mobile-menu") return true;
          if (String((a as HTMLElement).className).includes("w-max")) return true;
        }
        return false;
      };
      const out: string[] = [];
      for (const el of document.querySelectorAll("body *")) {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) continue;
        if ((r.right > w + 0.5 || r.left < -0.5) && !allowed(el)) out.push(`${el.tagName} "${(el.textContent ?? "").trim().slice(0, 40)}"`);
      }
      return out.slice(0, 5);
    });
    expect(offenders).toEqual([]);
  });
}

// A heading word that doesn't fit gets split across two lines ("WooCommerc / e"). Catch it.
for (const path of pages) {
  test(`no heading word is split across lines: ${path}`, async ({ page }) => {
    await phoneWidth(page);
    await page.goto(path);
    const split = await page.evaluate(() => {
      const out: string[] = [];
      for (const h of document.querySelectorAll("h1, h2, h3")) {
        if (!(h as HTMLElement).offsetParent) continue;
        const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          const text = n.textContent ?? "";
          for (const m of text.matchAll(/[^\s-]+/g)) {
            const r = document.createRange();
            r.setStart(n, m.index!);
            r.setEnd(n, m.index! + m[0].length);
            const tops = new Set([...r.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top)));
            if (tops.size > 1) out.push(m[0]);
          }
        }
      }
      return out;
    });
    expect(split).toEqual([]);
  });
}

test("Services menu stays open while the pointer moves down to a link", async ({ page }) => {
  test.skip(page.viewportSize()!.width < 1280, "desktop header only");
  await page.goto("/about");
  const nav = page.getByRole("navigation", { name: "Main" });
  const trigger = nav.getByRole("link", { name: "Services", exact: true });
  await trigger.hover();
  const target = nav.getByRole("link", { name: "WordPress", exact: true });
  await expect(target).toBeVisible();
  const from = (await trigger.boundingBox())!;
  const to = (await target.boundingBox())!;
  // Travel diagonally in small steps, like a real hand on a mouse.
  await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 25 });
  await expect(target).toBeVisible();
  await target.click();
  await expect(page).toHaveURL(/wordpress-development/);
  expect(from.y).toBeLessThan(to.y);
});
