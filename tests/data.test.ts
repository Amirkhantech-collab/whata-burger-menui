import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ACTIVE_PRODUCTS,
  ALL_PRODUCTS,
  HISTORICAL_PRODUCTS,
  allConfigurations,
  isNutritionPublishable,
  isPricePublishable,
} from "../lib/menu/index";
import { validateMenuData } from "../lib/menu/validate";
import { MENU_ITEMS } from "../lib/menu-data";
import { menuMatcher } from "../lib/menu/match";
import { mealTotals } from "../lib/menu/meal";
import { buildPriceRows } from "../lib/menu/price-table";
import { buildDrinksView } from "../lib/menu/drinks-view";
import { buildSearchIndex } from "../lib/menu/search-index";
import { ELIGIBLE_PRODUCTS, isEligibleForProductPage, productPagePath, displayPanel, eligibleProductBySlug } from "../lib/menu/product-pages";
import { categoryBySlug } from "../lib/site";
import { HERO_IMAGE, CATEGORY_IMAGES, PRODUCT_IMAGES, FAMILY_IMAGES } from "../lib/menu/images";
import { existsSync } from "node:fs";
import { join } from "node:path";

const byId = (id: string) => {
  const p = ALL_PRODUCTS.find((x) => x.id === id);
  assert.ok(p, `product ${id} exists`);
  return p;
};

test("dataset passes structural + evidence validation", () => {
  const issues = validateMenuData();
  assert.deepEqual(issues, [], JSON.stringify(issues, null, 2));
});

test("no duplicate active listings via aliases", () => {
  const slugs = ACTIVE_PRODUCTS.map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  // Retired standalone records resolve as aliases of the Shakes family, not as products.
  assert.equal(ALL_PRODUCTS.find((p) => p.id === "malt"), undefined);
  assert.equal(ALL_PRODUCTS.find((p) => p.id === "sweet-tea"), undefined);
  const shakes = byId("shakes");
  assert.ok((shakes.aliases ?? []).includes("Malt"));
});

test("historical-only products are retained but never listed", () => {
  for (const id of ["whatachickn", "buffalo-ranch-strip", "fajita-taco", "apple-slices", "bacon-blaze-jalapeno-double", "bacon-blaze-jalapeno-double-jr"]) {
    assert.ok(HISTORICAL_PRODUCTS.some((p) => p.id === id), `${id} retained as historical`);
    assert.ok(!MENU_ITEMS.some((i) => i.id === id), `${id} absent from active listings`);
  }
});

test("missing values stay null — never converted to zero", () => {
  const greenChile = byId("green-chile-double");
  const config = allConfigurations(greenChile)[0];
  assert.equal(config.priceUsd, null);
  assert.equal(config.nutrition, null);
  assert.equal(config.priceStatus, "unverified");
  // …while Water's displayed $0.00 is a real, verified zero, not a missing value.
  const softDrink = byId("soft-drink");
  const water = softDrink.variants!.find((v) => v.id === "water")!;
  const waterMedium = water.configurations.find((c) => c.id.includes("medium"))!;
  assert.equal(waterMedium.priceUsd, 0);
  assert.equal(waterMedium.priceStatus, "verified");
});

test("Water has no Large configuration (its size slider stops at Medium)", () => {
  const water = byId("soft-drink").variants!.find((v) => v.id === "water")!;
  assert.ok(!water.configurations.some((c) => c.label.toLowerCase().includes("large")));
});

test("family variant counts match the verified inventories", () => {
  assert.equal(byId("soft-drink").variants!.length, 16);
  assert.equal(byId("tea").variants!.length, 5);
  assert.equal(byId("shakes").variants!.length, 8);
});

test("cholesterol units are preserved as displayed, never converted", () => {
  for (const p of ALL_PRODUCTS) {
    for (const c of allConfigurations(p)) {
      if (c.nutrition?.cholesterolValue !== null && c.nutrition?.cholesterolValue !== undefined) {
        assert.equal(c.nutrition.cholesterolUnitAsDisplayed, "g", `${p.id}/${c.id}`);
      }
    }
  }
});

