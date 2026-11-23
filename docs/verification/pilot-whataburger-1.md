# Pilot Verification Report — Whataburger #1 at Store #111

- **Phase:** 3A — Official Menu Data Verification Pilot (one item only)
- **Verification date:** November 22, 2026
- **Method:** Read-only session on the official Whataburger website (logged out; no sign-in, no cart, no order, no payment). No competitor or third-party source was used for any figure in this report.
- **Status of this document:** Internal evidence record. **No public republication is authorised by this pilot.** No existing menu data or public page was modified.

## 1. Restaurant verification

| Field | Record |
|---|---|
| Official store name/number | Whataburger #111 |
| Cross-street label shown by the site | Airline & S Padre Island |
| Full address | 1521 Airline Rd, Corpus Christi, TX 78412 |
| Hours shown in picker | Open 24 Hours |
| Operating Partner shown in picker | Stephanie Garcia |
| Official source | Official "Find Your Menu" picker at `https://whataburger.com/locations/menu` (reached via redirect from `https://whataburger.com/menu?unitNum=83`); store menu header read "Selected Location Airline & S Padre Island"; store menu page title "Whataburger Menu - 1521 Airline Rd Corpus Christi, TX" |
| Selectable in the official ordering workflow? | **Yes** — the restaurant was found (listed first for Corpus Christi / ZIP 78412) and its menu was loaded. Selection required a workaround; see §9. No substitute store was used. |
| Verification status | `verified` |

## 2. Product identity

| Field | Retrieved value | Status | Notes |
|---|---|---|---|
| Exact official item name | **Whataburger®** (item-page heading). In the Burgers category list the same item is labelled **Whataburger #1** ("View Whataburger #1"). | `verified` | Both labels recorded; the item page itself uses "Whataburger®". |
| Currently listed at Store #111 | Yes — listed in the Burgers category ("View all 14") on 2026-11-22. | `verified` | |
| Official item description | **None shown.** The item page displays only the name, the price/calorie line, "Show Nutrition", "Choose Meal Option" and "What Comes With It". No description or marketing paragraph exists on the page. | `unavailable-from-accessible-source` | Any description on our site must be original copy; there is no official description to verify against on this page. |
| Meal variants | "Choose Meal Option" dialog: **Whataburger® Only** / **Whataburger® Whatameal®** ("Comes with Medium Fries and a Medium Drink."). All values in this report are for **Whataburger® Only** (the base item). | `verified` | Whatameal pricing/nutrition were not read in this pilot. |
| Customization groups shown | BREAD · BEEF (EXTRA ITEMS ADD $) · CHEESE (ADD $) · POPULAR ADD-ONS (ADD $) · TOPPINGS · SIGNATURE SAUCES (CURRENTLY AVAILABLE) | `verified` | Headings only; individual option prices were not recorded in this pilot. |
| "What's On It" (as displayed) | Large Bun (5"), Large Beef Patty (5") (1), Tomato (Regular), Lettuce (Regular), Pickles (Regular), Diced Onions (Regular), Mustard (Regular) | `verified` | The page also showed a line "Your Item includes: Ice (Regular)", recorded as displayed; it appears to be a page artifact for the burger-only option and is flagged here rather than interpreted. |

## 3. Price evidence

| Field | Record |
|---|---|
| Current displayed price | **$5.59** (displayed on the item page as "$5.59 \| 590 Cal"; the site shows the "$" symbol with no currency code — currency is USD by store location context) |
| Restaurant | Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412 |
| Date checked | November 22, 2026 |
| Source type | Official website — official online ordering menu for the selected restaurant |
| Exact navigation method | `whataburger.com/menu?unitNum=83` → redirected to Find Your Menu picker → searched "Corpus Christi, TX" / "78412" → selected Whataburger #111 → store menu at `whataburger.com/locations/111/menu` (see §9 for why the `?unitnum=83` variant failed) → Burgers category (`/locations/111/menu/categories/burgers-1`) → "View Whataburger #1" → recipe/customization page → chose "Whataburger® Only" in the Choose Your Meal dialog |
| Verification status | `verified` |

## 4. Nutrition evidence

Source: the official **"Show Nutrition"** button beneath the price/calorie line, opening the **"Nutrition & Allergen Information"** dialog for Whataburger® Only at Store #111, read 2026-11-22. **The dialog was successfully opened.**

