# Phase 4E — Drinks & Shakes: Category Inventory Audit

- **Phase:** 4E — Drinks inventory audit (documentation-only research; **no nutrition dialogs opened**)
- **Audit date:** November 22, 2026
- **Store:** Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, USA (location header: "Selected Location Airline & S Padre Island", "Open 24 Hours")
- **Target market:** United States — official site `whataburger.com`, prices in USD as displayed ($ symbol only).
- **Source path:** `whataburger.com/locations/111/menu` → "Drinks & Shakes" category (`/locations/111/menu/categories/drinks-and-shakes-8`) → item pages (structure only). Read-only: no sign-in, cart, order, or payment; "Add to My Order" never clicked. Size sliders and flavour radios were moved only to observe displayed values; **every changed selection was restored to its default and the default header re-verified.**
- **Method note:** following Phases 4A/4C, tiles were recorded first, then each tile's page was inspected for heading, header price/calories, size/flavour structure, option groups, and the *presence* of the nutrition control ("Show Nutrition" is present on **all 14** pages; it was opened on **none**). **Nothing in this report is a verified nutrition record** — header figures are default-configuration displays.

## 1. Official category inventory (displayed order)

Category heading exactly as displayed: **"Drinks & Shakes"** · menu-page count: **"View all 14"** · tiles observed: **14** (counts agree). Tiles show **name only** — price and calories **not displayed** on any tile. Two tiles carry a **"Limited Time Offer"** ribbon (items 3 and 8); no other ribbons. No unavailability wording anywhere in the category or on any item page.

| # | Tile (exact name) | Default header (page) | Structure |
|---|---|---|---|
| 1 | Craft Lemonade | $2.39 · 160 Cal (Small) | Fixed base + 2 sizes + add-ins + ice level |
| 2 | Soft Drink | $2.69 · 390 Cal (Medium Coca-Cola® Classic) | **Configurable flavour family (16)** + 4 sizes + ice |
| 3 | White Chocolate Raspberry Shake **[LTO ribbon]** | $4.79 · 560 Cal (Medium Shake) | **Configurable variant (Shake/Malt)** + 3 sizes each |
| 4 | Hot Coffee | $2.49 · 0 Cal (Medium) | Fixed + 3 sizes + cream/sweetener/flavouring groups |
| 5 | Tea | $2.69 · 10 Cal (Medium Unsweet) | **Configurable flavour family (5)** + 4 sizes + ice |
| 6 | Honest Apple Juice | $2.59 · 35 Cal | **Fixed single product** — no sizes, no options |
| 7 | Simply Orange Juice | $2.99 · 160 Cal | **Fixed single product** — no sizes, no options |
| 8 | Sleigh Berry Whatafresher **[LTO ribbon]** | $3.69 · 295 Cal (16 oz, default build) | Fixed base + 2 sizes (oz only) + included add-in/topping + ice |
| 9 | Prickly Pear Raspberry | $3.69 · 250 Cal (16 oz, default build) | Fixed base + 2 sizes (oz only) + included add-in + ice |
| 10 | Iced Coffee | $3.99 · 90 Cal (Large, Sweet Cream incl.) | Configurable coffee choice + 2 sizes + groups |
| 11 | Flavored Hot Coffee | $2.79 · 150 Cal (12 oz, default build) | Configurable variant (Vanilla/Caramel) + 3 sizes |
| 12 | Shakes | $4.79 · 500 Cal (Medium Vanilla Shake) | **Configurable flavour family (8 shake/malt variants)** + per-variant sizes |
| 13 | Milk | $1.99 · 110 Cal (1% Regular) | Configurable (2 types), no sizes |
| 14 | Family-Size Drink | $4.99 · 1780 Cal total (Sweet Tea Gallon) | **Configurable quantity bundle** (4 gallons, "SERVES 10") |

## 2. Per-item findings

### 2.1 Craft Lemonade — $2.39 | 160 Cal (default)
Heading = tile name. What's On It: "Small Craft Lemonade, Ice (Regular)". **Sizes (slider, 2):** Small 16 oz $2.39/160 (default) · Medium 20 oz $2.69/200 — no Large exists. **Ice slider (3):** Easy / Regular (default) / Extra — ice level changes neither price nor calories. Groups: LEMONADE (single radio) · ADD-IN (Freeze Dried Cranberries $1.00/0 Cal; Raspberry $1.00/15 Cal) · TOPPINGS (CHOOSE ONE) (Soft Whip $1.00/120 Cal) · DRINK OPTIONS (Ice). Fixed base product.

