# Keyword Map — one primary intent per indexable URL

Last updated: 2026-11-22 (Phase 2C — aligned with the Phase 2A audit and Phase 2B approved decisions).

## Keyword source and its limits

- Source workbook: `Whataburger-Menu-Deep-Keyword-Grouping.xlsx` (copies in `~/workspace/your_files/` and `~/workspace/whataburger-keyword-research/`).
- Harvest date: **November 19, 2026**. Method: 20 site seeds × (base + A–Z + 1–9) across Google Autosuggest, YouTube Autosuggest and DuckDuckGo Autosuggest — 10,990 raw suggestions, deduplicated to **2,030 unique keywords in 21 autosuggest clusters**.
- **The workbook contains autosuggest-derived keyword discovery only. It contains NO search-volume, keyword-difficulty, CPC, traffic or ranking metrics, and none are claimed anywhere in this project.** Autosuggest cluster size shows that a suggestion engine offers a phrase; it is **not** search volume or measured demand and must never be quoted as such.
- The workbook's original "Target Page" column was written against a different (v2) architecture. The map below is the authoritative re-targeting to v1, approved in Phase 2A/2B.

## Map — existing pages

| URL | Primary intent | Supporting queries (consolidated here, no separate URLs) | Purpose in one sentence |
|---|---|---|---|
| `/` | Browse the full Whataburger menu | whataburger menu; whataburger full menu; whataburger menu 2026; what is on the whataburger menu | Guide + search + category entry points; supports, but does not compete for, the prices intent. |
| `/menu/burgers/` | Browse Whataburger burgers | whataburger burgers; whataburger burger menu; best whataburger burger | Burger category: items, how builds differ, ordering tips. |
| `/menu/breakfast/` | Browse Whataburger breakfast + hours window | whataburger breakfast menu; whataburger breakfast hours; whataburger breakfast items | Breakfast category + reported 11 PM–11 AM window (verify locally). Also carries breakfast-hours intent (see combine decisions). |
| `/menu/chicken/` | Browse Whataburger chicken | whataburger chicken menu; whatachick'n; whataburger chicken sandwich; whataburger strips / wings | Chicken category: sandwiches, strips, bites, wings, tacos. |
| `/menu/sides/` | Browse Whataburger sides | whataburger sides; whataburger fries; whataburger onion rings; whataburger salads (folded in — see decisions) | Sides category: fries, rings, lighter sides, and salads content. |
| `/menu/drinks-shakes/` | Browse Whataburger drinks & shakes | whataburger drinks; whataburger shakes; whataburger malts; whataburger drink menu | Drinks & shakes category. |
| `/menu/desserts/` | Browse Whataburger desserts | whataburger desserts; whataburger dessert menu | Desserts category. **Currently an honest empty state** — items are listed only after verification from an official source (Phase 2B). |
| `/menu/kids/` | Browse Whataburger kids / Jr. meals | whataburger kids menu; whataburger kids meal; whataburger kids meal prices | Kids category. **Currently an honest empty state** — same verification rule as Desserts. |
| `/menu-prices/` | Understand and check Whataburger pricing | whataburger menu prices; whataburger menu with prices; whataburger prices; how much is a whataburger; whataburger meal price; menu numbers / Whatameal queries (folded in — see decisions) | How pricing works, Whatameal/numbered-meal explainer, why prices vary by location, and — after re-verification — dated, location-specific price tables for the reference store (Store #111). Price information must always be location-specific, dated and sourced. It is never a list of exact nationwide prices. |
| `/deals/` | Find legitimate Whataburger deals and offers | whataburger deals; whataburger coupons; whataburger happy hour; Whataburger app offers; value menu | Guidance-only offer discovery with official sources, dates, locations, and redemption caveats; no unverified codes, fixed Happy Hour schedule, or claim that an old offer is current. |
| `/nutrition/` | Compare Whataburger nutrition | whataburger nutrition; whataburger calories; whataburger nutrition facts; lowest calorie whataburger; per-item calorie queries until an item page passes the gate | How to compare nutrition, compare tool, how to verify via official sources. Values are published only per the per-field verification model (see `data-sources.md`). |
| `/allergens/` | Check Whataburger allergens | whataburger allergens; whataburger gluten free; whataburger allergen menu; dietary (vegan/vegetarian) queries | How to check allergens via the official tool + in-store verification; allergen/dietary explanation. No invented matrix. |
| `/about/` | Learn what this site is | about this whataburger menu guide; is this site official | Purpose + editorial approach + independence. |
| `/sources-and-methodology/` | Verify sources & method | whataburger menu sources; how is this menu checked | Where data comes from, check dates, conflict handling. **Note (Phase 2B finding): the page's on-site copy stating that all values are awaiting verification is outdated since 2026-10-21 and is queued for correction in a future code phase — it was not changed in this documentation phase.** |
| `/contact/` | Contact the site | contact whataburger menu guide | Working mailto-based contact method + setup note. |
| `/privacy/` | Read privacy policy | privacy policy whataburger menu guide | Privacy policy matching actual functionality (no tracking beyond host defaults). |
| `/disclaimer/` | Read disclaimer | disclaimer; is this official whataburger | Independence + accuracy disclaimer. |

## Map — approved proposed pages (NOT yet built; labelled proposed everywhere)

| Proposed URL | Primary intent | Supporting queries | Purpose and policy |
|---|---|---|---|
| `/locations/` (PROPOSED) | Local / near-me menu information | whataburger menu near me; city and state menu queries | **One single locations information page** explaining location-specific pricing, per-location and per-service hours, and routing readers to the official locator. **No city/state programmatic SEO pages will be created (approved decision).** |
| `/deals/` | Find legitimate Whataburger deals/offers | whataburger deals; whataburger specials; whataburger coupons; whataburger happy hour; whataburger value menu | **Guidance-only**: check official offers, app/Rewards and announcement terms; no unverified codes, fixed Happy Hour schedule, or claim that a dated offer is still active. |
| `/printable-menu/` (PROPOSED) | Print / save the menu | whataburger menu pdf; whataburger menu printable; whataburger menu pictures/photos | This site's own printable menu summary. It must never be presented as an official Whataburger PDF. |
| `/menu/<category>/<item>/` (PROPOSED, GATED) | One menu item in full | per-item price, calorie, nutrition and allergen queries for that item | **Gated publishing**: an item page may be created only when ALL gate fields are verified (existence at the reference store, price, calories, nutrition dialog read including protein/sodium, allergens read, availability/LTO status, original description). See the gate in `seo-strategy.md`. Until an item passes, its queries stay consolidated on the category and nutrition pages. |

## Combine / don't-create decisions (approved, Phase 2A/2B)

- **City/state variants** (e.g. "whataburger menu Dallas") → **no separate URLs.** Served by `/locations/` (PROPOSED) + the official location lookup.
- **Salads / healthy / light queries** → folded into `/menu/sides/` and `/nutrition/`. No separate salads page (small autosuggest cluster; intent overlaps both pages).
- **Menu numbers / combos / Whatameal queries** → a section inside `/menu-prices/`. No separate URL.
- **Hours / delivery / order-online queries** → sections on `/menu/breakfast/` (breakfast hours) and `/locations/` (PROPOSED; hours by location and service). No separate hours page.
- **Secret menu queries** → **no page will be created (approved decision).** Secret-menu items cannot be verified from official sources.
- **Spanish / "precios" queries** → no pages (3 autosuggest phrases only).
- **New / limited-time queries** → a dated section on the homepage + limited-time labels on items, governed by the freshness policy in `data-sources.md`. No separate URL.
- **Misspellings / word-order variants** → no separate URLs.
- **Singular/plural and "menu" vs "prices" overlap** → resolved by page purpose: `/` = browse; `/menu-prices/` = pricing. The homepage does not pretend to be the price guide.
- Search/filter query strings (`?q=…`) are not indexable URLs; they are excluded from the sitemap and carry no separate canonical.

## Non-indexable / excluded

- `/?q=…`, `/menu/<category>/?q=…` — utility variations, not in sitemap.
- 404 page — not in sitemap.

---

## Phase 6B-3 addendum — final keyword-to-page map (November 23, 2026)

Status updates to the tables above: `/locations/` is **built** (Phase 6B-1). Individual item pages are **built** (Phase 6B-2C) under a computed eligibility rule that supersedes the manual gate described above: a product earns `/menu/<category>/<item>/` only when it is standalone, current, and **every** configuration carries a verified price and a dialog-verified nutrition panel — 48 products qualify (see `docs/verification/phase-6b-2c-individual-product-pages.md` for the full audit). `/deals/` is now built as a guidance-only page based on the 2026-12-18 competitor audit; `/printable-menu/` remains not built.

**Evidence limit (unchanged):** the keyword workbook contains autosuggest discoveries only — no search volume, difficulty, CPC, or traffic metrics exist, and none are claimed anywhere in this map. Every assignment below is an intent hypothesis based on query wording, not measured demand.

| Page | Primary search intent (hypothesis) | Supporting query patterns | Cannibalization guard |
|---|---|---|---|
| `/` | Broad brand/menu-guide intent ("whataburger menu") | menu overview, full menu | Links down to hub/categories; does not target prices or single items |
| `/menu` | Menu navigation intent | menu categories, full menu list | Pure hub; no product-level detail duplicated |
| `/menu/<category>` (×7) | Category-level menu intent | "whataburger burgers", "whataburger breakfast menu", "whataburger chicken menu" | Category intent stays here; item intent flows to product pages via card links |
| `/menu/drinks-shakes` | Drinks/shakes intent, incl. flavour & size queries | "whataburger shakes", "whataburger sweet tea", soft drink flavours/sizes | **All** flavour/size intent consolidates here by design — no flavour or size URLs exist |
| `/menu/<category>/<item>` (×48) | Product-specific intent | "<item> price", "<item> calories", "<item> nutrition", "<item> ingredients" | One canonical page per product; aliases resolve to it; no duplicate records (WCR Shake lives only in the Shakes family) |
| `/menu-prices` | Price intent | "whataburger menu prices", "whataburger prices", combo/Whatameal price queries | The only page targeting prices sitewide; product pages show their own prices but target product intent |
| `/nutrition` | Nutrition comparison intent | "whataburger nutrition", calories/protein comparison queries | Comparison tool; per-item nutrition intent belongs to product pages |
| `/allergens` | Allergen guidance intent | "whataburger allergens", allergen-checking queries | Guidance only; per-item allergen lists live on product pages |
| `/locations` | Location/near-me information intent | "whataburger near me", city/state menu queries | Single page by approved decision — no city/state URLs |
| `/deals` | Deal discovery and offer-verification intent | "whataburger deals", coupons, app offers, Happy Hour | Guidance and official-source links only; no unverified offers/codes |
| `/sources-and-methodology` | Trust/verification intent | "are whataburger menu prices accurate", source-checking queries | Informational; supports E-E-A-T for the data pages |
| `/about` | Publisher/intent queries | "what is whataburger menu guide", "is this official" | Independence stated; no menu intent targeted |

Unchanged decisions: no city/state pages, no secret-menu page, no Spanish pages, no deals/printable pages without authorization, search/filter states are client-side only and never indexable URLs.
