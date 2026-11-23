# Data Sources & Verification Log

Checked: 2026-10-17. This site is an independent guide. It is not affiliated with, endorsed by, or sponsored by Whataburger.

## Primary sources consulted

| Source | URL | Checked | What was used |
|---|---|---|---|
| Whataburger official site (general / ordering) | https://www.whataburger.com/ — referenced as the official home; specific menu/nutrition deep links were not returned verbatim by search, so no deep official URL is asserted here | 2026-10-17 | Existence of official ordering, app, rewards, and location lookup as a verification route. No prices or nutrition copied from it because the official nutrition table / price list was not directly readable in this research pass. |
| Whataburger location pages (official) | https://locations.whataburger.com/tx/austin/601-barton-springs-rd.html and sibling location pages returned by search | 2026-10-17 | Brand history summary (founded 1950, Corpus Christi, Harmon Dobson), core menu groupings, 24-hour / breakfast availability patterns vary by location. Paraphrased, not copied wholesale. |
| Whataburger stories (official) — value menu announcement | https://stories.whataburger.com/value-more-for-4/ | 2026-10-17 | Confirms a value offer existed and that prices/participation vary by location. No exact ongoing price asserted as nationwide. |

## Competitor reference inspected

| Source | URL | Checked | Use |
|---|---|---|---|
| Competitor homepage | https://uswhataburgermenu.com/ | 2026-10-17 | Page architecture / intent analysis only. See `docs/competitor-analysis.md`. No competitor text, images, or layout copied. |

## What was NOT verified

- **No official nutrition table was directly read in this pass.** Search results surfaced many third-party sites with conflicting calorie/price figures for the same items (see competitor analysis). Because those figures conflict and are not from a directly-read official source, this site publishes **no per-item calories, protein, sodium, or prices as verified facts**.
- **No per-location prices were verified.** Prices vary by location. This site therefore shows no exact nationwide prices.
- **No allergen matrix was verified from a directly-read official document.** The allergens page explains how to check the official allergen tool and what to ask in-store, and does not present an invented matrix as official.
- **No search volume, keyword difficulty, backlink, traffic, or ranking figures are claimed** anywhere in this project. Those require SEO tools / Search Console access that were not used.

## Research notes (unverified — corroboration, not verification)

- **Breakfast window "11 PM–11 AM":** On 2026-10-18, multiple independent third-party sources were consistent on an 11 PM–11 AM breakfast window, e.g. DoorDash's own Whataburger store pages label the breakfast section "Breakfast (11pm - 11am)" across locations (Houston, Albuquerque, Waco, Colorado Springs listings), eathealthy365.com's 2026 breakfast-hours guide ("The 11 PM to 11 AM schedule is the corporate standard... 99% of Whataburger restaurants"), and statesmenu.com's 2026 guide ("officially run from 11 PM to 11 AM"). These are **not** official Whataburger statements and do not upgrade the status beyond corroboration — the window still needs a direct read from the official site/app or in-store menu before any site copy treats it as fact, especially with "non-traditional locations" noted as possible exceptions.
- **Official per-item nutrition workflow CONFIRMED 2026-10-18** (logged-out browser check, observation only — no purchase, no sign-in): the exact URL https://whataburger.com/menu?unitNum=83 redirects to a "Find Your Menu" location picker and renders no menu (a Corpus Christi search showed no unit #83). After selecting a restaurant (Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412), the menu rendered with category tiles; the Burgers category listed 8 items. Opening "View Whataburger #1" showed a "Choose Your Meal" dialog; "Whataburger® Only" loaded the item page with price, calories, "What's On It", and customization groups. A "Show Nutrition" button sits directly beneath the price/calorie line; clicking it opened a "Nutrition & Allergen Information" dialog with nutrition facts, allergens (icons + cross-contact disclaimer), and expandable full ingredients per component. **Quirk: deep-linking to the item's recipe URL hung on a loading spinner — navigate in-app through the category page instead.** Note: example figures seen at this location (e.g. Whataburger #1 at $5.59 / 590 Cal on 2026-10-18) are location-scoped observations, not verified values for the site — each item must still be recorded with its exact URL (or navigation path), date, and location context during the user's own verification pass.

## Verification workflow (ongoing)