| Field | Retrieved value | Status | Notes |
|---|---|---|---|
| Serving size / weight | Weight (g): **316** | `verified` | The dialog labels this "Weight (g)"; no separate serving-size text was shown. |
| Calories | **590** | `verified` | Shown in the summary header ("Total Calories 590") and the detailed list. |
| Calories from fat | **230** | `verified` | Detailed list only. |
| Total fat | **25 g** | `verified` | Shown **only in the dialog's summary header** ("Total Fat (g) 25"); there is no total-fat row in the detailed list. |
| Saturated fat | **8 g** | `verified` | |
| Trans fat | **1 g** | `verified` | |
| Cholesterol | **45** — displayed on the site as "Cholesterol (g) 45" | `verified` (as displayed) | The unit label "(g)" is reproduced exactly as the site displays it. It is flagged here as an apparent site labelling quirk; it has **not** been silently "corrected" to mg, and any future publication must resolve how to present it. |
| Sodium | **1220 mg** | `verified` | |
| Total carbohydrates | **62 g** | `verified` | Shown **only in the summary header** ("Total Carbs (g) 62"); no carbohydrates row in the detailed list. |
| Dietary fiber | **4 g** | `verified` | |
| Sugars | **12 g** | `verified` | |
| Protein | **29 g** | `verified` | |

Dialog footer text shown with the panel: "2,000 Calories a day is used for general nutrition advice, but calorie needs vary." and "Additional nutrition information available upon request."

**Completeness statement:** every field the dialog provides for this item was captured. Total fat and total carbohydrates exist only in the summary header (recorded above with that provenance). No value was inferred from any other source. Nutrition is therefore complete *relative to what the official dialog provides*, with the cholesterol unit-label quirk noted.

## 5. Allergen and ingredient evidence

Source: same official "Nutrition & Allergen Information" dialog, 2026-11-22.

**Allergens (as displayed, icons/text):** Wheat · Soy · Gluten · Sesame — status `verified`.

**Official cross-contact / preparation warning (verbatim):**
> "Whataburger does not operate allergen-free kitchens or restaurants. Our foods are prepared in restaurants and supplied from facilities that use shared equipment and processing lines, and as a result, menu items may contain or come into contact with major food allergens through cross-contact, even when not intentionally added."

**Ingredients (expanded "Ingredients" section of the dialog, recorded verbatim as evidence):**

- **Large White Bun:** Unbleached enriched flour (wheat flour, malted barley flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid), water, high fructose corn syrup, yeast, soybean oil, contains 2% or less of each of the following: wheat gluten, salt, dough conditioners (contains one or more of the following: sodium stearoyl lactylate, calcium stearoyl lactylate, monoglycerides, mono- and diglycerides, distilled monoglycerides, calcium peroxide, calcium iodate, datem, ethoxylated mono- and diglycerides, enzymes, ascorbic acid), monocalcium phosphate, sesame flour, soy lecithin, calcium propionate (to retard spoilage) — Contains: wheat, soy, sesame — Contains a bioengineered food ingredient
- **Beef Patty:** USDA inspected 100% ground beef.
- **Bun Oil:** Liquid and hydrogenated soybean oil, soy lecithin, natural & artificial flavor, beta-carotene (color), TBHQ and citric acid added to protect flavor, dimethylpolysiloxane, an anti-foaming agent added.
- **Mustard:** Water, vinegar, mustard seed, salt, turmeric, garlic, oleoresin paprika (color).
- **Iceberg Lettuce:** U.S. No. 1 crisphead (Iceberg) lettuce.
- **Tomato:** U.S. No. 1 tomatoes coated with vegetable-, petroleum-, beeswax-, and/or shellack-based wax or resin.
- **Pickles:** Sliced cucumbers, water, vinegar, salt, alum, calcium chloride, natural flavoring, sodium benzoate and potassium sorbate (preservatives), oleoresin turmeric & yellow #5 (colors), polysorbate 80 (emulsifier).
- **Diced Onions:** Diced, U.S. jumbo yellow onions.
- **Special Seasoning:** Salt (yellow prussiate of soda added) and pepper.

Allergen status: `verified`. Ingredient status: `verified` (as displayed for the base item with default build; customized builds would differ).

## 6. Field-by-field status table

All fields: source type = official Whataburger website (online ordering menu + nutrition dialog); restaurant = Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412; verification date = 2026-11-22; navigation path = §3.