test("field-specific verification: one verified field never implies the others", () => {
  // Core shake variants: price verified at header level, nutrition NOT publishable.
  const shakes = byId("shakes");
  const vanilla = shakes.variants!.find((v) => v.id === "vanilla-shake")!;
  const medium = vanilla.configurations.find((c) => c.label.includes("Medium"))!;
  assert.equal(isPricePublishable(medium), true);
  assert.equal(isNutritionPublishable(medium), false);
  assert.equal(medium.allergensStatus, "unverified");
  // Honest Apple Juice: nutrition verified, but NO ingredient list exists at source.
  const honest = byId("honest-apple-juice");
  const hc = allConfigurations(honest)[0];
  assert.equal(isNutritionPublishable(hc), true);
  assert.equal(hc.ingredientsStatus, "none-at-source");
  assert.equal(hc.ingredients, null);
});

test("an empty allergen list is recorded as empty — not as allergen-free proof", () => {
  const applesauce = byId("applesauce");
  const config = allConfigurations(applesauce)[0];
  assert.deepEqual(config.allergensListed, []);
  assert.match(config.allergensNote ?? "", /not proof/i);
});

test("Family Fry Box publishes a total, never a derived per-serving panel", () => {
  const box = byId("family-fry-box");
  const config = allConfigurations(box)[0];
  assert.equal(config.nutrition?.calories, 1500);
  assert.ok((config.flags ?? []).some((f) => /serving/i.test(f)));
});

test("price table: only verified current prices, correctly mapped, with store + date", () => {
  const rows = buildPriceRows();
  assert.ok(rows.length > 100, `expected a substantial table, got ${rows.length} rows`);
  const byKey = new Map(rows.map((r) => [r.key, r]));
  assert.equal(byKey.size, rows.length, "row keys must be unique");

  // Verified inclusion + correct variant/size mapping.
  assert.equal(rows.find((r) => r.productId === "double-meat")?.priceUsd, 7.19);
  const cokeMedium = rows.find((r) => r.productId === "soft-drink" && r.variantName?.includes("Coca-Cola") && r.configurationLabel.includes("Medium"));
  assert.equal(cokeMedium?.priceUsd, 2.69);
  const maltLarge = rows.find((r) => r.productId === "shakes" && r.variantName?.includes("Malt") && r.configurationLabel.includes("Large"));
  assert.equal(maltLarge?.priceUsd, 5.49);

  // Genuine $0.00 is preserved (Water, Medium).
  const water = rows.filter((r) => r.productId === "soft-drink" && r.variantName === "Water");
  assert.ok(water.length >= 1 && water.every((r) => r.priceUsd === 0));

  // Missing prices are excluded, never zero-filled: Green Chile Double has no
  // verified price; core shake flavours have no verified Medium/Large prices.
  assert.ok(!rows.some((r) => r.productId === "green-chile-double"));
  assert.ok(!rows.some((r) => r.productId === "shakes" && r.variantName === "Chocolate Shake" && !r.configurationLabel.includes("Small")));

  // Historical records never appear as current prices.
  for (const id of ["bacon-blaze-jalapeno-double", "bacon-blaze-jalapeno-double-jr", "whatachickn", "buffalo-ranch-strip", "fajita-taco", "apple-slices"]) {
    assert.ok(!rows.some((r) => r.productId === id), `${id} must not appear in the price table`);
  }

  // Every row carries its evidence context.
  for (const r of rows) {
    assert.ok(r.store.includes("#111"), `${r.key}: store context missing`);
    assert.ok(r.verifiedOn, `${r.key}: verification date missing`);
    assert.ok(typeof r.priceUsd === "number" && r.priceUsd >= 0, `${r.key}: price must be a real number`);
  }
});

