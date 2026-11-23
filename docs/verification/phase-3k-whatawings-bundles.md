# Phase 3K — WhataWings Bundles: Scope & Verification Investigation (18 and 36)

- **Phase:** 3K — bundle scope investigation (documentation-only research; NOT a standard item verification)
- **Investigation date:** November 22, 2026
- **Store:** Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, USA (location header: "Selected Location Airline & S Padre Island")
- **Target market:** United States — official site `whataburger.com`, prices in USD as displayed ($ symbol only; no currency code shown).
- **Source path (both bundles):** `whataburger.com/locations/111/menu` → Chicken category (`/locations/111/menu/categories/chicken-2`) → bundle tile → bundle page → selections made **for observation only** → "Show Nutrition" → "Nutrition & Allergen Information". No `?unitnum=` link; no recipe URL deep-linked or reloaded; no sign-in, cart, order, or payment. **"Add to My Order" was never clicked** — only its enabled/disabled state was observed.
- **Question under investigation:** whether either bundle has a stable, independently verifiable nutrition record suitable for a menu information website. **Answer in brief: no — see §4 and §5.**
- **Historical reference:** the March 29, 2021 official nutrition PDF contains **no bundle entries** — no historical comparison exists or was attempted.

## Standing observations (both bundles)

- **No fixed default configuration exists.** Both pages open with **nothing selected**: "What's On It" is empty, the FLAVOR heading reads "(0 OF N WINGS SELECTED)" (shown in red), all steppers are disabled until a flavour is checked, and "Add to My Order" is disabled. Nothing is pre-checked. There is no house/default build to verify.
- **The nutrition panel is real but fully configuration-dependent.** A "Show Nutrition" control is present in every state. The dialog recomputes from the live selection: its Total Calories always equals the page header's calories for the current selection, and changing only the flavour changed calories, weight, fat, carbs, fat calories, saturated fat, sodium, fiber, protein, and sugars on both bundles (trans fat, cholesterol, and the allergen list were unchanged between the two probed configurations).
- **The ingredient list does NOT track the selection.** It is one static list, identical on both bundles and identical in the unconfigured, Buffalo, and Plain states — including entries for sauces that were not selected, a duplicated entry, and the omission of a sauce that was selected (§2.3, §3.3).
- **No description text** on either bundle page; no "build your own" or serving-size wording — the only guidance is the group headings with their counters/limits. The headings' accessible names even contain unrendered template placeholders ("%SelectedQuantity% of %MaximumQuantity%"), as displayed.
- **Cholesterol unit:** every configured panel labels the row **"Cholesterol (g)"** — recorded exactly as displayed, never converted (Phase 3E label conflict).
- **Cross-contact warning (identical in every dialog state, verbatim):** "Whataburger does not operate allergen-free kitchens or restaurants. Our foods are prepared in restaurants and supplied from facilities that use shared equipment and processing lines, and as a result, menu items may contain or come into contact with major food allergens through cross-contact, even when not intentionally added."
- **Footer notes (every state):** "2,000 Calories a day is used for general nutrition advice, but calorie needs vary." · "Additional nutrition information available upon request."

## 1. 18 WhataWings Bundle

- **Exact name:** "18 WhataWings® Bundle" · **Price: $23.29** (never changes during selection — every selectable option used here is "No extra charge"; the only priced option is Medium Onion Rings, $1.20 extra, not selected).
- **Also listed in:** Group Ordering (Phase 3H).

### 1.1 Unconfigured state and the 0 Cal question

- Header: **"$23.29 | 0 Cal"** · "What's On It:" empty · "FLAVOR (0 OF 18 WINGS SELECTED):" · "Add to My Order" disabled.
- **Groups and options (as displayed):** FLAVOR — Buffalo 1140 Cal, Honey BBQ 1260, Honey Butter 1520, Sweet & Spicy 1280, Plain 1080 (each flavour fills wings via checkbox + stepper) · INCLUDED DIPPING SAUCES (SELECT UP TO 2) — Buttermilk Ranch 490 Cal, Buffalo Sauce 60, Honey Butter Sauce 440, Jalapeno Ranch 560, Honey BBQ ML 180 · SIDES (SELECT UP TO 2) — Medium Fries 840 Cal, Medium Onion Rings $1.20 extra / 590 Cal.
- **Zero-state dialog (opened with nothing selected):** the dialog opens normally — no error, no prompt to select. Summary: Total Calories **0**, Total Fat **0**, Total Carbs **0**. Detail: **every field is the number 0** (weight 0 g, calories 0, fat cal 0, sat 0, trans 0, cholesterol (g) 0, sodium 0, fiber 0, protein 0, sugars 0) — no blanks, no dashes. **Allergen list: empty** (the Allergens heading is followed directly by the cross-contact warning). The Ingredients section is present and already contains the **full static ingredient list** (§1.3).
- **Determination:** the displayed "0 Cal" is the interface's **zero-state for an empty selection** — the computed panel for a configuration containing nothing. It is **not a genuine product value** (an 18-wing bundle cannot weigh 0 g or contain 0 mg sodium) and **not a missing value** (the panel exists, is fully rendered, and computes real values the moment a selection is made). It must never be published as this product's calories.

