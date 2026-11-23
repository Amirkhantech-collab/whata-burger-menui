# Phase 4C — Salads: Category Inventory Audit

- **Phase:** 4C — Salads inventory audit (documentation-only research; **no nutrition dialogs opened**)
- **Audit date:** November 22, 2026
- **Store:** Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, USA (location header: "Selected Location Airline & S Padre Island")
- **Target market:** United States — official site `whataburger.com`, prices in USD as displayed ($ symbol only).
- **Source path:** `whataburger.com/locations/111/menu` → "Salads" category → item pages (structure only). Category page URL: `whataburger.com/locations/111/menu/categories/Salads-Fish-17` — the URL slug reads "Salads-Fish-17" while the displayed heading is simply "Salads"; the slug suggests the underlying category may also cover fish, but **only the two salad tiles below are displayed at Store #111 today**. Read-only: no sign-in, cart, order, or payment; "Add to My Order" never clicked (neither salad page even uses that button — see §4).
- **Method note:** following the Phase 4A pattern, tiles were recorded first, then each tile's individual page was opened to capture its heading, header price/calories, base build, option structure, and the *presence* of the nutrition control. No dialog was opened; **nothing in this report is a verified nutrition record.**

## 1. Official category inventory (displayed order)

Category heading exactly as displayed: **"Salads"** · menu-page count: **"View all 2"** · tiles observed: **2** (counts agree). Tiles show **name only** — price and calories **not displayed** on either tile; no ribbons or labels on either tile.

| # | Tile (exact name) | Tile price | Tile calories | Opens individual page | Type |
|---|---|---|---|---|---|
| 1 | Cobb Salad | not displayed | not displayed | Yes | **Configurable** (required protein choice; dressing on next screen) |
| 2 | Garden Salad | not displayed | not displayed | Yes | **Configurable** (required protein choice; dressing on next screen) |

No pagination; both tiles visible without scrolling; no tile failed to open its page; no availability or unavailability wording anywhere in the category.

## 2. Item-page findings

### 2.1 Cobb Salad — header $10.49 | 540 Cal
- **Heading:** "Cobb Salad" (no sub-line). "Show Nutrition" control **present** (not opened). "Your Item includes: You can choose a side and drink later."
- **What's On It (default build):** Whatachick'n Cobb Salad, Hard Boiled Egg (1), Shredded Cheese (1), Bacon Slices (3), Grape Tomatoes (6), Grated Carrots, Red Roma Blend.
- **Configurable — evidence:** group **"CHICKEN (CHOOSE ONE):"** is a required choice: Whatachick'n Filet **checked by default** ($10.49, 240 Cal) · Grilled Chicken Filet ($10.49, 130 Cal) · Spicy Chicken Filet ($10.49, 250 Cal) · **No Chicken ($7.49, 250 Cal)**. Group **"SIGNATURE DRESSINGS (EXTRAS ON NEXT SCREEN):"** — seven options (Creamy Pepper 240, Jalapeno Ranch 280, Ranch Dressing 240, 1000 Island 260, Honey Mustard 200, Balsamic Vinaigrette 180 Cal; "No Salad Dressing" with no price/calorie line), all "No extra charge", **none selected by default** — the base build as displayed includes **no dressing**, and the heading states dressing is chosen on the next screen.
- **Other groups:** EGG (EXTRA ADD $) — Hard Boiled Egg checked, no extra charge, 80 Cal · CHEESE (EXTRA ADD $) — Shredded Cheese checked, no extra charge, 110 Cal · POPULAR ADD-ONS (ADD $) — extra filets $3.10–$3.30; Bacon Slices checked (no extra charge, 70 Cal, qty 3); Grilled Jalapenos $0.70/10; Jalapenos $0.70/0; Avocado $1.25/90 · TOPPINGS — Grape Tomatoes (10 Cal) and Grated Carrots (5 Cal) checked and not removable.
- **No** LTO/seasonal label; no unavailability wording.

### 2.2 Garden Salad — header $8.69 | 290 Cal
- **Heading:** "Garden Salad" (no sub-line) — **exactly matches the project entry's name.** "Show Nutrition" control **present** (not opened). "Your Item includes: You can choose a side and drink later."
- **What's On It (default build):** **Grilled Chicken Garden Salad**, Shredded Cheese (1), Grape Tomatoes (6), Matchstick Carrots (1).
- **Configurable — evidence:** group **"CHICKEN (CHOOSE ONE):"** — Grilled Chicken Filet **checked by default** ($8.69, 130 Cal) · Whatachick'n Filet ($8.69, 240 Cal) · Spicy Chicken Filet ($8.69, 250 Cal) · **No Chicken ($5.99, 250 Cal)**. **"SIGNATURE DRESSINGS (EXTRAS ON NEXT SCREEN):"** — identical seven-option group to the Cobb Salad, none selected by default.
- **Other groups:** CHEESE (EXTRA ADD $) — Shredded Cheese checked, no extra charge, 110 Cal · POPULAR ADD-ONS (ADD $) — same filet/jalapeno/avocado options as Cobb; Bacon Slices here is an **unchecked $1.80-extra** add-on (70 Cal) · TOPPINGS — Grape Tomatoes (10 Cal) and Matchstick Carrots (15 Cal) checked and not removable. **No EGG group** on this page.
- **No** LTO/seasonal label; no unavailability wording.