test("drinks view: families complete, field gates enforced, no invented sizes", () => {
  const view = buildDrinksView();
  assert.deepEqual(view.families.map((f) => f.variants.length), [16, 5, 8]);
  assert.equal(view.standalones.length, 9);

  const softDrink = view.families[0];
  const water = softDrink.variants.find((v) => v.name === "Water")!;
  // Water: genuine $0.00 preserved; NO Large configuration exists.
  assert.ok(water.configs.every((c) => !c.label.startsWith("Large")));
  assert.ok(water.configs.some((c) => c.priceUsd === 0 && c.panel && c.panel.calories === 0));
  // Family serving weights are withheld from the view (Phase 4I policy).
  for (const f of [view.families[0], view.families[1]]) {
    for (const v of f.variants) {
      for (const c of v.configs) {
        if (c.panel) assert.equal(c.panel.servingWeightGrams, null, `${f.id}/${v.name}: weight must be withheld`);
      }
    }
  }
  // Soft Drink exposes no ingredients (none exist at source).
  const coke = softDrink.variants[0];
  assert.ok(coke.configs.every((c) => c.ingredients === null && c.ingredientsStatus === "none-at-source"));
  // Tea DOES expose its ingredient entry — the families stay distinct.
  const tea = view.families[1];
  assert.ok(tea.variants[0].configs.some((c) => c.ingredients && c.ingredients.some((i) => i.includes("Iced Tea"))));

  // Shakes: WCR Shake and WCR Malt are distinct variants with verified panels;
  // a core flavour exposes exactly one priced configuration (its Small).
  const shakes = view.families[2];
  const names = shakes.variants.map((v) => v.name);
  assert.ok(names.some((n) => n.includes("White Chocolate Raspberry Shake")));
  assert.ok(names.some((n) => n.includes("White Chocolate Raspberry Malt")));
  const choc = shakes.variants.find((v) => v.name === "Chocolate Shake")!;
  const priced = choc.configs.filter((c) => c.priceUsd !== null);
  assert.equal(priced.length, 1);
  assert.ok(priced[0].label.startsWith("Small"));
  assert.ok(choc.configs.every((c) => c.panel === null), "core shake panels must not be exposed");

  // Global gates: every exposed panel belongs to a verified configuration and
  // every exposed price is a real number (never a zero-filled missing value is
  // indistinguishable — so instead: no config exposes a panel with null calories).
  for (const p of [...view.families, ...view.standalones]) {
    const all = [...p.configs, ...p.variants.flatMap((v) => v.configs)];
    for (const c of all) {
      if (c.panel) assert.ok(c.panel.calories !== null, `${p.id}/${c.id}: exposed panel must be complete`);
    }
  }
});

test("drinks review corrections: deferred + duplicate records stay out of the public experience", () => {
  const view = buildDrinksView();
  const standaloneIds = view.standalones.map((p) => p.id);
  // Family-Size Drink (deferred) and the standalone WCR Shake record
  // (duplicated by its family variant) have no public Drinks section.
  assert.ok(!standaloneIds.includes("family-size-drink"));
  assert.ok(!standaloneIds.includes("white-chocolate-raspberry-shake"));
  // …but both records remain intact in the canonical data.
  assert.ok(ALL_PRODUCTS.some((p) => p.id === "family-size-drink"));
  assert.ok(ALL_PRODUCTS.some((p) => p.id === "white-chocolate-raspberry-shake"));

  // The family WCR Shake variant carries the standalone record's
  // product-specific ingredients (incl. the raspberry entry), so the
  // single public representation loses no evidence.
  const shakes = view.families.find((f) => f.id === "shakes")!;
  const wcrVariant = shakes.variants.find((v) => v.name === "White Chocolate Raspberry Shake")!;
  assert.ok(
    wcrVariant.configs.every(
      (c) => c.ingredientsStatus === "verified" && c.ingredients?.some((i) => i.includes("Seedless Raspberry Puree"))
    )
  );

  // Search: no product entries for either excluded record; the WCR Shake
  // is findable exactly once, as a Shakes-family variant.
  const index = buildSearchIndex();
  assert.ok(!index.some((e) => e.key === "family-size-drink"));
  assert.ok(!index.some((e) => e.key === "white-chocolate-raspberry-shake"));
  const wcrHits = index.filter((e) => e.label === "White Chocolate Raspberry Shake");
  assert.equal(wcrHits.length, 1);
  assert.equal(wcrHits[0].key, "shakes:white-chocolate-raspberry-shake");
});

