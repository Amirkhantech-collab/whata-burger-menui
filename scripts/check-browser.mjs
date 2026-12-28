// Run against either next dev or the static preview. No personal profile or extensions.
import { chromium } from "playwright-core";
import { AxeBuilder } from "@axe-core/playwright";
import { mkdirSync } from "node:fs";
import assert from "node:assert/strict";

const base = process.argv[2] || "http://127.0.0.1:4173";
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || "chrome" });
const errors = new Set();
const route = url => new URL(url).pathname.replace(/\/$/, "") || "/";
mkdirSync(".test-build", { recursive: true });
try {
  const context = await browser.newContext({ locale: "tr-TR", timezoneId: "Asia/Karachi" });
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  page.on("pageerror", error => errors.add(error.message));
  page.on("console", msg => {
    if (["warning", "error"].includes(msg.type())) errors.add(msg.text().slice(0, 250));
  });
  page.on("response", response => {
    if (response.status() >= 400) errors.add(response.status() + " " + response.url());
  });
  await page.addInitScript(() => {
    window.cls = 0;
    new PerformanceObserver(list => {
      for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.cls += entry.value;
    }).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver(list => {
      window.lcp = list.getEntries().at(-1).startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
  });
  for (const width of [1440, 390, 768, 320]) {
    await page.setViewportSize({ width, height: width === 390 ? 940 : 990 });
    const paths = width === 1440 || width === 390 ? ["/", "/menu/", "/menu/burgers/",
      "/menu/burgers/whataburger-patty-melt/", "/menu-prices/", "/nutrition/", "/menu/drinks-shakes/", "/meal-calculator/", "/locations/", "/menu/kids/", "/menu/desserts/", "/deals/", "/first-order/", "/shakes-and-malts/"] : ["/"];
    for (const path of paths) {
      await page.goto(base + path, { timeout: 45000 });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(340);
      const stats = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth,
        broken: [...document.images].some(i => i.complete && !i.naturalWidth),
        injected: !!document.querySelector("[bis_skin_checked], [bis_register]"),
        cls: window.cls, lcp: window.lcp,
        bytes: [...performance.getEntriesByType("resource"), ...performance.getEntriesByType("navigation")]
          .reduce((n, entry) => n + entry.encodedBodySize, 0),
      }));
      if (stats.overflow || stats.broken || stats.injected) errors.add(`${path} ${width}px ${JSON.stringify(stats)}`);
      const photoHero = page.locator(".photo-hero");
      if (await photoHero.count()) {
        const fullScreen = await photoHero.evaluate(hero => {
          const { left, right, height } = hero.getBoundingClientRect();
          const headerHeight = document.querySelector(".site-header").getBoundingClientRect().height;
          return left <= 1 && right >= document.documentElement.clientWidth - 1 &&
            height >= innerHeight - headerHeight - 1;
        });
        assert.ok(fullScreen, `${path} photo banner should fill the available viewport at ${width}px`);
      }
      if (path === "/") console.log(width + "px home", stats);
      if (path === "/" || [1440,390].includes(width)) {
        const name = path === "/" ? "home" : path.split("/").filter(Boolean).at(-1);
        await page.screenshot({ path: `.test-build/${name}${width}.jpg`, quality: 88 });
      }
      if (width === 390) {
        const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();
        for (const v of violations) errors.add(`${path} ${v.id} ${v.nodes.length} ${v.nodes[0].target} ${v.nodes[0].failureSummary.slice(0,220)}`);
      }
    }
  }

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(base);
  const menuToggle = page.locator("#primary-nav summary");
  await menuToggle.hover();
  const shakeGuide = page.locator("#primary-nav").getByRole("link", { name: "Shakes & malts", exact: true });
  await shakeGuide.hover();
  assert.ok(await shakeGuide.isVisible());
  assert.ok(await page.locator(".menu-dropdown-content a").evaluateAll(links =>
    links.length === 16 && links.every(link => link.querySelector('svg[aria-hidden="true"]'))
  ));
  await page.screenshot({ path: ".test-build/desktop-menu-hover.jpg", quality: 88 });
  await page.keyboard.press("Escape");
  await shakeGuide.waitFor({ state: "hidden" });
  await menuToggle.focus();
  await page.keyboard.press("Enter");
  await shakeGuide.waitFor();
  await page.keyboard.press("Escape");
  await shakeGuide.waitFor({ state: "hidden" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base);
  await page.locator('button[aria-label="Search menu"]').click();
  await page.fill("#menu-search", "paty melt");
  await page.locator(".search-results a").first().waitFor();
  assert.match(await page.locator(".search-results a").first().innerText(), /Patty Melt/);
  await page.getByRole("button", { name: "Clear search" }).click();
  await page.fill("#menu-search", "small fries price");
  const smallFries = await page.locator(".search-results a").first().innerText();
  assert.ok(smallFries.includes("$2.99") && smallFries.includes("280 Cal"));
  await page.fill("#menu-search", "jalapeno");
  await page.locator(".search-results img").first().evaluate(img => img.decode());
  await page.screenshot({path: ".test-build/search.jpg"});
  await page.fill("#menu-search", "Patty Melt");
  await page.locator(".search-results a").first().waitFor();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await page.waitForURL(url => route(url).endsWith("/whataburger-patty-melt"));
  await page.getByText("Start a meal with this item").click();
  await page.waitForURL(url => route(url) === "/meal-calculator" && url.searchParams.has("item"));
  await page.locator(".meal-summary").getByText("Whataburger® Patty Melt").waitFor();
  assert.match(await page.locator(".meal-stats").innerText(), /8\.79/);
  await page.locator('button[aria-label="Navigation"]').click();
  await page.locator("#primary-nav summary").click();
  await page.locator('a[href*="/menu/burgers"]').first().click();
  await page.waitForURL(url => route(url) === "/menu/burgers");
  await page.fill("#filter", "patty melt");
  assert.equal(await page.locator(".menu-item").count(), 1);
  await page.locator('button[aria-label="Search menu"]').click();
  await page.fill("#menu-search", "sprite");
  await page.locator(".search-results a").first().click();
  await page.waitForURL(url => url.hash === "#soft-drink-sprite");
  await page.locator("#soft-drink-sprite .drink-size").first().waitFor();
  assert.equal(await page.locator("#soft-drink-sprite").evaluate(row => row.scrollWidth > row.clientWidth), false);
  await page.goto(base + "/menu-prices/");
  const prices = page.locator(".price-list tbody tr");
  assert.equal(await prices.count(), 128);
  await page.fill("#price-search", "Patty Melt");
  await page.waitForFunction(() => document.querySelectorAll(".price-list tbody tr").length === 1);
  await page.selectOption("#price-sort", "price-desc");
  await page.getByText("Reset filters").click();
  assert.equal(await prices.count(), 128);
  await page.getByText("$5 or less", {exact: true}).click();
  await page.getByText("500 Cal or less", {exact: true}).click();
  assert.ok(await prices.count() > 0 && await prices.count() < 128);
  assert.ok(await prices.evaluateAll(rows => rows.every(row =>
    parseFloat(row.cells[2].textContent.slice(1)) <= 5 && parseInt(row.cells[2].querySelector("span").textContent) <= 500)));
  await page.emulateMedia({ media: "print" });
  assert.equal(await page.locator(".price-controls").isVisible(), false);
  assert.ok(await page.locator(".price-list").first().isVisible());
  assert.equal(await page.locator(".photo-hero-media").isVisible(), false);
  assert.ok((await page.locator(".photo-hero").boundingBox()).height < 100);
  await page.emulateMedia({ media: "screen" });
  await page.goto(base + "/meal-calculator/");
  const summary = page.locator(".meal-stats");
  await page.locator(".meal-choice button").first().click();
  await page.locator(".stepper button").last().click();
  await page.getByLabel("Find an item or size").fill("medium fries");
  await page.locator(".meal-choice button").first().click();
  assert.match(await summary.innerText(), /14\.57/);
  assert.match(await summary.innerText(), /1600 Cal/);
  await page.locator(".meal-jump").click();
  await page.waitForTimeout(500);
  await page.screenshot({path: ".test-build/meal-filled.jpg"});
  await page.getByText("Clear meal").click();
  assert.match(await summary.innerText(), /0\.00/);
  await page.goto(base + "/locations/");
  await page.route("https://locations.whataburger.com/**", route => route.fulfill({ body: "Location test" }));
  await page.fill("#place", "Corpus Christi, TX");
  await page.getByRole("button", {name:"Find restaurants"}).click();
  await page.waitForURL("https://locations.whataburger.com/**");
  for (const key of ["q","qp"]) assert.equal(new URL(page.url()).searchParams.get(key), "Corpus Christi, TX");
  await page.goto(base + "/nutrition/");
  await page.getByRole("checkbox").first().check();
  await page.getByRole("checkbox").nth(1).check();
  await page.getByText("Clear comparison").click();
  await page.goto(base);
  await page.locator(".action-primary").click();
  await page.waitForURL(url => url.hash === "#categories");
  const jumps = page.locator("#categories a");
  assert.equal(await jumps.count(), 12);
  for (const link of await jumps.all()) assert.equal(await page.locator(await link.getAttribute("href")).count(), 1);
  await page.selectOption("#quick-meal-item", "whataburger:default");
  await page.getByRole("button", { name: "Add item", exact: true }).click();
  await page.selectOption("#quick-meal-item", "fries:medium");
  await page.getByRole("button", { name: "Add item", exact: true }).click();
  assert.match(await page.locator(".quick-meal-result").innerText(), /\$8\.98/);
  await page.getByRole("button", { name: "Clear items", exact: true }).click();
  assert.match(await page.locator(".quick-meal-result").innerText(), /\$0\.00/);
  await page.locator(".questions summary").first().click();
  assert.ok(await page.locator(".questions p").first().isVisible());
  console.log("PASS search, navigation, filtering, all 128 price rows, print, meal totals, locator, comparison and FAQ");
} finally {
  await browser.close();
  if (errors.size) {
    process.exitCode = 1;
    console.error([...errors].join("\n"));
  }
}