### 2.2 Soft Drink — $2.69 | 390 Cal (default) — CONFIGURABLE FAMILY
Heading = tile name. **DRINKS radiogroup — 16 flavours, all $2.69 at Medium:** Coca-Cola® Classic 390 (default) · Diet Coke® 0 · Coke® Zero Sugar 0 · Sprite® 370 · Minute Maid® Zero Sugar Lemonade 15 · Dr Pepper® 380 · Diet Dr Pepper® 0 · Barq's Root Beer 430 · Fanta® Strawberry 430 · Powerade® Fruit Punch 220 · Unsweet Tea 10 · Sweet Tea 440 · Half Sweet & Half Unsweet Tea 220 · Half Unsweet Tea & Half Lemonade 10 · Half Sweet Tea & Half Lemonade 230 · **Water (no price/calorie line displayed)**. Flavour changes calories, never price (spot-verified: Diet Coke 0, Sprite 370). **Sizes (slider, 4, for Coca-Cola Classic):** Kids 16 oz $1.99/200 · Small 20 oz $2.39/250 · Medium 32 oz $2.69/390 (default) · Large 44 oz $2.99/540. Ice slider as §2.1. Groups also: TOPPINGS (Soft Whip $1.00/120) · DRINK OPTIONS (Ice). Anomalies: radio accessible names read "Doctor Pepper"/"Diet Doctor Pepper" against visible "Dr Pepper®"/"Diet Dr Pepper®".

### 2.3 White Chocolate Raspberry Shake — $4.79 | 560 Cal (default) — LTO, VARIANT PRODUCT
Tile carries the **"Limited Time Offer"** ribbon (the item page itself carries **no** LTO wording). **CHOOSE ONE radiogroup — 2 variants, each with its own 3-position size slider:** Shake — Small 16 oz $3.99/450 · **Medium 20 oz $4.79/560 (default)** · Large 32 oz $5.49/900; **Malt — Small $3.99/460 · Medium $4.79/570 · Large $5.49/910**. Variant changes calories only; price identical at each size. No ice/add-in groups. **The Medium figures match the project's stale 2026-10-21 app record exactly ($4.79 / 560 Cal), and the Malt Medium figure ($4.79 / 570 Cal) matches the figure carried in that record's description prose** — the prose figure is a real, interface-structured variant value (see §3).

### 2.4 Hot Coffee — $2.49 | 0 Cal (default)
Heading = tile name (project entry is named "Coffee" — §3). **Sizes (slider, 3):** Small 12 oz $1.99/0 · Medium 16 oz $2.49/0 (default) · Large 20 oz $2.89/0. Groups: COFFEE (CHOOSE) — single option "Regular" · SWEET CREAM (ADD $) — $0.30/90 Cal · EXTRA FLAVORING — Vanilla 30, Caramel 30 (no extra charge) · EXTRA SWEETENER — two sugar-free sweeteners 0, Sugar Packet 10 · EXTRA CREAMER — Half & Half 10 · POPULAR DESSERTS (ADD $) — 4 items. Anomaly: the Large build line reads "Large **Regular** Hot Coffee" while Small/Medium read "Small/Medium Hot Coffee".

### 2.5 Tea — $2.69 | 10 Cal (default) — CONFIGURABLE FAMILY
Heading = tile name. **TEA radiogroup — 5 flavours, all $2.69 at Medium:** Unsweet Tea 10 (default) · Sweet Tea 440 · Half Sweet & Half Unsweet 220 · Half Unsweet Tea & Half Lemonade 10 · Half Sweet Tea & Half Lemonade 230 — **the same five options that appear inside the Soft Drink family (§2.2)**. Flavour changes calories only (spot-verified Sweet Tea 440). **Sizes (slider, 4, Unsweet):** Kids 16 oz $1.99/5 · Small 20 oz $2.39/5 · Medium 32 oz $2.69/10 (default) · Large 44 oz $2.99/15. Groups also: SPLIT WITH LEMONADE (Craft Lemonade $1.00/80) · ADD-IN · TOPPINGS (Soft Whip) · DRINK OPTIONS (Ice).