test("product pages: eligibility, unique routes, exclusions, and link resolution (6B-2C)", () => {
  // Exactly the evidence-qualified set earns pages.
  assert.equal(ELIGIBLE_PRODUCTS.length, 48);
  const paths = ELIGIBLE_PRODUCTS.map(productPagePath);
  assert.equal(new Set(paths).size, paths.length, "product page URLs must be unique");
  for (const p of ELIGIBLE_PRODUCTS) {
    assert.equal(p.kind, "standalone");
    assert.equal(p.listingStatus, "current");
    assert.ok(productPagePath(p).startsWith(`/menu/${p.category}/`), `${p.id}: path must sit under its category`);
  }
  // Excluded: unverified, deferred, duplicate-representation, families, historical.
  const byId = (id: string) => ALL_PRODUCTS.find((p) => p.id === id)!;
  for (const id of ["green-chile-double", "family-size-drink", "white-chocolate-raspberry-shake", "soft-drink", "tea", "shakes",
    "whatachickn", "buffalo-ranch-strip", "fajita-taco", "apple-slices", "bacon-blaze-jalapeno-double", "bacon-blaze-jalapeno-double-jr"]) {
    assert.ok(!isEligibleForProductPage(byId(id)), `${id} must not have a product page`);
  }
  // No flavour or size ever earns a page: families are ineligible as a class,
  // and every eligible product is a standalone record (asserted above).

  // Search resolves eligible products to their product pages, aliases
  // included; family variants still resolve to the category experience.
  const index = buildSearchIndex();
  const patty = index.find((e) => e.key === "patty-melt")!;
  assert.equal(patty.href, "/menu/burgers/whataburger-patty-melt");
  const coffeeHit = index.find((e) => e.key === "coffee")!;
  assert.equal(coffeeHit.href, "/menu/drinks-shakes/coffee");
  const sprite = index.find((e) => e.key === "soft-drink:sprite")!;
  assert.equal(sprite.href, "/menu/drinks-shakes#soft-drink-sprite");
  assert.ok(!index.some(e => e.key === "green-chile-double"), "search skips unverified listings");
  // Historical products never appear in search at all.
  assert.ok(!index.some((e) => e.key === "whatachickn" || e.key === "apple-slices"));

  // Price rows link eligible standalones to their pages; family rows keep
  // the category destination.
  const rows = buildPriceRows();
  assert.equal(rows.find((r) => r.productId === "double-meat")?.href, "/menu/burgers/double-meat-whataburger");
  assert.equal(rows.find((r) => r.key === "soft-drink:sprite:sprite-medium")?.href, "/menu/drinks-shakes#soft-drink-sprite");

  // Withheld serving weights never reach a page: Spicy Chicken's flagged
  // 143 g is stripped for display but preserved in the canonical data.
  const spicy = byId("spicy-chicken");
  const spicyConfig = allConfigurations(spicy)[0];
  assert.equal(spicyConfig.nutrition?.servingWeightGrams, 143, "canonical value must be preserved");
  assert.equal(displayPanel(spicyConfig)?.servingWeightGrams, null, "flagged weight must be withheld from display");
  const doubleMeat = byId("double-meat");
  assert.equal(displayPanel(allConfigurations(doubleMeat)[0])?.servingWeightGrams, 400, "unflagged weights display normally");
});

test("only eligible menu routes are generated", () => {
  const validItem = (c: string, i: string) =>
    categoryBySlug(c) !== undefined && eligibleProductBySlug(c, i) !== null;
  assert.equal(validItem("burgers", "whataburger-patty-melt"), true);
  assert.equal(validItem("drinks-shakes", "coffee"), true);
  assert.equal(validItem("burgers", "green-chile-double"), false, "excluded product must 404");
  assert.equal(validItem("drinks-shakes", "family-size-drink"), false, "deferred product must 404");
  assert.equal(validItem("drinks-shakes", "white-chocolate-raspberry-shake"), false, "duplicate record must 404");
  assert.equal(validItem("chicken", "whatachickn-sandwich"), false, "historical product must 404");
  assert.equal(validItem("burgers", "no-such-product"), false, "nonexistent slug must 404");
  assert.equal(categoryBySlug("nonsense"), undefined, "nonexistent category must 404");
  assert.notEqual(categoryBySlug("drinks-shakes"), undefined);
});