1. Check the official Whataburger site / app / in-store menu for the item, price, and availability.
2. Check the official nutrition / allergen documents when they are directly readable; record the exact URL and date.
3. If two sources conflict, record the conflict in this file and do **not** publish either figure as confirmed.
4. Only move an item from `verificationStatus: "awaiting-verification"` to `"verified"` in `lib/menu-data.ts` when steps 1–2 are complete, with `sourceUrl` and `lastChecked` updated.
5. Re-check limited-time items before republishing them; remove or label them expired.

## Source notes on menu-item existence

Item names in `lib/menu-data.ts` reflect widely listed Whataburger menu groupings corroborated by multiple independent sources (official location pages, competitor homepage category headings, and other menu guides). Item *names and categories* are treated as directory information. All *numeric* claims (price, calories, macros) are withheld until verified per the workflow above.

---

# UPDATE — 2026-11-22 (Phase 2B/2C: approved verification model, freshness policy, and data audit)

This section supersedes the workflow summary above where the two differ. The historical log above is preserved.

## Primary sources (formalised)

1. **Official Whataburger app / official online menu workflow — the verification route of record.** Confirmed 2026-10-18 (see research notes above): open `https://whataburger.com/menu` (the `?unitNum=` deep link redirects to a location picker), select the reference restaurant, open the item, and use the "Show Nutrition" button beneath the price/calorie line to open the "Nutrition & Allergen Information" dialog (nutrition facts, allergens, full ingredients). Known quirk: deep-linking to an item's recipe URL hangs — navigate in-app through the category page. The official Whataburger app was the source used for the 2026-10-21 verification.
2. **Official location pages** (`https://locations.whataburger.com/…`) — primary source for per-location facts. Observed 2026-11-22: hours differ per location **and per service** (drive-thru / dine-in / curbside / delivery are listed separately), which is the evidence base for the `/locations/` page specification.
3. **Official Stories** (`https://stories.whataburger.com/…`) — primary source for official offer announcements (e.g. the value-menu announcement logged above). Offers content must be re-checked and dated at the time of use.
4. **Official nutrition PDF (footer link on whataburger.com) — HISTORICAL, not current evidence.** The document is dated **March 29, 2021** and covers calories/macros only. (This dating is reported by a third-party audit of the document published 2026-07-31; the PDF was not directly re-read in the Phase 2B audit.) A 2021 document must never be cited as current nutrition or allergen evidence; any figure taken from it must be labelled with its 2021 date and treated as historical.

## Per-field verification model (approved, Phase 2B)

Verification is tracked **separately for each field group** — never as one blanket item-level "verified" status. Field groups: existence/description · price · calories · protein · sodium · (further nutrition fields as the model grows) · allergens · ingredients · availability/LTO status.

Every verified value must be traceable to:
- an **authoritative source** (one of the primary sources above),
- a **named restaurant** when the value is location-specific,
- a **date of verification**,
- the **exact field** being verified.

Each field record carries: value · status (`verified` / `awaiting-verification` / `stale`) · source type · source detail (store number + address, or document title + date) · verification date · method/navigation path. An item can legitimately have a verified price and unverified allergens; any reader-facing label is **derived** from the field records (e.g. "Price verified · Nutrition partial · Allergens not yet verified"), never typed by hand. A price must never be displayed without its store + verification-date context adjacent to it.

## Freshness policy (approved, Phase 2C)

Internal **review deadlines** — not guarantees of accuracy. When a field passes its deadline without re-verification, its status becomes `stale` and it must not be republished as current.

- **Limited-time offer prices and availability: 30 days.**
- **Core menu prices: 90 days.**
- **Nutrition and allergen information: 180 days, or immediately after a known recipe-change signal**, whichever comes first.

## Data audit findings (Phase 2B, 2026-11-22 — `lib/menu-data.ts` inspected field-by-field; no data was changed)

