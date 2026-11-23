# Phase 5 — Launch Scope & Data Readiness Audit

- **Phase:** 5 — Launch scope & data readiness audit (READ-ONLY; no implementation in this phase)
- **Audit date:** November 22, 2026
- **Project:** v1 only — `~/workspace/whataburger-menu-guide/`. v2 was not opened, inspected, or referenced.
- **Site purpose (binding):** an independent **informational** guide — menu items, prices, nutrition, ingredients, allergens, store context, source dates, explanations. **No ordering, cart, checkout, payment, delivery, purchase, or tracking functionality, and none is proposed anywhere in this report.** Zero budget: no paid APIs, services, themes, hosting, or dependencies are introduced or required by anything proposed here.
- **Reference store for all verified data:** Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, USA. Target market: United States.

## 1. Executive summary

**V1 is ready to start implementation.** The research programme (Phases 3A–4I) has produced dialog-level verified evidence for the large majority of the launch menu: 10 burgers, all 10 project breakfast items, 13 chicken products/configurations, all 4 Sides products (7 size records), both salads as default configurations, and most of Drinks & Shakes including the complete Soft Drink (16 flavours) and Tea (5 flavours) families. The existing site foundation is sound: 22 routes build cleanly, honest empty states exist for Desserts and Kids, and the strategy documents (keyword map, SEO strategy, content plan, data sources) are current and mutually consistent.

**The blocker is not evidence — it is the data model.** The current `lib/menu-data.ts` cannot represent what the research verified: it stores only calories, protein, sodium, one price, and one allergen string per item, with a single item-level verification flag. It has no fields for the other eight nutrition values, ingredients, sizes, variants, configurations, or per-field verification dates. **Implementation must therefore begin with a data-model extension and a structured migration of the verification reports into data** — before any new page work. All 42 unverified data entries still carry null values (correctly unpublished) and a weak default source URL pointing at the competitor's homepage, which must be replaced per item during migration.

Explicitly **not** launch-ready, and excluded from the initial scope in §5: the two stale Bacon Blaze burger LTOs (price/calories only, 2026-10-21, past the 30-day LTO deadline, never dialog-verified), Green Chile Double (never verified), the Shakes family's core flavours and the Family-Size Drink (header-level evidence only — no nutrition dialogs opened), the WhataWings bundles (no fixed default configuration exists; Phase 3K recommendation stands), three project entries for products not currently listed at Store #111, and the Desserts and Kids categories (never researched; they keep their honest empty states).

## 2. Verified-data inventory and evidence status

Classification key — **VERIFIED CURRENT:** dialog-level official evidence at Store #111 dated 2026-11-22 (within the freshness policy: LTO 30 days, core prices 90 days, nutrition/allergens 180 days). **PARTIALLY VERIFIED:** some field groups verified, others missing or unresolved. **HISTORICAL ONLY:** supported only by older sources. **UNVERIFIED:** insufficient evidence for public factual claims. **EXCLUDED:** unsuitable for launch or for the fixed-record model.

*Field-level caveat applying to every VERIFIED CURRENT item below: cholesterol values are publishable only with the as-displayed "(g)" caveat (Phase 3E); flagged suspect values (noted per phase) stay out of public claims; prices are publishable only with Store #111 + date adjacent.*

