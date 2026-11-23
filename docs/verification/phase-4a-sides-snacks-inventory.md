# Phase 4A — Sides Category: Official Inventory Audit & Project Comparison

- **Phase:** 4A — inventory audit only (documentation-only research; **no nutrition dialogs were opened**)
- **Audit date:** November 22, 2026
- **Store:** Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, USA (location header: "Selected Location Airline & S Padre Island")
- **Target market:** United States — official site `whataburger.com`, prices in USD as displayed ($ symbol only; no currency code shown).
- **Source path:** `whataburger.com/locations/111/menu` → "Sides — View all 4" → category page (`/locations/111/menu/categories/side-and-salads-6`, heading **"Sides"**) → each tile → individual product page (header + page structure only). No `?unitnum=` link; no recipe URL deep-linked or reloaded; no sign-in, cart, order, or payment; "Add to My Order" never clicked; "Show Nutrition" presence recorded but never opened.
- **Project data read (read-only):** `lib/menu-data.ts` — the four entries with `category: "sides"`. Nothing in the data file was modified.

## 1. Official category inventory — "Sides" (4 tiles, displayed order)

All four tiles visible on one screen, no pagination; the menu page's "View all 4" count matches. Tiles in this layout show **names only** — price and calories **not displayed** on any tile; no tile carried an LTO or other ribbon; every tile's link name matched its visible name; every tile opens an individual product page; no "Choose Your Meal" dialog appeared for any tile.