### 2.6 Honest Apple Juice — $2.59 | 35 Cal — FIXED
Heading = tile name. Single group, single radio, **no size slider, no options**. The product image is a branded "Honest Kids Organic Appley Ever After" juice box; the page text itself carries no brand wording beyond the product name. (Parallel to Phase 4B's Applesauce: branded product, minimal official text.)

### 2.7 Simply Orange Juice — $2.99 | 160 Cal — FIXED
Tile "Simply Orange Juice"; **page heading "Simply Orange® Juice"**; What's On It "Simply Orange® Orange Juice" vs option line "Simply Orange Juice" (wording variants recorded as displayed). Single group, single radio, no sizes, no options. Product image is a branded Simply Orange bottle.

### 2.8 Sleigh Berry Whatafresher — $3.69 | 295 Cal (default) — LTO
Tile carries the **"Limited Time Offer"** ribbon; page heading "Sleigh Berry Whatafresher®" (tile has no ®); the page itself carries no LTO wording. **Sizes (slider, 2, ounces only):** 16 oz (default) · 20 oz. The **header includes the default build's checked components**: base option line "$3.69, 175 Cal" + Freeze Dried Cranberries (checked, no extra charge, 0 Cal) + Soft Whip (checked, no extra charge, 120 Cal) = header 295 Cal; at 20 oz: base 210 + 120 = header $3.99/330 Cal (component sums are arithmetic on displayed values, shown here only to explain the header's basis). Groups: DRINKS (CHOOSE ONE) — single "Sleigh Berry" option · ADD-IN (Raspberry $1.00/15 alternative) · TOPPINGS (CHOOSE ONE) — Soft Whip · DRINK OPTIONS (Ice). **The default header matches the project's stale 2026-10-21 app record exactly ($3.69 / 295 Cal, whose availability note records the same 175 + 0 + 120 composition).**

### 2.9 Prickly Pear Raspberry — $3.69 | 250 Cal (default)
Heading = tile name (with a duplicated sub-line of the same name). **No LTO or seasonal label anywhere** — a regular listing, recorded separately from the Sleigh Berry LTO and not merged with it. **Sizes (slider, 2, ounces only, written "16oz"):** 16 oz (default) · 20 oz. Header basis as §2.8: base "Prickly Pear" $3.69/235 + Raspberry add-in (checked, no extra charge, 15 Cal) = 250; at 20 oz: 285 + 15 = $3.99/300. Groups: DRINKS (CHOOSE ONE) — single option · ADD-IN (Freeze Dried Cranberries $1.00/0 alternative) · DRINK OPTIONS (Ice). **No TOPPINGS group** (differs from Sleigh Berry/Craft Lemonade).

### 2.10 Iced Coffee — $3.99 | 90 Cal (default)
Heading = tile name. Default build: "Large Sweet Cream Iced Coffee, Sweet Cream (Regular)". **Sizes (slider, 2):** Medium 16 oz $3.69/90 · **Large 20 oz $3.99/90 (default)** — price differs by size, displayed calories do not (coffee 0 Cal + included Sweet Cream 90 Cal at both sizes, as displayed). Groups: COFFEE (CHOOSE) — Regular checked ($3.99, 0 Cal at Large); **Vanilla and Caramel options display no price/calorie line** · SWEET CREAM (ADD $) — checked, no extra charge, 90 Cal, with an amount slider · EXTRA FLAVORING · EXTRA SWEETENER · EXTRA CREAMER · POPULAR DESSERTS (ADD $).

### 2.11 Flavored Hot Coffee — $2.79 | 150 Cal (default)
Heading = tile name. The only Drinks page with a "Your Item includes: You can choose a side and drink later." line and the salads-style "Choose Side & Drink"/"Continue" buttons. **COFFEE (CHOOSE) — 2 variants:** Hot Coffee with Vanilla and Sweet Cream (default) · Hot Coffee with Caramel and Sweet Cream. **Sizes (slider, 3, written "12 oz." with a period):** 12 oz $2.79 · 16 oz $3.39 · 20 oz $3.99. Header basis: coffee option line (60/90/120 Cal by size) + included Sweet Cream 90 Cal = headers 150/180/210 Cal. SWEET CREAM (ADD $) group — checked, no extra charge, 90 Cal, amount slider. Plus EXTRA FLAVORING / SWEETENER / CREAMER groups; **no POPULAR DESSERTS group** (differs from Hot Coffee/Iced Coffee). The Caramel variant's per-size headers were not separately probed (inventory scope).

### 2.12 Shakes — $4.79 | 500 Cal (default) — CONFIGURABLE FAMILY
Heading "Shakes". **CHOOSE ONE radiogroup — 8 variants, each with its own size slider (3 sizes: Small 16 oz / Medium 20 oz / Large 32 oz):** Vanilla Shake (default; Small $3.99/400 · **Medium $4.79/500** · Large $5.49/800) · Chocolate Shake (Small $3.99/430) · Strawberry Shake (Small $3.99/430) · Vanilla Malt (Small $3.99/415) · Chocolate Malt (Small $3.99/455) · Strawberry Malt (Small $3.99/455) · White Chocolate Raspberry Shake (Small $3.99/450) · White Chocolate Raspberry Malt (Small $3.99/460). Selecting a variant starts it at Small; each variant remembers its own slider position; the White Chocolate Raspberry values here **agree with its standalone page (§2.3)** — but on this page the variant carries **no LTO label**. No other groups.