### 1.2 Reference configuration (observed, not a default)

Selection made for observation: **Buffalo ×18 + Buttermilk Ranch ×2 + Medium Fries ×2**. Header moved stepwise as selections were added: 1140 Cal (wings) → 1630 Cal (+ sauces) → **2470 Cal** (+ sides); "What's On It: Buffalo (18 Wings), Buttermilk Ranch (2), Medium Fries (2)"; "Add to My Order" became enabled only after all three groups were completed (not clicked).

- **Panel for this configuration:** summary 2470 Cal · fat 151 · carbs 187 · detail: weight 985 g · fat cal 1400 · sat 23 · trans 1 · **cholesterol (g) 225** · sodium 6910 · fiber 19 · protein 103 · sugars 9 · **Allergens: Egg, Milk, Wheat, Soy, Gluten.**
- **Variation probe** (only the flavour changed to **Plain ×18**, sauces and sides unchanged): header and panel both moved to **2410 Cal**; weight 873 g; fat 147; carbs 183; fat cal 1380; sat 22; sodium 3870; fiber 15; protein 102; sugars 7; trans 1, cholesterol 225, and allergens unchanged. A single flavour change moved sodium by **3,040 mg** — the panel belongs to the configuration, not to the bundle.

### 1.3 Ingredients (static list, as displayed in every state)