| # | Exact tile name | Item-page header (observed) | Page structure | "Show Nutrition" |
|---|---|---|---|---|
| 1 | French Fries | **$3.39 \| 420 Cal** — "What's On It: Medium French Fries" | **Size-variant item:** one radio + a size slider set to **Medium** (the slider's other positions are not labelled as displayed). Add-on groups only (dipping sauces, extras, desserts) — nothing pre-selected in them. | Present (not opened) |
| 2 | Family Fry Box | **$14.39 \| 1500 Cal** — "What's On It: Family Fry Box" | **Family pack, single fixed item:** one radio reading "$14.39, **420 Calories (Per Serving) 1500 Cal (Total)**" — the header shows the total; the per-serving figure appears only in the option line. Extras + dipping-sauce groups; no desserts group. | Present (not opened) |
| 3 | Onion Rings | **$3.99 \| 300 Cal** — "What's On It: Medium Onion Rings" | **Size-variant item:** same layout as French Fries; slider set to **Medium**. Add-on groups only. | Present (not opened) |
| 4 | Applesauce | **$1.99 \| 40 Cal** — "What's On It: Applesauce (1)" | **Standalone fixed item:** a single "INCLUDED:" group with one radio. No size selector, no add-on groups. The tile image shows a Mott's applesauce pouch. | Present (not opened) |

Header prices/calories above are item-page observations from this inventory pass — scope evidence, **not** verified nutrition records.

## 2. Comparison with project data

Project `sides` entries (all `awaiting-verification`, all numeric fields null): **French Fries**, **Onion Rings**, **Apple Slices**, **Garden Salad** (filed under `category: "sides"`).

| Product | Classification | Evidence |
|---|---|---|
| French Fries | **Existing and matching** | Same name in the official Sides category; the project's description ("offered in multiple sizes where available") matches the observed size-slider structure with Medium as the displayed default. |
| Onion Rings | **Existing and matching** | Same name; same size-variant structure; project description likewise mentions multiple sizes. |
| Applesauce | **Officially listed but missing from project data** | A current, standalone fixed item at #111 ($1.99 / 40 Cal header) with its own page and nutrition control. No project entry exists under this name. |
| Apple Slices (project) | **Existing but apparently unavailable at Store #111 — and NOT the same product as Applesauce** | No "Apple Slices" tile exists in Sides or anywhere in the full 103-tile menu scan (Phase 3H). The project's description ("Fresh apple slices — a lighter side option") describes a different product from the official Applesauce, whose page shows a Mott's pouch ("Applesauce (1)", 40 Cal). The two must not be merged or treated as a rename. Absence from the current menu is **not** proof of permanent discontinuation. |
| Garden Salad (project) | **Existing and matching as a product — but category placement differs** | The official menu lists Garden Salad under the separate **Salads** category ("View all 2": Cobb Salad, Garden Salad — Phase 3H), not under Sides, even though the Sides category URL slug is "side-and-salads-6". The product is available at #111; only its categorization differs (project: sides; official: Salads). It belongs to a future Salads audit, not to this category's verification queue. |
| Family Fry Box | **Officially listed but missing from project data — bundle/family-pack treatment required** | Current at #111 with its own page and nutrition control, but it is a family pack with a **dual calorie basis** (420 Cal per serving / 1500 Cal total, as displayed). It is a single fixed item — not a configurator like the WhataWings bundles — yet its totals are not directly comparable to single-item totals without the serving basis being recorded alongside. |

**Possible duplicates:** none. French Fries and Family Fry Box are distinct products (separate pages, prices, and structures), not duplicates of each other. No name appears twice in the category.

**Naming differences:** exactly one substantive case — project "Apple Slices" vs official "Applesauce", which the evidence treats as **different products**, not a naming variant (§2). All other names match exactly.

## 3. Recommended verification order (for a future phase, on approval)

Prioritizing regular standalone items with individual pages, nutrition dialogs, and stable builds:

1. **Applesauce** — the category's only purely fixed standalone item (single radio, no options). Simplest, most stable record.
2. **French Fries** — size-variant with a stable displayed default (**Medium**, $3.39 / 420 Cal header). Verify the default configuration's dialog record first.
3. **Onion Rings** — same structure and default (**Medium**, $3.99 / 300 Cal header), immediately after Fries so the two size-variant records are handled identically.
4. **Family Fry Box — separate treatment, last.** Verify only with the serving basis defined up front: the record must carry both displayed bases (per-serving 420 Cal and total 1500 Cal) and state which basis the nutrition dialog uses before any figure is recorded.

**Open scoping question for the verification phase (not decided here):** the size sliders' non-Medium positions are **not labelled** as displayed, so the other sizes (presumably Small/Large) could not be enumerated in this audit. Whether a verification phase should move the slider and verify each size as its own record is a decision for approval — this audit recommends verifying the displayed Medium defaults first and treating other sizes as a separate, explicitly approved step.

**Excluded from this category's queue:** Garden Salad (officially a Salads product — future Salads audit); Apple Slices (not listed at #111 — no verification possible; recommend the entry be flagged in a future data phase as not currently listed at the reference store, not deleted).

## 4. Limitations and unresolved questions

- Tiles are name-only in this layout: no tile price/calories exist to record (standing limitation, all phases).
- "Show Nutrition" was confirmed **present** on all four pages but deliberately not opened — dialog contents, allergen lists, and ingredient texts for Sides are entirely unobserved at this point.
- The size-slider positions beyond Medium are unlabelled in the accessible page as displayed; the full size range of French Fries and Onion Rings is **unresolved**.
- The Family Fry Box's dialog basis (per-serving vs total) is **unresolved** until a verification phase opens it — the header/option-line discrepancy is recorded, not interpreted.
- The Salads category was not re-opened in this phase; Garden Salad's placement rests on the Phase 3H full-menu scan plus this phase's menu-page observation ("Salads — View all 2" listed separately from Sides).
- Interface behaviour was consistent with earlier phases (one menu-page 500 error fixed by reload; one category re-entry rendering no tiles, fixed with a fresh tab; the Applesauce page needed three click-through attempts). No product was substituted and no observation was lost.

## 5. Files changed in this phase

- **Created:** `docs/verification/phase-4a-sides-snacks-inventory.md` (this file).
- **Nothing else.** No changes to `lib/menu-data.ts`, application code, routes, metadata, public content, earlier verification reports, or v2. Nothing was published or deployed.

**Phase 4A complete: the official Sides category holds 4 products; the project matches 2 of them, is missing 2 (Applesauce, Family Fry Box), carries 1 product not listed at #111 (Apple Slices), and files 1 product under a different category than the official menu (Garden Salad). Awaiting review before any verification phase.**