### 2.13 Milk — $1.99 | 110 Cal (default)
Heading "Milk". **MILK radiogroup — 2 options:** 1% Regular Milk (default) $1.99/110 Cal · 1% Chocolate Milk $1.99/160 Cal. No size slider, no other groups. Flavour changes calories only (verified).

### 2.14 Family-Size Drink — $4.99 | 1780 Cal total (default) — QUANTITY BUNDLE
Heading "Family-Size Drink". **FAMILY-SIZE DRINKS (SERVES 10) radiogroup — 4 gallon options, each displaying per-serving AND total calories:** Sweet Tea Gallon (default) $4.99 — 450 Cal (Per Serving) / 1780 Cal (Total) · Unsweet Tea Gallon $4.99 — 10 / 40 · Lemonade Gallon $9.99 — 15 / 60 · Powerade® Fruit Punch Gallon $9.99 — 220 / 880. Header shows the **total** of the selected gallon (switching to Unsweet changed the header to $4.99 | 40 Cal). No size slider, no other groups.
- **⚠️ Serving-basis anomaly (cf. Family Fry Box, Phase 4B):** the group heading says **"SERVES 10"**, but the displayed figures do not reconcile with 10 servings (10 × per-serving would be 4500 / 100 / 150 / 2200 — none matches its displayed total). The totals sit at roughly 4× the per-serving figures — exactly 4× for Unsweet (40), Lemonade (60), and Powerade (880), but **1780 rather than 1800 for Sweet Tea**. All figures are recorded exactly as displayed; nothing was calculated into a record, and neither basis may be published as the other.

## 3. Comparison with existing v1 data (`lib/menu-data.ts`, read read-only)

Project scope: **10 entries** under category `drinks-shakes` — 8 regular (all awaiting-verification, null fields) + 2 LTO entries verified in the official app on 2026-10-21 (price/calories only). The 2 Bacon Blaze burgers are `burgers`-category and out of scope here.

| Project entry | Official finding | Classification |
|---|---|---|
| Chocolate Shake | No standalone tile; a **variant inside the "Shakes" family page** (Small $3.99/430 entry point) | **Existing but structure differs** — variant of a family page, not a standalone product |
| Vanilla Shake | Same — variant inside "Shakes"; it is the family's **default** variant (Medium $4.79/500) | **Existing but structure differs** |
| Strawberry Shake | Same — variant inside "Shakes" (Small $3.99/430) | **Existing but structure differs** |
| Malt | No standalone product exists; "Malt" is a **variant type** across the Shakes family (Vanilla/Chocolate/Strawberry Malt) and the White Chocolate Raspberry page | **Existing but no standalone official product** — do not verify as a single item |
| Soft Drink | Standalone tile and page, name exact | **Existing and matching** (configurable family — §2.2) |
| Sweet Tea | **No standalone Sweet Tea product.** Sweet Tea exists only as a flavour option inside Soft Drink (§2.2), inside Tea (§2.5), and as the Sweet Tea Gallon (§2.14) | **Existing with structural difference** — the standalone official product is "Tea" (default Unsweet) |
| Coffee | Official standalone is **"Hot Coffee"** | **Existing but name differs** (Coffee → Hot Coffee) |
| Orange Juice | Official standalone is **"Simply Orange Juice"** (heading "Simply Orange® Juice") | **Existing but name differs** (branded name) |
| Sleigh Berry Whatafresher (LTO, app-verified 2026-10-21) | Still listed in Drinks & Shakes with the **LTO ribbon**; default header **$3.69 / 295 Cal — identical to the 2026-10-21 record**, including its recorded composition (175 + 0 + 120) | **Existing and matching** — header-level agreement today; the full record remains dated 2026-10-21 (stale under the 30-day LTO rule) until a dialog-level re-verification |
| White Chocolate Raspberry Shake (LTO, app-verified 2026-10-21) | Still listed with the **LTO ribbon**; default header **$4.79 / 560 Cal — identical to the 2026-10-21 record**; its **Malt variant is interface-structured** (Medium $4.79/570), confirming the figure previously carried only in the entry's description prose | **Existing and matching** (+ duplicate listing, below) — same staleness note as Sleigh Berry |

**Officially listed but missing from project data (9):** Craft Lemonade · Tea (the standalone product) · Honest Apple Juice · Prickly Pear Raspberry · Iced Coffee · Flavored Hot Coffee · Shakes (the family page as a product structure) · Milk · Family-Size Drink.