Entries, in order: "Whatachick'n® Chicken Bites" (the boneless-tender-chunks text, identical to the Bites entry) · "Buffalo Sauce" (a **Title Case** rendering, unlike the sentence-case entry on the Buffalo Ranch Jr. page) · "Sweet & Spicy Pepper Sauce" · "Honey BBQ Sauce" (a wording that differs from the Honey BBQ sandwich page's entry and ends with "Chili Pepper") · **"Sweet & Spicy Pepper Sauce" again, identically** · "Fries" · "Fry Salt: Salt flour consisting of natural crystalline." Full text was transcribed in the research record for this phase. **Defects as displayed:** no **Buttermilk Ranch** entry although Buttermilk Ranch was in the selected build; no **Honey Butter Sauce** entry although Honey Butter is a selectable flavour; entries present for sauces not selected; one entry duplicated verbatim.

## 2. 36 WhataWings Bundle

- **Exact name:** "36 WhataWings® Bundle" · **Price: $46.69** (unchanged during selection). Also listed in Group Ordering (Phase 3H).

### 2.1 Unconfigured state

- Header: **"$46.69 | 0 Cal"** · "What's On It:" empty · "FLAVOR (0 OF 36 WINGS SELECTED):" · "Add to My Order" disabled. ("Show Nutrition" present; the zero-state dialog was characterized on the 18 bundle, §1.1 — the same zero-state behaviour is expected here but was directly observed only on the 18.)
- **Groups and options:** FLAVOR — Buffalo 2280 Cal, Honey BBQ 2520, Honey Butter 3040, Sweet & Spicy 2560, Plain 2160 · INCLUDED DIPPING SAUCES (SELECT UP TO 4) — Buttermilk Ranch 980 Cal, Buffalo Sauce 120, Honey Butter Sauce 880, Jalapeno Ranch 1110, Honey BBQ ML 360 · SIDES (SELECT UP TO 4) — Medium Fries 1680 Cal; **Medium Onion Rings shows NO price or calorie line on this bundle** (on the 18 it shows "$1.20 extra, 590 Cal") — recorded as displayed.

### 2.2 Reference configuration (observed, not a default)

Selection: **Buffalo ×36 + Buttermilk Ranch ×4 + Medium Fries ×4**. Header: 2280 → 3260 → **4940 Cal**; "What's On It: Buffalo (36 Wings), Buttermilk Ranch (4), Medium Fries (4)". Note: "Add to My Order" became enabled after wings + sauces, **before** any side was chosen — a different enablement point from the 18 bundle (observation only; never clicked).

- **Panel for this configuration:** summary 4940 Cal · fat 302 · carbs 374 · detail: weight 1969 g · fat cal 2800 · sat 44 · trans 4 · **cholesterol (g) 445** · sodium 13810 · fiber 39 · protein 206 · sugars 17 · **Allergens: Egg, Milk, Wheat, Soy, Gluten.**
- **Variation probe** (flavour → **Plain ×36**, rest unchanged): header and panel both **4820 Cal**; weight 1745 g; fat 294; carbs 366; fat cal 2760; sat 43; sodium 7730; fiber 31; protein 204; sugars 15; trans 4, cholesterol 445, allergens unchanged.

### 2.3 Ingredients

**Identical to the 18 bundle's list, entry for entry** — same order, same duplicated "Sweet & Spicy Pepper Sauce", same Title Case Buffalo Sauce entry, same omissions (no Buttermilk Ranch entry despite Buttermilk Ranch (4) being in the build; no Honey Butter Sauce entry). The list does not track this bundle's selection either.

## 3. Cross-bundle comparison (observed values only)

- **Option values scale exactly ×2** from the 18 to the 36 (flavours, sauces, fries — e.g. Buffalo 1140→2280; Buttermilk Ranch 490→980; Medium Fries 840→1680).
- **Panel values do NOT scale uniformly.** In the matched Buffalo reference configurations: calories 2470→4940 (×2 exactly) and sodium 6910→13810 (×2 would be 13820), but weight 985→1969 (×2 = 1970), trans fat 1→**4** (×2 = 2), cholesterol 225→**445** (×2 = 450), protein 103→206 (×2 exact). **The official source therefore does not support deriving either bundle's record from the other by multiplication** — each configuration's panel is its own observation.
- **Price does not double either:** $23.29 → $46.69 (×2 would be $46.58).
- The configuration space is effectively unbounded for publication purposes: 5 flavours mixable by quantity across 18 or 36 wings, 5 dips across 2 or 4 slots, 2 sides across 2 or 4 slots (one side priced). There is no finite, canonical set of configurations to publish.

## 4. Findings against the phase questions

1. **Stable, independently verifiable nutrition record? NO** — for either bundle. Every panel value is a function of a user selection; the product has no fixed recipe, no default build, and no canonical configuration. The two reference configurations recorded here (§1.2, §2.2) are observations of *chosen* configurations, clearly labelled as such — they are not "the bundle's nutrition".
2. **Displayed 0 Cal?** The zero-state of an empty selection (§1.1) — a placeholder the interface computes for "nothing chosen", proven by the all-zero dialog with an empty allergen list sitting next to a full ingredient list. Not genuine, not missing — and never publishable as a value.
3. **Meaningful fixed default configuration?** None exists. The interface offers no default, preselects nothing, and blocks ordering until the user builds a complete configuration.
4. **Complete nutrition panel?** Yes — but **per configuration**, recomputed live, with the panel total always matching the header for the current selection. Completeness does not create stability.
5. **Ingredients and allergens available?** Allergens: yes, per configuration (empty when unconfigured; Egg, Milk, Wheat, Soy, Gluten in both probed configurations — not assumed constant across untested configurations). Ingredients: a single static list that **does not correspond to the selection** and omits a selectable, selected component (Buttermilk Ranch) — it cannot be presented as the ingredient list of any particular configuration.
6. **Warnings/limitations:** the cross-contact warning and footer notes are present in all states. The interface itself carries no warning that values are configuration-dependent — that disclosure burden would fall entirely on any page publishing these figures.

## 5. Scope recommendation

- **A. Suitable for a standard individual menu page — NO.** A standard page asserts one product, one price, one nutrition record. These bundles have one price but **no single nutrition record**; publishing any one configuration's panel (or the 0 Cal zero-state) as "the" values would be false for most configurations a reader could build.
- **B. Suitable only for a configurable bundle page with selection-specific disclosures — the only acceptable form, if ever built.** Such a page would have to: present the bundle as a configurator, never a fixed item; label every shown panel with its exact configuration ("example configuration: Buffalo ×18, Buttermilk Ranch ×2, Medium Fries ×2 — values change with your selections"); explain the 0 Cal zero-state; and present the ingredient list as the static family list it is, with its known defects (missing Buttermilk Ranch entry, duplicated entry) disclosed rather than silently cleaned up.
- **C. Not suitable for publication until official data becomes available — the operative recommendation for the current site.** The site's model is fixed per-item records (Phases 3A–3J). Under that model the bundles must **remain excluded from individual menu-item nutrition pages**: no official *fixed* record exists, and none of the observed configuration panels may be promoted into one. If a configurator-style page (option B) is ever designed and approved as its own phase, the reference configurations in §1.2 and §2.2 are verified observations available for it — each inseparable from its configuration label.

## 6. Files changed in this phase

- **Created:** `docs/verification/phase-3k-whatawings-bundles.md` (this file).
- **Nothing else.** No changes to `lib/menu-data.ts`, application code, SEO metadata, routes, public content, earlier verification reports, or v2. No menu data was published anywhere; the bundles were not added to the website.

**Phase 3K complete. The Chicken family is now fully resolved: every fixed product verified (Batches 1–2, 3I, 3J), two products confirmed not listed at the reference store (Phase 3H), and the two bundles scoped out of fixed-record publication with the evidence above (§5). Awaiting review before any further phase.**