test("SEO foundation: sitemap, robots, and canonicals (6B-3)", async () => {
  const { default: sitemap } = await import("../app/sitemap");
  const { default: robots } = await import("../app/robots");
  const { pageMetadata } = await import("../lib/seo");
  const { SITE_URL } = await import("../lib/site");

  const entries = sitemap();
  const urls = entries.map((e) => e.url);
  // Exactly the canonical public set: 25 static + 7 categories + 48 products.
  assert.equal(urls.length, 80);
  assert.equal(new Set(urls).size, urls.length, "sitemap URLs must be unique");
  for (const u of urls) assert.ok(u.startsWith(SITE_URL), `sitemap URL must use the configured site URL: ${u}`);
  for (const p of ELIGIBLE_PRODUCTS) {
    assert.ok(urls.includes(`${SITE_URL}${productPagePath(p)}`), `sitemap missing product page ${p.id}`);
  }
  // Excluded and historical products are absent (matched as exact path
  // segments — substrings would false-positive on Whatachick'n products).
  const segments = new Set(urls.flatMap((u) => u.replace(SITE_URL, "").split("/")).filter(Boolean));
  for (const bad of ["green-chile-double", "family-size-drink", "white-chocolate-raspberry-shake", "whatachickn-sandwich", "apple-slices", "chicken-fajita-taco", "buffalo-ranch-chicken-strip-sandwich"]) {
    assert.ok(!segments.has(bad), `sitemap must not list ${bad}`);
  }
  // Key surfaces present.
  for (const path of ["/menu", "/locations", "/menu-prices", "/meal-calculator", "/deals", "/nutrition", "/allergens", "/sources-and-methodology", "/group-ordering", "/sauces", "/whatameals", "/lunch-dinner", "/gift-cards", "/lighter-options"]) {
    assert.ok(urls.includes(`${SITE_URL}${path}`), `sitemap missing ${path}`);
  }
  for (const path of ["/secret-menu", "/happy-hour", "/kids-whatameal-2026", "/bacon-wrangler", "/first-order", "/shakes-and-malts"]) {
    assert.ok(urls.includes(`${SITE_URL}${path}`), `sitemap missing ${path}`);
  }

  const r = robots();
  const rules = Array.isArray(r.rules) ? r.rules[0] : r.rules;
  assert.equal(rules?.allow, "/", "robots must allow crawling of the public site");
  assert.equal(r.sitemap, `${SITE_URL}/sitemap.xml`, "robots must reference the sitemap on the configured domain");

  // Canonical helper behaviour through pageMetadata: self-referencing,
  // absolute, no trailing-slash duplication.
  const meta = pageMetadata({ path: "/menu/burgers", title: "t", description: "d" });
  assert.equal(meta.alternates?.canonical, `${SITE_URL}/menu/burgers`);
  assert.equal((meta.robots as { index?: boolean } | undefined)?.index, true);
});

test("social metadata uses local images and a single page title", async () => {
  const { pageMetadata } = await import("../lib/seo");
  const { SITE_URL } = await import("../lib/site");
  const image = PRODUCT_IMAGES["patty-melt"];
  const meta = pageMetadata({ path: "/menu/burgers/whataburger-patty-melt", title: "Patty Melt", description: "Description", image });
  assert.equal(meta.title, "Patty Melt");
  assert.deepEqual(meta.openGraph?.images, [{ url: SITE_URL + image.src, alt: image.alt }]);
  assert.deepEqual(meta.twitter?.images, meta.openGraph?.images);
});

