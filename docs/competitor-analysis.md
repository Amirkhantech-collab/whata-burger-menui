# Competitor Analysis — https://uswhataburgermenu.com/

Checked: 2026-10-17. Method: `browser.open` on the competitor homepage (verbatim URL supplied by the user) plus `browser.search` for `site:uswhataburgermenu.com`. Only the homepage URL was returned verbatim by search; no additional competitor subpage URLs were returned, so no competitor subpage was opened or asserted. Subpage URLs were **not** guessed. Any competitor pages beyond the homepage are listed below as "not observed" rather than invented.

## 1. Competitor URL inventory (observed only)

| URL | Page type | Apparent primary intent | Supporting intents | User-facing functionality observed | Content gaps / risks | Proposed action for our build |
|---|---|---|---|---|---|---|
| https://uswhataburgermenu.com/ | Homepage / mega-guide | Broad: "Whataburger menu with prices and nutrition" | Browse by category; breakfast; trending items; nutrition; allergens; rewards/deals; services | Category headings (Burgers, Chicken, Jr. Meals, Kids, Desserts & Snacks, Drinks & Shakes, Breakfast, Salads); breakfast item cards with price + calories; trending cards; nutrition/allergen teaser sections; rewards/deals/services explainers | See §2–§4. Single long page mixes many intents; no working search/filter/compare observed in the fetched text; no per-item source or freshness dates observed; price/calorie figures shown without a visible verification method | **Build a better split:** keep a focused homepage guide, and give prices, nutrition, breakfast, and allergens their own pages with distinct intents (see `keyword-map.md`). Do not copy the single-page approach. |
| Competitor category / pricing / breakfast / nutrition subpages | Not observed — no verbatim URLs returned | Unknown | Unknown | Unknown | Cannot be evaluated without guessing URLs, which was not done | **Omit** from inventory rather than invent. Our category pages are justified by user intent, not by mirroring unverified competitor URLs. |

## 2. What the competitor homepage does well (observed)

- Clear category headings that map to how people browse (burgers, chicken, breakfast, sides, drinks, desserts, salads).
- Breakfast section states a serving window (11 PM–11 AM) — a genuinely useful fact, also corroborated by other sources.
- Includes nutrition, allergen, rewards, deals, and services sections, signalling the main question clusters around this topic.
- States that deals/promotions may vary by location and to check the official app — a good caveat pattern.

## 3. Gaps and accuracy risks in the competitor homepage (observed, not invented)

1. **Exact prices + calories presented without visible sourcing.** Examples observed on the homepage: Breakfast on a Bun `$4.39 | 525 Cal`, Honey Butter Chicken Biscuit `$3.69 | 530 Cal`, Taquito with Cheese `$3.69 | 440 Cal`, Cinnamon Roll `$2.99 | 580 Cal`, Patty Melt `$4.29 | 510 Cal`. No source URL, check date, or location context was visible in the fetched text for these figures.
2. **Inconsistency with other third-party sources.** The same items carry different prices/calories on other menu-guide sites found in the same research pass (e.g., Honey Butter Chicken Biscuit appears elsewhere as $3.39–$3.99 and 530–610 Cal; Patty Melt appears elsewhere as $7.79–$8.79 and 780–950 Cal). This does not prove the competitor is wrong — it proves **exact figures cannot be trusted without an official source**, which is why our site withholds them.
3. **Possible staleness / limited-time confusion.** Homepage highlights "Big Ranch Wrap — Limited Time", "Chicken Fajita Taco — Limited Time", and "Monterey Melt — It's Back" with no end dates or check dates visible in the fetched text. Limited-time items go stale fast. Our build labels limited-time items as "verify availability" and omits end dates we cannot confirm.
4. **Thin functionality in fetched text.** The fetched homepage text shows headings and cards but no working search, filter, or comparison tool in the extracted content. Our build makes search, filters, and comparison real client-side features.
5. **Mixed intents on one URL.** Homepage tries to serve: full menu browsing, breakfast, prices, nutrition, allergens, rewards, coupons, and services. That makes it hard for a visitor to answer one question quickly. Our build splits these into distinct pages (see keyword map).
6. **Allergen claim without a matrix.** The homepage says there are "no certified gluten-free options" and lists common allergens, but no allergen matrix, source document, or date was visible in the fetched text. Our allergens page does not present an invented matrix; it points to the official allergen tool and in-store verification.

No claims are made here about the competitor's search volume, keyword difficulty, backlinks, traffic, or rankings — those were not measured.

## 4. Overlapping-intent decisions

- "Whataburger menu", "Whataburger menu with prices", "Whataburger menu prices", "Whataburger nutrition", "Whataburger breakfast menu", "Whataburger allergens" are **not** each given dozens of near-duplicate pages. One page per distinct intent (see `keyword-map.md`).
- City / misspelling / word-order variants get **no** separate URLs. They are served by the single relevant intent page.
- "Whataburger prices" vs "Whataburger menu" overlap is resolved by purpose: `/` = browse the whole menu; `/menu-prices/` = how pricing works, what a Whatameal includes, and why exact prices vary. The homepage does not pretend to be the price guide.

## 5. Opportunities our build uses