### 2.1 Burgers — project entries: 11 regular + 2 LTO
| Product | Status | Evidence / notes |
|---|---|---|
| Whataburger (#1), Double Meat, Triple Meat, Jalapeño & Cheese, Bacon & Cheese, Patty Melt | VERIFIED CURRENT | Full panels, ingredients, allergens (Phases 3A/3B). Tile/page price disagreements on file — page values govern. |
| Whataburger Jr., Double Meat Jr., Avocado Bacon Burger, Sweet & Spicy Bacon Burger | VERIFIED CURRENT | Full panels (Phase 3C). |
| Green Chile Double | UNVERIFIED | Never verified; its data note flags seasonal availability. No figures may be published. |
| Bacon Blaze Jalapeño Double · Bacon Blaze Jalapeño Double Jr. | HISTORICAL ONLY → EXCLUDED from launch | Price + calories only, official app 2026-10-21; stale under the 30-day LTO rule; nutrition dialogs never opened. Re-verify or omit. |

### 2.2 Breakfast — project entries: 10 — **all VERIFIED CURRENT** (Phases 3D/3F)
Breakfast on a Bun, Honey Butter Chicken Biscuit, Taquito with Cheese, Cinnamon Roll, Breakfast Platter, Egg and Cheese Biscuit, Breakfast Burger, Pancakes, Hash Brown Sticks, Biscuit and Gravy — full panels, ingredients, allergens. Known source anomalies are documented per item (e.g. the Egg and Cheese Biscuit egg question, Phase 3F) and travel with the records. The official category lists 9 further items not in project data (names only, Phase 3F) — **not** launch content without verification and an add decision.

### 2.3 Chicken — project entries: 9 regular + 1 LTO
| Product | Status | Notes |
|---|---|---|
| Grilled Chicken Sandwich, Spicy Chicken Sandwich, Whatachick'n Strips (3 pc), Whatachick'n Bites (6 pc), Honey BBQ Chicken Strip Sandwich | VERIFIED CURRENT | Full panels (Phases 3G/3I). Spicy's serving weight (143 g) is flagged suspect — withheld from public claims. |
| WhataWings (9 pc) | VERIFIED CURRENT (default configuration only) | Panel verified for Buffalo + Ranch default build; other flavours header-level only (Phase 3G Batch 1). Publish as the default configuration with disclosure, never as a fixed recipe. |
| Bacon Blaze Whatachick'n (LTO) | VERIFIED CURRENT | Dialog-verified 2026-11-22 (Phase 3G Batch 1); its `menu-data.ts` entry still shows the 2026-10-21 check date — correct during migration (values match). |
| Whatachick'n Sandwich (project entry) | HISTORICAL ONLY → EXCLUDED as a current item | No same-named product exists at #111; equivalence with Signature/Premium was investigated and **not established** (Phase 3G Batch 2 §6). Do not attach either product's figures to it. |
| Buffalo Ranch Chicken Strip Sandwich (full-size) | HISTORICAL ONLY → EXCLUDED as a current item | Not listed anywhere at #111 (Phase 3H); only the Jr. exists. Absence is not proof of discontinuation. |
| Chicken Fajita Taco | HISTORICAL ONLY → EXCLUDED as a current item | Not listed at #111 (Phase 3H); consistent with a rotated-off LTO. |
| **Verified but NOT in project data:** Signature Whatachick'n, Premium Whatachick'n, Whatachick'n Bites (9 pc), Buffalo Ranch Chicken Strip Sandwich Jr., Big Ranch Wrap, Honey BBQ Chicken Strip Sandwich Jr. | VERIFIED CURRENT | Full panels (Phases 3G/3I/3J). Adding them is a data-phase decision (§9). |

### 2.4 Sides & Salads
| Product | Status | Notes |
|---|---|---|
| French Fries (Small/Medium/Large), Onion Rings (Medium/Large) | VERIFIED CURRENT | Size-scoped panels (Phase 4B). No Small Onion Rings exists. |
| Applesauce | VERIFIED CURRENT | Full panel; **not in project data** (add decision, §9). Brand appears only in the product image — not publishable as a sourced fact. |
| Family Fry Box | VERIFIED CURRENT with a basis caveat | Panel is the TOTAL (1500 Cal); the per-serving figure (420) exists only on the option line; no serving count is stated anywhere (Phase 4B). Publish the total with the dual-basis note, never a derived per-serving panel. **Not in project data.** |
| Apple Slices (project entry) | HISTORICAL ONLY → EXCLUDED as a current item | Not listed at #111; a different product from Applesauce (Phase 4A). 2021 PDF row exists (historical). Do not merge. |
| Garden Salad, Cobb Salad | VERIFIED CURRENT (default configurations) | Default protein builds verified with full panels + protein variants; dressings excluded from defaults (Garden's Ranch-inclusive panel captured; Cobb's not obtainable read-only) (Phase 4D). Publish as default configurations with protein/dressing disclosures. Cobb is **not in project data**; Garden Salad sits in project `sides` while the official category is Salads (placement decision, §9). |

### 2.5 Drinks & Shakes — project entries: 8 regular + 2 LTO
| Product / family | Status | Notes |
|---|---|---|
| White Chocolate Raspberry Shake (standalone) + White Chocolate Raspberry Malt (family variant) | VERIFIED CURRENT (LTO) | Dialog-verified 2026-11-22 (Phase 4F); 30-day clock runs from that date. Family ingredient list is shared, not product-specific — publish ingredients only from the standalone page. |
| Sleigh Berry Whatafresher (LTO) | VERIFIED CURRENT | Both sizes dialog-verified (Phase 4F). |
| Honest Apple Juice, Simply Orange Juice, Milk (1% Regular + 1% Chocolate) | VERIFIED CURRENT | Phase 4G. Honest has two internally inconsistent values (fat cal 10 with fat 0; protein 4 g) — publish only with their flag, or withhold those two fields. No ingredient list exists at source for Honest or Milk — none may be published. Honest and Milk are **not in project data**; Simply Orange is the project's "Orange Juice" entry (name differs). |
| Craft Lemonade, Hot Coffee, Prickly Pear Raspberry, Iced Coffee, Flavored Hot Coffee | VERIFIED CURRENT | Phase 4H (12 panels). Craft Lemonade's serving weights are flagged suspect — withheld. Coffee-family ingredient lists are shared "Choice Of:" lists — not publishable as per-configuration ingredients. None of the five is in project data except Hot Coffee (= project "Coffee"). |
| Soft Drink family (16 flavours) | VERIFIED CURRENT (with gaps) | Phase 4I: all flavours at Medium; Coke at all 4 sizes; Kids + Large for all others. **Small-size panels for 19 flavours uncaptured.** No ingredient section exists at source for any flavour; allergen lists empty (publishable only as "none listed"). Serving weights recommended withheld (multiple internal inconsistencies). |
| Tea family (5 flavours) | VERIFIED CURRENT (with gaps) | Phase 4I: all flavours at Medium; Unsweet at all 4 sizes; other flavours' non-Medium sizes uncaptured. Panels numerically identical to Soft Drink's shared flavours; Tea dialogs carry the one static ingredient entry. **Not in project data.** |
| Shakes family — core flavours (Vanilla/Chocolate/Strawberry Shake + Vanilla/Chocolate/Strawberry Malt) | PARTIALLY VERIFIED | Header-level structure only (Phase 4E: e.g. Medium Vanilla Shake $4.79 / 500 Cal). **No nutrition dialogs have been opened for any core shake or malt.** Project entries "Chocolate Shake / Vanilla Shake / Strawberry Shake / Malt" are structural mismatches (variants and a variant type, not standalone products). |
| Family-Size Drink (gallons) | PARTIALLY VERIFIED | Header-level only (Phase 4E); "SERVES 10" heading conflicts with ≈4× per-serving/total ratios — unresolved at source. No dialogs opened. Not in project data. |
| Sweet Tea (project entry) | Structure correction | Not a standalone product — a flavour inside Soft Drink, Tea, and the gallon family (Phases 4E/4I). Its verified flavour panels live in §2.5 Soft Drink/Tea rows. |

### 2.6 Not researched at all
- **Desserts** and **Kids** categories: no verification phase has ever run. Both keep their honest empty states at launch.
- **Whatameal configurations** (meal upsizes/side-drink bundles) for every product: never verified as configurations.
- **The 72 WhataWings Party Pack** (Group Ordering): never investigated; the 18/36 bundles are EXCLUDED (Phase 3K — no fixed default; publishable, if ever, only as a configuration-disclosed bundle page, which is out of launch scope).

### 2.7 Fields safe to publish vs withheld (summary)
- **Safe (with store + date context):** existence, names as displayed, prices, calories, full nutrition panels, allergens as listed, ingredients where a product-specific list exists, size/flavour structures, availability/LTO status with re-check dates.
- **Withhold or qualify:** cholesterol (as-displayed "(g)" caveat, always); flagged suspect values (Spicy Chicken weight 143 g; Craft Lemonade weights; Honest Apple Juice fat-calories/protein); Soft Drink/Tea serving weights (Phase 4I recommendation); shared/family ingredient lists presented as product-specific (Shakes family, coffee "Choice Of:" lists); empty allergen lists (word as "none listed by the source," never "allergen-free"); Family Fry Box per-serving derivations; any figure for PARTIALLY VERIFIED, HISTORICAL ONLY, UNVERIFIED, or EXCLUDED items in §2.

## 3. Exact launch-ready products and categories

**Categories ready to launch with verified content:** Burgers (10 of 11 regular), Breakfast (10 of 10), Chicken (6 project entries + up to 6 verified additions), Sides (all 4 official products, incl. 2 additions), Salads content (2 default-configuration salads), Drinks & Shakes (all fixed singles, both LTO drinks, 5 Phase 4H products, Soft Drink and Tea families — with the §2.5 gaps labelled).

**Categories launching as honest empty states:** Desserts, Kids (unchanged from today).

**Products withheld from launch:** Green Chile Double (unverified), the 2 stale Bacon Blaze burger LTOs, Whatachick'n Sandwich / Buffalo Ranch full-size / Chicken Fajita Taco / Apple Slices (historical-only entries — remove from current listings or label historical in the data phase), core Shakes flavours' nutrition (headers may be shown as dated price/calorie displays only, or withheld entirely — decision §9), Family-Size Drink nutrition, WhataWings bundles, all Whatameal configurations.

## 4. Recommended information architecture

Existing routes are retained; nothing below adds a transactional feature.

| Page | Purpose | Evidence readiness | Launch? |
|---|---|---|---|
| `/` Homepage | Guide entry: categories, search, featured verified items, LTO section with dates, method summary | Ready (content refresh from migrated data) | **Yes** |
| `/menu/burgers/`, `/menu/breakfast/`, `/menu/chicken/`, `/menu/sides/` | Category browsing with verified price/nutrition summaries per item | Ready | **Yes** |
| `/menu/drinks-shakes/` | Category page carrying the family structure: fixed singles + **Soft Drink, Tea, and Shakes family tables** (flavour × size) | Ready except core-shakes nutrition gap | **Yes** (family presentation format is a decision, §9) |
| `/menu/desserts/`, `/menu/kids/` | Honest empty states (as today) | n/a | **Yes, unchanged** |
| `/menu/<category>/<item>/` (gated item pages) | Full verified record per item: price with store+date, panel, allergens, ingredients where product-specific, build, availability | ~40 products/configurations already pass the approved gate (existence, price, calories, dialog, allergens, availability, description review) | **Yes — first tranche** (tranche size is a decision, §9) |
| `/menu-prices/` | Pricing method + **dated Store #111 price table** built from verified data | Ready after data migration | **Yes** |
| `/nutrition/` | Compare tool + verified panels; how-to-verify guidance | Ready after data-model extension (tool needs the full field set) | **Yes** |
| `/allergens/` | Official-dialog guidance, cross-contact explanation, per-item allergen data via item pages | Ready | **Yes** |
| `/sources-and-methodology/` | Method, source hierarchy, freshness policy, per-item check dates | Ready — **copy must be corrected** (its "all values awaiting verification" text is outdated; queued since Phase 2B) | **Yes, with the correction** |
| `/about/`, `/disclaimer/`, `/privacy/`, `/contact/` | Trust pages | Ready | **Yes, unchanged** |
| `/locations/` (approved, unbuilt) | Why prices/hours vary; reference-store explanation; route to official locator | Content is supportable now (Phases 2B/2C briefs) | **Yes** (or first post-launch addition — §9) |
| `/deals/` (approved, guidance-only) | How official offers actually work; fake-coupon warnings | Supportable as guidance only | **Can wait** |
| `/printable-menu/` (approved) | This site's own printable summary with verification labels | Depends on migrated data | **Can wait** |

**Anti-thin-page rules (binding):** flavours, sizes, and minor configurations are **rows in family tables, never standalone pages**; salads live inside the existing category structure (no new salads route — placement decision §9); no city/state pages; no secret-menu page; no per-configuration pages for configurable products (default configuration + disclosures on the item/family page).

## 5. First-launch scope

### A. MUST HAVE
1. **Data-model extension + verified-data migration** (§6.1) — the prerequisite for everything else.
2. Queued fixes: MenuCard price display gains store + date adjacency; Sources page copy correction; sitemap `lastModified` no longer hardcoded to 2026-10-17.
3. Category pages rendering verified data with per-field freshness labels (all 7 categories; Desserts/Kids empty states preserved).
4. Drinks family presentation (Soft Drink + Tea tables; Shakes family with its gap labelled).
5. `/menu-prices/` Store #111 dated price table.
6. `/nutrition/` compare tool on the full verified field set.
7. Gated item-page template + first tranche of gate-passing items.
8. `/locations/` page (approved brief).
9. Publication rules of §7 implemented as rendering rules (labels, caveats, withholdings), not just documentation.
10. Local production build + link/route QA before any deployment discussion.

### B. CAN WAIT
- `/deals/` (guidance-only) and `/printable-menu/`.
- Item pages beyond the first tranche; Small-size panels for 19 drink flavours (one further research pass); non-default configurations (Whatameals, extra flavours of WhataWings, salad dressings beyond disclosures).
- Core Shakes flavours' and Family-Size Drink's nutrition dialogs (one further research phase) — drinks launch without those panels, labelled.
- The 9 unlisted official Breakfast items and other official-only listings (add decisions + verification).
- Re-verification of the 2 stale Bacon Blaze burger LTOs and Green Chile Double (seasonal caveat) — launch proceeds without them.
- Desserts and Kids verification passes.

### C. MUST NOT BUILD
- Ordering, cart, checkout, payment, delivery, order tracking — in any form, including "order" buttons linking into a checkout flow presented as this site's own.
- City/state programmatic pages; secret-menu page; flavour/size/configuration standalone pages; WhataWings bundle pages under the fixed-record model.
- Nationwide or undated price claims; any figure from §2's withheld list; competitor-copied content or figures; official-affiliation implications.
- Paid APIs, services, themes, hosting, or dependencies of any kind.
- `Menu`/`Offer` structured data or any schema asserting prices/nutrition beyond what is visibly rendered and verified.

## 6. Technical readiness and blockers

### 6.1 The data model (principal blocker — implementation step 1)
Current `MenuItem` (inspected today): `calories`, `proteinGrams`, `sodiumMg`, `priceUsd`, one `allergens` string, one item-level `verificationStatus`, one `lastChecked`. It **cannot hold**: fat, saturated/trans fat, calories from fat, carbs, fiber, sugars, serving weight; ingredients; sizes; variants/configurations; per-field-group status, source, and date (the approved Phase 2B model). Required: extend the model (nutrition record per configuration; variant/size structures for families; per-field verification records), then transcribe Phases 3A–4I into it. The research is complete — this is transcription and modelling work, not new research. Default `sourceUrl` (competitor homepage) must be replaced per verified item with the official source path + Store #111 + date.

### 6.2 What is already reusable
- 22 routes build cleanly (Phase 1 build; technical checklist): homepage with search/featured/breakfast section, category template with filter/search, prices/nutrition/allergens pages, trust pages, custom 404, sitemap + robots, canonical metadata, structured data limited to visible content (WebSite/WebPage/BreadcrumbList/FAQPage).
- Components: Header, Footer, Breadcrumbs, MenuCard, CategoryFilter, SearchBox, CompareTool, Faq, ContactForm — all reusable; CompareTool and MenuCard need the §5A.2/§5A.6 updates.
- Accessibility/performance posture is already reasonable (semantic HTML, skip link, focus states, CSS/SVG tiles — no image weight). Mobile responsiveness exists via the current Tailwind layout; family tables (16 × 4) will need a deliberate small-screen treatment (horizontal scroll or stacked rows) — a design task inside the drinks work, not a blocker.

### 6.3 Known defects/queues (all previously recorded, none fixed yet)
1. `components/MenuCard.tsx` renders a verified price as a bare figure without its store/date context (violates the approved adjacency rule).
2. `/sources-and-methodology/` copy claims all values are awaiting verification — outdated since 2026-10-21.
3. `app/sitemap.ts` hardcodes `lastModified` 2026-10-17 for every URL.
4. `lib/site.ts` still carries the placeholder domain (`whataburger-menu-guide.example.com`) and placeholder contact email — harmless locally; **blocks public deployment and any Search Console/indexing measurement** until a domain decision is made (deployment remains deferred by approved decision).
5. Header/Footer navigation does not link Desserts/Kids (Phase 1 smallest-change call) — cosmetic; fix opportunistically during implementation.

### 6.4 Structured data
Keep the current conservative set. Item pages may add `BreadcrumbList` (already planned) — **no** nutrition/price schema until a page's visible content and field records fully support it, per the checklist's gated-item rules.

## 7. Publication rules (binding for implementation)

1. **Prices** render only with store (#111, Corpus Christi, TX) + verification date adjacent — never bare, never nationwide.
2. **Freshness labels** derive from per-field records under the approved policy (LTO 30 days · core prices 90 days · nutrition/allergens 180 days or recipe-change signal); stale fields are labelled stale or withheld, never silently presented as current.
3. **Historical values** (2021 PDF, October app observations) are never presented as current; where shown at all, they carry their source and date.
4. **Conflicting values** are preserved with both observations in the research record; publicly, the dialog-verified current value governs and known source conflicts (cholesterol units) are disclosed, not resolved silently. **No conversions** — cholesterol stays in its displayed "(g)" with the caveat, or is withheld.
5. **Allergens** are published as listed in the official dialog, always beside the cross-contact warning; empty lists are worded "no allergens listed in the official information," never "allergen-free."
6. **Ingredients** are published only where a product-specific list exists at source; shared family lists (Shakes, coffee "Choice Of:") and absent lists (Soft Drink family, Honest, Milk) are disclosed as limitations, never substituted.
7. **Configurable products** publish their verified default configuration labelled as such, with the main variant ranges noted; products with **no fixed default** (WhataWings bundles) are excluded from fixed-record publication.
8. **LTO products** carry their verification date and a re-check deadline; expired LTO data is removed or labelled historical at the deadline.
9. **Unverified/excluded products** (§2, §3) show no figures; unverified regular items may appear in category listings only with the existing "awaiting verification" treatment, and historical-only entries must not be presented as currently available.

## 8. Recommended implementation sequence

1. **Data model + migration** (§6.1) — extend types, transcribe Phases 3A–4I, replace source trails, apply §2's add/retire classifications *as approved in §9*. Build + lint.
2. **Queued fixes** — MenuCard price context, Sources copy, sitemap dates, nav links.
3. **Category rendering** — verified tables/labels on all category pages; drinks family tables.
4. **Item pages** — template + first tranche; breadcrumbs + internal linking per the strategy doc.
5. **Prices + Nutrition** — Store #111 table; compare tool on full fields.
6. **`/locations/`** page.
7. **Full local QA** — production build, route/link audit, mobile table check, accessibility pass; report back and stop. Deployment/domain remains a separate decision after QA.

## 9. Unresolved decisions requiring Amir's approval

1. **Drinks family presentation:** family tables as sections of `/menu/drinks-shakes/`, or dedicated family sub-pages (e.g. `/menu/drinks-shakes/soft-drink/`)? (Report recommendation: sections first; split only if the page proves unwieldy.)
2. **Item-page first tranche:** all ~40 gate-passing products/configurations at once, or a smaller first set (e.g. burgers + breakfast + chicken) with the rest immediately after?
3. **Add the verified-but-unlisted products** (Signature, Premium, Bites 9 pc, Buffalo Ranch Jr., Big Ranch Wrap, Honey BBQ Jr., Cobb Salad, Applesauce, Family Fry Box, Honest Apple Juice, Milk, Craft Lemonade, Tea family, Prickly Pear Raspberry, Iced Coffee, Flavored Hot Coffee) as data entries in the migration?
4. **Retire/relabel the historical-only entries** (Whatachick'n Sandwich, Buffalo Ranch full-size, Chicken Fajita Taco, Apple Slices) — remove from current listings, or keep visibly labelled as not currently listed at the reference store?
5. **Structural corrections in data:** shakes as one family with variants (retiring the standalone Chocolate/Vanilla/Strawberry Shake and "Malt" entries); "Sweet Tea" entry retired in favour of family flavours; "Coffee" renamed Hot Coffee; "Orange Juice" renamed Simply Orange Juice; Garden Salad's category placement (project `sides` vs an official-style Salads grouping inside the existing routes).
6. **Core Shakes + Family-Size Drink:** commission one more research phase for their dialogs before launch, or launch drinks with those panels labelled as not yet verified?
7. **Stale LTOs + Green Chile Double:** re-verify before launch, or launch without them (report recommendation: launch without; re-verify opportunistically)?
8. **`/locations/`** in the launch set (report recommendation: yes) and `/deals/` deferred (recommendation: yes, defer)?
9. **Serving weights for Soft Drink/Tea:** withhold entirely (Phase 4I recommendation), or publish with an as-displayed note?
10. **Deployment/domain:** remains deferred until after local QA (report recommendation: yes)?

## 10. Files inspected and created

**Inspected (read-only):** `lib/menu-data.ts` · `lib/site.ts` · `app/layout.tsx` · `app/sitemap.ts` · `app/robots.ts` · `components/MenuCard.tsx` (targeted read) · route/component inventory via directory listing · `docs/keyword-map.md` · `docs/seo-strategy.md` · `docs/content-plan.md` · `docs/competitor-analysis.md` · `docs/data-sources.md` · `docs/technical-seo-checklist.md` · all 21 reports under `docs/verification/` (Phases 3A–4I as synthesised in §§2–3; the pilot and phase files were the evidence base of their own phases and are inventoried here by their recorded findings).

**Created:** `docs/verification/phase-5-launch-scope-and-data-readiness.md` (this file) — **the only file created or changed in this phase.** No code, data, routes, metadata, public content, or previous reports were modified. Nothing was published or deployed. **v2 was not opened or modified.**

## 11. Recommendation

**IS V1 READY TO START IMPLEMENTATION? YES.** The evidence base covers the launch menu's core with dialog-level verification; the gaps are known, bounded, and excludable without hollowing out the site; the foundation (routes, components, strategy docs) is in place; and the publication rules are already agreed.

**What Muse should build first:** the **data-model extension and verified-data migration** (Sequence step 1) — nothing else can render verified content until the model can hold it. That step, plus the §9 decisions it depends on (especially 3, 4, and 5), is the correct next approval gate. No implementation has begun in this phase.
