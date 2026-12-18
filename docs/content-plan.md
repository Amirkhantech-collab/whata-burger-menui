# Content Plan

Last updated: 2026-11-22 (Phase 2C — aligned with Phase 2A/2B approved decisions and page specifications).

## Voice

Clear, useful, original English. Short paragraphs. Practical questions first. No filler paragraphs to inflate word count. No invented reviews, testimonials, visits, or partnerships.

## Data limitations that apply to every brief below

- Price information must be **location-specific, dated and sourced** (reference store: Whataburger #111, Corpus Christi, TX). No nationwide price lists.
- Values are published only per the **per-field verification model** and **freshness policy** in `data-sources.md`. Unverified values are withheld or labelled "awaiting verification".
- The five historical limited-time observations (2026-10-21) require **re-verification before republication**.
- **Deals content is guidance-only**: coupon codes or discounts must never be invented.
- No content may present autosuggest counts as search volume or demand.

## Per-page content briefs — existing pages

- **Homepage (`/`)**: H1 identifies the guide; intro explains what visitors can find; search; category cards (all seven categories); featured items; price overview (method, not exact nationwide prices); nutrition entry; **dedicated breakfast section** (added in the Phase 1 foundation alignment, 2026-11-22: "Breakfast at Whataburger" + at-a-glance card, reported 11 PM–11 AM window with verify-locally caveat, links to the breakfast category and allergen guidance); ordering guidance; FAQ (visible); disclaimer.
- **Category pages (`/menu/<category>/`)**: H1 names the category; intro answers the category question; filter + search; item cards with description, availability note, source/freshness note; related categories; FAQ where useful.
- **Kids (`/menu/kids/`)**: category brief as above, plus a parent-focused allergen caution block once populated. **Until the verification pass, the page keeps its honest empty state** (no items listed, explanation of the verification rule, pointer to Jr. builds under Burgers). Population is gated on official-source verification of kids/Jr. meal items at the reference store — composition and price included.
- **Desserts (`/menu/desserts/`)**: category brief as above. **Until the verification pass, the page keeps its honest empty state** (pointer to Drinks & Shakes for covered sweet items). Population is gated on official-source verification of dessert items at the reference store.
- **Prices (`/menu-prices/`)**: what a Whatameal generally includes (sandwich + fries + drink), the numbered-meals/Whatameal explainer, why prices vary by location, what affects the total (size, add-ons, delivery, tax), how to verify before ordering, and — only after re-verification — a dated price table for Store #111 under a permanent banner stating the store, the check date, and that other stores differ. No exact nationwide price list.
- **Nutrition (`/nutrition/`)**: how to think about comparing items, compare tool (up to 3), how customizations change values, verified nutrition values only (per-field model), how to verify via the official "Show Nutrition" dialog, why third-party figures conflict.
- **Allergens (`/allergens/`)**: how to use the official allergen tool/dialog, what to ask in-store, shared-equipment / cross-contact caveat, why no matrix is published here until verified from an official document.
- **About / Sources / Disclaimer / Privacy / Contact**: trust content; no invented credentials. Note: the Sources page copy is queued for a factual correction in a future code phase (Phase 2B finding — it predates the 2026-10-21 verification).

## Per-page content briefs — approved proposed pages (NOT yet built)

- **Locations (`/locations/`, PROPOSED)**: Primary intent: local / near-me menu information. Main question: "What are the menu, prices and hours near me?" Content: why prices are location-specific (Store #111 table as the worked example, once re-verified); why hours differ per location **and per service** (drive-thru / dine-in / curbside / delivery — pattern observed on official location pages); how to use the official locator (`locations.whataburger.com`); an explicit statement of what this site can and cannot tell the reader. **No city or state pages.** Internal links: prices, breakfast, homepage, disclaimer. Metadata recommendation: title around "Whataburger Locations — Why Prices & Hours Vary by Store"; description must carry the local-variation caveat.
- **Deals (`/deals/`, built 2026-12-18, guidance-only)**: Primary intent: transactional — finding legitimate offers. Main question: "Where can I check current offers?" Direct readers to official benefits/account and Stories pages; explain offer dates, eligible items, locations, ordering methods, and redemption conditions; clarify that account-specific app offers cannot be confirmed by this guide; include a dated official More for $4 announcement as a historical example only; do not claim a universal Happy Hour schedule. **No coupon codes, no discount figures as currently active without a current official source.** Internal links: prices, locations, menu; external links: official benefits and Whataburger Stories. Metadata targets deals/coupons with transparent current-offer caveats.
- **Printable menu (`/printable-menu/`, PROPOSED)**: Primary intent: print/save the menu. Content: this site's own clean printable summary of the menu as published on this site (with the same verification labels), print-optimised layout, and a clear statement that it is **not** an official Whataburger PDF and that prices shown are the reference store's, dated. Internal links: all categories, prices.
- **Gated item pages (`/menu/<category>/<item>/`, PROPOSED, GATED)**: Created only for items passing **every** field of the publishing gate in `seo-strategy.md`. Page contents: H1 item name; price block with **store + verification date always adjacent to the price**; nutrition table (verified fields only); allergens as read from the official dialog; "what's on it" from the official item view; availability / limited-time status with re-check date; related items in the same category; breadcrumbs; FAQ only where visible content supports it; no structured data beyond visible content. Internal links: category, nutrition, allergens, prices.

## Featured items (homepage)

Featured items are a small, stable set chosen for usefulness (classic burger, double-meat burger, honey butter chicken biscuit, patty melt, fries, shake). They are not "most popular by measured sales" — no such data is claimed.

## Images

No copyrighted photos, no hotlinked images, no claimed "real photos". Each item card uses a consistent CSS/SVG visual tile with an initial + category label, plus honest alt text describing it as an illustration placeholder. When real licensed photos are obtained, replace `image` fields and update `imageSourceNote`.

## Freshness

- Do not auto-label pages "updated today". Editorial review dates appear only when a real review occurred.
- Limited-time items are labelled "Limited time — verify availability" with no invented end date.
- All dated values are governed by the review deadlines in `data-sources.md` (LTO 30 days; core prices 90 days; nutrition/allergens 180 days or on a recipe-change signal). These are internal review deadlines, not guarantees of accuracy.