1. **Transparent sourcing:** every data group carries a source + freshness note; unverified values are labelled, not presented as facts.
2. **Real tools:** working menu search, category filters, and a compare tool (up to 3 items) that honestly shows "Awaiting verification" where values are unverified.
3. **Cleaner navigation:** one category per page, breadcrumbs, related-item / related-category links, and a real sitemap/robots setup.
4. **Breakfast as a first-class guide:** hours window shown as "reported, verify locally", plus what to order and how breakfast differs from the all-day menu.
5. **Trust pages:** About, Sources & Methodology, Disclaimer, Privacy, and Contact pages that explain independence and limitations instead of implying official status.

## 6. Prioritized comparison actions

| Priority | Action | Status in this build |
|---|---|---|
| P0 | Split homepage vs prices vs nutrition vs allergens into distinct-intent pages | Done |
| P0 | Withhold unverified prices/calories; label freshness and location caveats | Done |
| P0 | Working search + filters + compare; useful empty/404 states | Done |
| P1 | Breakfast guide with reported hours window + verify-locally note | Done |
| P1 | Allergen guidance via official tool + in-store check, no invented matrix | Done |
| P1 | Sources & methodology page with check dates and conflict handling | Done |
| P2 | After launch: verify top 10 items against official nutrition/allergen docs, then populate verified values with source + date | Manual follow-up (see README) |
| P2 | After launch: submit sitemap in Search Console, monitor queries, fix thin pages | Requires live domain + Search Console (not done locally) |

---

# ADDENDUM — 2026-11-22 (Phase 2A re-check; the October 17 report above is preserved unchanged as historical material)

## Scope and explicit limitation

**Only the competitor homepage has ever been directly inspected** (2026-10-17 and again 2026-11-22). On 2026-11-22 a `site:uswhataburgermenu.com` search returned no results and a general search surfaced no competitor subpage URLs, so no subpage was opened and none is asserted to exist or not exist. **Competitor subpages, rankings, traffic, keyword difficulty and backlinks have NOT been fully audited — they have not been audited at all.** This competitor research is explicitly **not exhaustive**. Next research steps (not yet done): inventory the competitor's URLs from its own public `robots.txt`/`sitemap.xml`, open a sample per page type, and run a top-10 SERP audit for the project's seed queries.

## Observations (directly observed on 2026-11-22)

- Homepage fetched 2026-11-22. Title: "Latest Whataburger Menu 2026 | Prices & Nutrition Values". Page metadata on the page: published 2025-12-13, updated 2026-09-05.
- Structure unchanged in substance from October: category headings (Burgers, Chicken, Jr. Meals, Kids, Desserts & Snacks, Drinks & Shakes, Breakfast, Salads); Highlights; a breakfast section with 6 item cards in `$X.XX | XXX Cal` format; a Trending section (4 cards); nutrition and allergen teaser sections; Rewards explainer; a "Whatadeal – Coupons, Promo Codes & Special Offers 2026" section; a Restaurant Services section.
- **No FAQ section was observed** in the fetched homepage text.
- Category headings imply internal links, but the fetched text exposed **no destination URLs**, so competitor internal-link destinations are **not verified**.
- **Stale limited-time promotion (observed):** the homepage still promotes "Big Ranch Wrap — Limited Time", "Chicken Fajita Taco — Limited Time" and "Monterey Melt — It's Back", with no check dates, and shows **none** of the Bacon Blaze holiday lineup. By contrast, this project's own verification in the official Whataburger app (Store #111, 2026-10-21) confirmed the Bacon Blaze lineup as current limited-time items, and third-party DoorDash merchant listings crawled in November 2026 also listed Bacon Blaze items (secondary evidence, not an official source).
- Prices and calories are again presented with **no source, no check date and no location context** visible on the page (same examples as §3 of the original report, unchanged: e.g. Patty Melt `$4.29 | 510 Cal`).

## Assumptions (labelled as such — NOT observations)

- The competitor's category headings probably link to subpages. This is an assumption; no subpage URL has been observed or verified.
- The competitor probably receives meaningful search traffic as an established site. No traffic figure has been measured and none is claimed.

## Wider competitor set (observed, not audited)

Searches on 2026-11-22 surfaced other menu-guide sites competing for the same queries, including `whataburgermenu.net`, `whataburgermenuonline.com` (which publishes per-item pages with prices it states were checked at a named Dallas store on 2026-11-03) and `allbreakfastmenus.com`. These sites were **observed in search results only**; their content has not been audited in this phase. Any plan that watches only uswhataburgermenu.com understates the competition.

## Opportunities (from the observations above)

1. **Freshness:** maintain dated, re-verified limited-time coverage (governed by the freshness policy in `data-sources.md`) against a competitor whose homepage was last updated 2026-09-05 and promotes stale items.
2. **Sourcing transparency:** dated, location-specific figures with an explicit method, against unsourced figures.
3. **Focus:** one intent per page with working search/filter/compare tools, against a single mixed-intent mega-page with no FAQ observed.
4. **Per-item depth (gated):** at least one wider competitor already publishes per-item pages; this project's gated item-page model (see `seo-strategy.md`) answers that format with stricter sourcing.