- 47 items: Burgers 13 · Breakfast 10 · Chicken 10 · Drinks & Shakes 10 · Sides 4 · Desserts 0 · Kids 0.
- **Only 5 items carry any numeric data, and only price + calories:** Bacon Blaze Jalapeño Double ($10.29 / 1080 Cal), Bacon Blaze Whatachick'n ($7.99 / 765 Cal), Bacon Blaze Jalapeño Double Jr. ($7.99 / 640 Cal), Sleigh Berry Whatafresher ($3.69 / 295 Cal), White Chocolate Raspberry Shake ($4.79 / 560 Cal). All five were read in the official app at **Whataburger #111, 1521 Airline Rd, Corpus Christi, TX, on 2026-10-21**. These are **historical observations**: under the 30-day LTO deadline they are **stale as of 2026-11-22** and **require re-verification before republication** (approved decision).
- **No item has verified protein, sodium or allergens.** Across all 47 items those fields are null; the "Show Nutrition" dialogs were not opened during the 2026-10-21 pass. Even the 5 items above are therefore verified for price + calories only.
- The shake's description text mentions a Malt variant (570 Cal / $4.79, same source and date). This figure exists only in prose, not in structured fields; it must be structured as its own field record or removed in a future data phase. It is not approved for republication as-is.
- The remaining 42 items have all numeric fields null, a single shared check date (2026-10-17), and a default source URL pointing at the competitor homepage — a weak source trail (names/categories were in fact corroborated from multiple sources; see "Source notes" above). Per-item sources and dates are missing and must be captured during the verification pass.
- The 2026-10-18 observation of a Whataburger #1 at $5.59 / 590 Cal at Store #111 remains an **unpublished observation**, not verified data. It must not be published as verified; it is a candidate for the first formal verification pass because its navigation path is documented above.

---

# UPDATE — 2026-11-22 (Phase 3E: permanent source hierarchy, conflict rules, and PDF inspection)

## Official nutrition PDF — now directly inspected

The official PDF at `https://wbimageserver.whataburger.com/Nutrition.pdf` was downloaded and read in full on 2026-11-22 (superseding the second-hand dating relied on earlier). Findings: accessible; 2 pages; states "©2021 Whatabrands LLC — Nutritional information as of **March 29, 2021**" (file created 2021-02-02); full-menu nutrition table (calories, fat calories, fat, saturated fat, trans fat, **cholesterol (mg)**, sodium, carbs, fiber, sugar, protein); **no prices, serving weights, allergens, or ingredients**. It remains **historical evidence only**. Full reconciliation against the 15 verified items: `docs/verification/phase-3e-source-reconciliation.md`.

Key reconciliation outcomes (details in the Phase 3E report):
- Current cholesterol **values** from the official item dialogs match the PDF's milligram values in 13 of 15 items (one genuine difference: Cinnamon Roll 10 → 15; one not comparable by configuration: Breakfast on a Bun). The dialogs' **"(g)" unit label conflicts with the PDF's "(mg)"** — classified **unresolved at the source**; values are preserved as displayed, never converted, and cholesterol stays out of public claims without an as-displayed caveat.
- The Breakfast Platter cholesterol value 655 is the official figure since 2021 (PDF: 655 mg against 600 calories then); its equality with the item's current 655 calories is coincidence. The Phase 3D copy-error suspicion is **superseded by this evidence** (correction of record in the Phase 3E report, §4.2).
- The Taquito with Cheese cholesterol 345 likewise matches the 2021 PDF (sausage variant).

## Permanent source hierarchy (approved, Phase 3E)

1. **Current official individual item page and its nutrition dialog, with the restaurant selected** (reference store #111) — primary evidence for existence, price, nutrition, allergens, ingredients.
2. **Official location pages** — store identity, addresses, per-service hours.
3. **Official Whataburger announcements** (Stories / press) — limited-time offers and promotions.
4. **Official nutrition PDFs** — historical or supplementary evidence, weighted by date.
5. **Competitor websites** — competitor research only; never evidence for our figures.

## Source-conflict rules (permanent)

- When official sources conflict, **preserve both observations**, each with its source and date.
- **Never silently choose or correct a value.**
- Mark suspicious values clearly in the record.
- Keep unresolved values out of public claims, or publish only with the conflict stated.
- A category tile is discovery evidence only; the item page + nutrition dialog is the verification source.
- Historical values are never presented as current or location-specific.

## Standardized research viewport

**1920 × 1000 CSS pixels** is the documented standard for verification sessions with the current research browser (the 1440 × 900 requested in Phase 3D was unavailable in that tooling; 1920 × 1000 was the actual consistent viewport in Phases 3C–3D). Tile observations are layout-dependent and must always record the viewport used.