test("security headers configuration (6B-5)", async () => {
  const { default: config } = await import("../next.config");
  assert.equal(config.poweredByHeader, false, "X-Powered-By must stay disabled");
  assert.ok(config.headers, "headers() must be configured");
  const rules = await config.headers!();
  assert.equal(rules.length, 1);
  assert.equal(rules[0].source, "/:path*");
  const h = new Map(rules[0].headers.map((x) => [x.key.toLowerCase(), x.value]));
  const csp = h.get("content-security-policy") ?? "";
  for (const directive of ["default-src 'self'", "object-src 'none'", "base-uri 'self'", "frame-ancestors 'none'", "form-action 'self'"]) {
    assert.ok(csp.includes(directive), `CSP must include ${directive}`);
  }
  assert.ok(!csp.includes("http:"), "CSP must not whitelist plain-http sources");
  // Phase 7 (Issue A): 'unsafe-eval' is permitted ONLY in the development
  // policy (React dev tooling). The test suite never runs under
  // NODE_ENV=development, so the config inspected here is the production
  // policy and it must stay eval-free.
  assert.ok(!csp.includes("unsafe-eval"), "production CSP must not contain 'unsafe-eval'");
  assert.equal(h.get("x-content-type-options"), "nosniff");
  assert.equal(h.get("x-frame-options"), "DENY");
  assert.equal(h.get("referrer-policy"), "strict-origin-when-cross-origin");
  assert.ok((h.get("permissions-policy") ?? "").includes("camera=()"));
  // Deliberate: HSTS is a deployment-day step for the confirmed HTTPS
  // domain (docs/security/security-headers.md) and must NOT be set yet.
  assert.ok(!h.has("strict-transport-security"), "HSTS must not be enabled before deployment");
});

test("site imagery integrity (Phase 7)", () => {
  const all = [
    HERO_IMAGE,
    ...Object.values(CATEGORY_IMAGES),
    ...Object.values(PRODUCT_IMAGES),
    ...Object.values(FAMILY_IMAGES),
  ];
  for (const image of all) {
    assert.ok(image.alt.trim().length > 0, `${image.src} must carry meaningful alt text`);
    assert.ok(image.alt.toLowerCase().includes("illustrative"), `${image.src} alt text must disclose that the image is illustrative`);
    assert.ok(image.src.startsWith("/images/"), `${image.src} must be a self-hosted public image`);
    assert.ok(existsSync(join(process.cwd(), "public", image.src)), `${image.src} must exist in public/`);
    assert.ok(image.width > 0 && image.height > 0, `${image.src} must declare dimensions (no layout shift)`);
  }
  // Every mapped product/category key must be real, so a typo can never
  // silently orphan an image or attach it to the wrong product.
  for (const id of Object.keys(PRODUCT_IMAGES)) {
    assert.ok(ALL_PRODUCTS.some((p) => p.id === id), `PRODUCT_IMAGES key ${id} is not a real product id`);
  }
  for (const slug of Object.keys(CATEGORY_IMAGES)) {
    assert.ok(categoryBySlug(slug), `CATEGORY_IMAGES key ${slug} is not a real category`);
  }
  for (const slug of ["desserts", "kids"]) {
    assert.ok(CATEGORY_IMAGES[slug], `${slug} category must have illustrative artwork`);
  }
  for (const id of Object.keys(FAMILY_IMAGES)) {
    const p = ALL_PRODUCTS.find((x) => x.id === id);
    assert.ok(p && p.kind === "family", `FAMILY_IMAGES key ${id} is not a real family product`);
  }
  // Phase 8 coverage rule: every product with a public product page must
  // have an image, and so must every family shown in the Drinks
  // experience. (The Drinks standalones without pages are covered too —
  // they are exactly the eligible drinks products.)
  for (const p of ELIGIBLE_PRODUCTS) {
    assert.ok(PRODUCT_IMAGES[p.id], `eligible product ${p.id} must have an image (Phase 8 coverage)`);
  }
  for (const p of ALL_PRODUCTS.filter((x) => x.kind === "family" && x.listingStatus === "current")) {
    assert.ok(FAMILY_IMAGES[p.id], `family ${p.id} must have an image (Phase 8 coverage)`);
  }
});

test("compatibility projection only publishes field-verified values", () => {
  // Each projected numeric must be backed by its OWN field-level verification
  // on the product's default configuration (a verified price may legitimately
  // appear beside unverified nutrition — that is the point of field-specific status).
  for (const item of MENU_ITEMS) {
    const product = ALL_PRODUCTS.find((p) => p.id === item.id)!;
    const config = product.kind === "standalone" ? allConfigurations(product)[0] : null;
    if (item.priceUsd !== null) {
      assert.ok(config && isPricePublishable(config), `${item.id}: projected price is not field-verified`);
    }
    if (item.calories !== null) {
      assert.ok(config && isNutritionPublishable(config), `${item.id}: projected calories are not dialog-verified`);
    }
    assert.ok(!item.sourceUrl.includes("uswhataburgermenu.com"), `${item.id} must not cite the competitor as a source`);
  }
  // The old competitor fallback URL survives nowhere in the canonical data.
  for (const p of ALL_PRODUCTS) {
    assert.ok(!(p.evidence.sourceUrl ?? "").includes("uswhataburgermenu.com"), p.id);
  }
});