**Duplicate listing:** White Chocolate Raspberry Shake/Malt appears **twice** — as its own LTO-ribboned tile (§2.3) and as variants inside the Shakes family (§2.12), with agreeing values and **no LTO label in the family context**. One product, two listings — not two products.

**Project items not found as standalone products:** Malt (variant type only) and Sweet Tea (flavour only), plus the three core shakes as standalone tiles (they exist as family variants). Absence of a standalone tile is recorded as a structural finding, **not** as discontinuation.

## 4. Special cases

1. **Two stale LTO records refreshed at header level (§2.3, §2.8):** both holiday drinks are still listed with LTO ribbons and their default headers are **unchanged** since 2026-10-21. That agreement does **not** by itself refresh the verified records — under the Phase 2B freshness policy the dialog-level re-verification is still required — but it removes any doubt that the products remain on sale at Store #111 today.
2. **The Malt prose figure is resolved:** the White Chocolate Raspberry Malt (570 Cal / $4.79, Medium) previously existed only as prose inside a description in `lib/menu-data.ts`; the official interface structures it as a variant with its own sizes (460/570/910). The structure-it-or-remove-it decision can now be made with evidence in a future data phase; nothing was edited here.
3. **Family-Size Drink serving basis (§2.14):** "SERVES 10" against totals ≈4× the per-serving figures (and not exactly, for Sweet Tea) — the same class of problem as the Family Fry Box (Phase 4B). Treat as a configurable bundle with dual-basis disclosure, or exclude from fixed records (Phase 3K logic).
4. **Seasonal discipline:** Sleigh Berry (LTO-labelled) and Prickly Pear Raspberry (no seasonal label) are recorded as separate products and were not merged; the White Chocolate Raspberry LTO is likewise kept separate from the core Shakes family despite being listed inside it.
5. **Header-basis drinks:** three products' headers include checked default components (Sleigh Berry, Prickly Pear, Flavored Hot Coffee) — a verification phase must record the build composition alongside any header figure, exactly as with the salads (Phase 4D).

## 5. Recommended verification order (future phase)

1. **The two stale LTOs first (dialog-level re-verification):** White Chocolate Raspberry Shake (Medium, Shake variant) and Sleigh Berry Whatafresher (16 oz default build) — headers already agree; the dialogs close the staleness.
2. **Fixed singles:** Honest Apple Juice, Simply Orange Juice, Milk (default type).
3. **Fixed-base size products at their defaults:** Craft Lemonade (Small), Hot Coffee (Medium), Prickly Pear Raspberry (16 oz default build), Iced Coffee (Large default), Flavored Hot Coffee (12 oz default build).
4. **Family defaults (configuration-scoped records, Phase 4D pattern):** Shakes (Vanilla, Medium), Soft Drink (Coca-Cola Classic, Medium), Tea (Unsweet, Medium).
5. **Family-Size Drink last** — dual-basis anomaly must be presented with both bases and the "SERVES 10" conflict, or excluded from fixed records.

## 6. Source, method, and limitations

- **Source:** official US Whataburger website, Store #111 selected; category heading "Drinks & Shakes"; audit date November 22, 2026.
- **Method:** tiles in displayed order; each page inspected structurally; sliders/radios moved for observation and restored; nutrition dialogs intentionally not opened (inventory phase).
- **Limitations:** tile price/calorie display is layout-dependent (names only here); all header figures are **default-configuration displays**, not verified nutrition; several pages required repeated click-throughs (spinner hangs and half-loads on 7 of 14 items — every item was eventually opened; none was unopenable); size labelling is inconsistent across the category (named sizes with ounces / ounces only / "oz." with a period / no size control); the Flavored Hot Coffee Caramel variant's size headers and the Iced Coffee Sweet Cream slider's non-default positions were not probed (inventory scope); option-line calorie displays on configurable pages have proven state-dependent elsewhere in this project (Phases 3K/4D) and are recorded here as interface observations.

## 7. Files changed in this phase

- **Created:** `docs/verification/phase-4e-drinks-inventory.md` (this file).
- **Nothing else.** No changes to `lib/menu-data.ts`, application code, routes, metadata, public content, or earlier verification reports. Nothing was published or deployed. **v2 was not opened or modified.**

**Phase 4E inventory complete: 14 official Drinks & Shakes products audited — 2 existing-and-matching, 2 name differences, 4 structure differences (3 shakes + Malt), 1 flavour-only entry (Sweet Tea), 9 official products missing from project data, 1 duplicate listing, and 1 dual-basis bundle anomaly. Awaiting approval before any Drinks verification phase.**