| Field group | Status |
|---|---|
| Restaurant identity & selectability | `verified` |
| Item existence at Store #111 | `verified` |
| Item name | `verified` |
| Item description | `unavailable-from-accessible-source` (none is shown on the official item page) |
| Price | `verified` |
| Calories | `verified` |
| Protein | `verified` |
| Sodium | `verified` |
| Total fat / saturated fat / trans fat | `verified` |
| Cholesterol | `verified` as displayed (unit label quirk flagged) |
| Carbohydrates / fiber / sugars | `verified` |
| Serving weight | `verified` |
| Allergens | `verified` |
| Ingredients | `verified` |
| Cross-contact warning | `verified` |
| Customization group headings | `verified` |
| Customization option-level prices | `awaiting-verification` (out of pilot scope; not recorded) |
| Whatameal variant price/nutrition | `awaiting-verification` (out of pilot scope; not read) |
| Availability beyond today's listing (e.g. end dates) | `awaiting-verification` (the official page gives no end date; none invented) |

No blanket "verified" status is applied to the item as a whole.

## 7. Historical comparison

Historical observation (project documentation, `docs/data-sources.md` research notes): **$5.59 / 590 Cal, Store #111, observed October 18, 2026** — recorded at the time as a location-scoped observation, explicitly not verified data.

| Field | Historical (2026-10-18) | Pilot read (2026-11-22) | Result |
|---|---|---|---|
| Price | $5.59 | $5.59 | **Match** |
| Calories | 590 | 590 | **Match** |

The fresh official read **confirms** the historical observation exactly, 35 days later. No difference exists, so no explanation is required or offered. The historical record is retained unchanged as a historical observation; this pilot's read stands as the first full verification (price + complete nutrition + allergens + ingredients) of the item. Confirmation of two fields on one date does not retroactively verify any other historical figure.

## 8. Evidence available

- All values above were read directly from rendered pages/dialogs of the official website during the 2026-11-22 session; the exact URLs and click path are recorded in §3 and §9.
- No screenshots are attached to this report (none were retained as files), and none have been fabricated. The verbatim dialog texts (cross-contact warning, ingredients, footer notes) serve as the textual evidence.
- No private account information exists in this evidence: the session was logged out throughout.

## 9. Access problems encountered (all resolved; recorded for the scaling decision)

1. **Initial load failure:** one browser received a "406 Not Acceptable" error (Azure Front Door) for the starting URL. Switching browser environment resolved it; the site then loaded normally. No CAPTCHA or bot challenge was shown at any point.
2. **Picker selection loop (main problem):** clicking the Whataburger #111 row in the Find Your Menu picker highlighted the row but never navigated; the store-menu URL **with** the query string (`whataburger.com/locations/111/menu?unitnum=83`) bounced straight back to the picker. This repeated across attempts and browsers.
   **Workaround that worked:** the same store-menu URL **without** the query string — `https://whataburger.com/locations/111/menu` — loaded the Store #111 menu directly, with the correct location header.
3. **Item-page spinner:** after choosing "Whataburger® Only", the item page sat on a loading spinner (~20 seconds) before rendering; a direct reload of the recipe URL hung on the spinner indefinitely. This confirms the quirk logged on 2026-10-18: **always navigate in-app through the category page; never deep-link or reload a recipe URL.**
4. Nothing was substituted, guessed, or supplemented from any other website at any point.

## 10. Conclusion — is this workflow reliable enough to scale?

**Yes, with the documented workarounds — the pilot succeeded end to end.** The official workflow yielded a complete per-field evidence set for one item (identity, price, the full nutrition panel, allergens, ingredients, cross-contact warning) from a single named store on a recorded date, with no account, purchase, or third-party data. The historical price/calorie observation was independently confirmed, which validates both the workflow and the 2026-10-18 navigation notes.

Scaling conditions and cautions:
- **Use the stable path:** picker search → `whataburger.com/locations/111/menu` (no `?unitnum=`) → category → item → meal option → Show Nutrition. Budget for spinner waits and occasional environment hiccups; the process is manual and slow per item (this single item took one full browser session).
- **Per-item quirks to expect:** name differences between category list and item page; some values appearing only in the dialog's summary header; at least one apparent unit-labelling quirk (cholesterol "(g)") that must be recorded as displayed, never silently corrected.
- **Scope discipline:** each item's read covers the base build only; meal variants and option-level prices are separate reads.
- This pilot verifies **one core item at one store on one date**. It does not verify any other item, and under the freshness policy (core prices 90 days; nutrition/allergens 180 days) this read carries its own review deadlines from 2026-11-22.

**Pilot outcome: workflow PROVEN for Whataburger #1. Awaiting approval before any scaling to other items or the five LTO re-verifications.**