### 2.3 Cross-item observations and anomalies
1. **Both salads are chicken salads by default.** Each page's build is named for its default protein ("Whatachick'n Cobb Salad", "Grilled Chicken Garden Salad") and the protein is a *required* choice, not an add-on. Neither salad has a single fixed recipe.
2. **"No Chicken" calorie anomaly (both pages):** the No Chicken option displays **250 Cal** — identical to the Spicy Chicken Filet option and **higher** than the Grilled Chicken Filet's 130 Cal — even though choosing it *lowers* the price (Cobb $10.49 → $7.49; Garden $8.69 → $5.99). Recorded as displayed on both pages; not interpreted.
3. **Dressing is outside the base record:** on both pages the dressing is chosen on a *next screen*, with nothing selected by default — so the header figures (540 / 290 Cal) describe a **no-dressing default configuration** as displayed. Whether the nutrition dialog (unopened in this phase) reflects the same basis is a Phase 4D question.
4. **Component differences between the two salads:** default protein (Whatachick'n vs Grilled); bacon included on the Cobb, a $1.80 extra on the Garden; carrots "Grated" (5 Cal) vs "Matchstick" (15 Cal); egg group only on the Cobb.
5. **Different page flow:** neither salad shows a "Choose Your Meal" dialog; both use a **"Choose Side & Drink"** main button plus a "Continue" button — a different structure from the burger/chicken/sides pages of earlier phases.

## 3. Comparison with existing v1 data (`lib/menu-data.ts`, read read-only)

The project contains **exactly one salad-related entry** and **no entries in a `salads` category at all**:

| Project entry | Project category | Project state | Official finding | Classification |
|---|---|---|---|---|
| Garden Salad | `sides` | awaiting-verification (all fields null) | Officially listed under **Salads**; name matches **exactly**; header $8.69 / 290 Cal at the default (Grilled Chicken) configuration | **Existing with category difference** — name exact; category differs (project: sides; official: Salads). Additionally a **configurable product** (below). Not renamed or moved in this phase. |
| — (no project entry) | — | — | **Cobb Salad** — officially listed, header $10.49 / 540 Cal at default configuration | **Officially listed but missing from project data** + **configurable product requiring special treatment** |

- **Garden Salad description caveat:** the project description reads "A garden salad with fresh vegetables; dressings vary." The official product is a **chicken salad by default** (Grilled Chicken Filet in the base build) with the dressing deferred to a next screen. The description is not wrong about dressings varying, but it does not reflect the chicken-based default build. Recorded as an observation for a future data phase; **the entry was not edited.**
- **Project items not found at Store #111:** none within the Salads scope — the project's only salad-scope entry (Garden Salad) was found. (The Sides-scope Apple Slices absence was resolved in Phase 4A and is not a Salads finding.)
- **Duplicates:** none. Garden Salad appears once in the official category and once in project data.

## 4. Scope and recommended verification order

Both salads differ from the WhataWings bundles (Phase 3K) in one important way: **a fully specified default configuration exists** (default protein checked, base build listed, header price/calories shown), so a default-configuration verification is meaningful — provided the record is published as the *default configuration* with the protein-choice and dressing disclosures attached, never as a fixed recipe.

Recommended order for a future Phase 4D:
1. **Garden Salad** — the existing project entry; verify the **default configuration** (Grilled Chicken Filet, no dressing selected) via its nutrition dialog; record how the dialog's values relate to the header's 290 Cal; record the other protein options' header effects; establish whether the next-screen dressing step changes the panel.
2. **Cobb Salad** — new to the project; same method at its default (Whatachick'n Filet) configuration.

Open questions for that phase: whether the nutrition dialog includes any dressing by default; whether "No Chicken" (250 Cal as displayed) is an interface inconsistency like the Phase 3K dip anomaly or a genuine option value; and whether the next-screen dressing selection is reachable in read-only observation without entering an order flow.

## 5. Source, method, and limitations

- **Source:** official US Whataburger website, Store #111 selected; category heading "Salads"; audit date November 22, 2026.
- **Method:** category tiles recorded in displayed order; each tile's page opened for structure only; nutrition dialogs intentionally not opened (inventory phase, per the Phase 4A pattern).
- **Limitations:** tile price/calorie display is layout-dependent (names only in this layout); header figures are **default-configuration displays**, not verified nutrition; the "Salads-Fish-17" slug hints the underlying category may include fish products not displayed at this store today — absence from today's category is not evidence about other stores or dates; option calorie displays on configurable pages have proven inconsistent elsewhere in this project (Phases 3G/3K) and are recorded here as interface observations only.

## 6. Files changed in this phase

- **Created:** `docs/verification/phase-4c-salads-inventory.md` (this file).
- **Nothing else.** No changes to `lib/menu-data.ts` (Garden Salad was not renamed or moved), application code, routes, metadata, public content, or earlier verification reports. Nothing was published or deployed. **v2 was not opened or modified.**

**Phase 4C inventory complete: 2 official Salads products audited; 1 existing project entry matched by name with a category difference; 1 official product missing from project data; both products classified configurable with a verifiable default configuration. Awaiting approval before any Salads verification phase.**