test("ranked menu search handles spelling, accents, short names, and multiple words", () => {
  const index = buildSearchIndex();
  assert.equal(new Set(index.map(hit => hit.key)).size, index.length);
  for (const [query, expected] of [
    ["#1", "whataburger"], ["jalapeno", "jalapeno-cheese"], ["paty melt", "patty-melt"],
    ["frise", "fries"], ["BOB", "breakfast-on-a-bun"], ["hbcb", "honey-butter"],
    ["small fries", "fries"], ["melt patty", "patty-melt"], ["chicken tenders", "strips-3"],
    ["whataburger near me", "/locations"], ["calories in a patty melt", "patty-melt"],
    ["whataburger breakfast hours", "category-breakfast"], ["small fries price", "fries"],
    ["near me", "/locations"], ["calculator", "/meal-calculator"], ["apple pie", "category-desserts"],
    ["whataburger lunch menu", "/lunch-dinner"], ["10 whataburger box", "/group-ordering"],
    ["whataburger sauces", "/sauces"], ["whataburger whatameal", "/whatameals"],
    ["whataburger gift card balance", "/gift-cards"], ["lower calorie options", "/lighter-options"],
    ["whataburger bacon wrangler", "/bacon-wrangler"], ["whataburger happy hour", "/happy-hour"],
    ["whataburger secret menu", "/secret-menu"], ["whataburger kids meal stickers", "/kids-whatameal-2026"],
    ["what to order at whataburger", "/first-order"], ["shake vs malt", "/shakes-and-malts"],
  ]) {
    const score = menuMatcher(query);
    const hits = index.map(item => ({ key: item.key, rank: score(item.terms, item.label) }))
      .filter(hit => hit.rank > 0).sort((a, b) => b.rank - a.rank);
    assert.equal(hits[0]?.key, expected, query);
  }
  assert.equal(index.find(hit => hit.key === "soft-drink:water")?.price, "$0.00");
  assert.equal(index.find(hit => hit.key === "fries")?.price, "$2.99–$3.79");
  assert.deepEqual(index.find(hit => hit.key === "fries")?.sizes?.small, { price: "$2.99", calories: "280 Cal" });
  assert.equal(index.find(hit => hit.key === "shakes:chocolate-shake")?.sizes?.large, undefined);
  assert.equal(index.filter(hit => hit.label === "Sweet Tea").length, 1);
  assert.ok(!index.some(item => menuMatcher("zzzzz")(item.terms, item.label)));
});

test("calculator preserves cents and zeroes, withholding missing nutrition from totals", () => {
  const rows = buildPriceRows();
  assert.equal(rows.length, 128);
  assert.ok(!rows.some(row => ["family-size-drink", "white-chocolate-raspberry-shake"].includes(row.productId)));
  assert.equal(rows.filter(row => row.variantName === "Sweet Tea" && row.configurationLabel.startsWith("Medium")).length, 1);
  const item = (key: string, quantity = 1) => {
    const row = rows.find(r => r.key === key)!;
    return { option: { ...row, image: "", name: row.productName, size: row.configurationLabel }, quantity };
  };
  const meal = [item("whataburger:default", 2), item("fries:medium"), item("soft-drink:water:water-medium")];
  const totals = mealTotals(meal);
  assert.equal(totals.count, 4);
  assert.equal(totals.cents, 1457);
  assert.equal(totals.values[0].value, 1600);
  const withShake = mealTotals([...meal, item("shakes:chocolate-shake:chocolate-shake-small")]);
  assert.equal(withShake.cents, 1856);
  assert.ok(withShake.values.every(n => n.value === null));
});
