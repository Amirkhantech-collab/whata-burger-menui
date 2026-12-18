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

---

# ADDENDUM — 2026-12-18 (User-supplied competitors and deals-page decision)

## Scope and evidence limits

The three supplied URLs were checked directly where accessible, and the published sitemap for `whataburgermenuu.com` was followed to find deal pages rather than guessing slugs. The official menu endpoint returned HTTP 406 to the available reader, and the Netlify site returned 404 for both `robots.txt` and `sitemap.xml`. The Google search interface was accessible, but the result page used an `en-PK` locale; it is not treated as a US top-10 SERP or ranking report. No ranking positions, search volumes, click data, traffic, backlinks, or conversion data were measured. The older `uswhataburgermenu.com` observations above remain historical and are not assumed to describe these supplied sites.

## Supplied-site observations

| Site | Pages / structure observed | Useful intent clues | Risks or limits observed |
|---|---|---|---|
| [Whataburger official menu](https://whataburger.com/menu) | Search listing resolves to the official ordering/menu experience; direct page fetch returned HTTP 406, so its live menu UI could not be inspected in this pass. Official announcements and the benefits search result were separately checked. | Menu and local ordering are official destinations; use the selected store and current account for live availability/offers. | No claims about current menu controls, current prices, or account-level offers are made from the inaccessible page. |
| [whataburgermenu.netlify.app](https://whataburgermenu.netlify.app/) | The homepage is a long menu guide with breakfast table, classic burger and chicken sections, customization, sides/drinks, and FAQ. It links readers to `whataburgermenuus.com`; the Netlify host exposes no sitemap/robots at the standard paths checked. | Full menu, breakfast hours, category, price, customization, and FAQ query themes. | The article includes estimated prices, unqualified popularity/seller language, and broad availability claims without a visible dated source method. It is not evidence for our menu facts. No dedicated deals section was observed on this fetched page. |
| [whataburgermenuu.com](https://whataburgermenuu.com/) | Its `robots.txt` points to a sitemap index. The index lists a long menu homepage plus category/FAQ/editorial/location pages, and posts for menu updates, gifts, and deals. The homepage extract presents menu categories, item-level figures, a nutrition-calculator table, and a downloadable-menu link. | Item-specific menu, nutrition/calorie and price comparisons, customization, FAQ, location, printable/PDF, coupon/deal, and Happy Hour intents. | Prices and nutrition figures in the inspected pages were not accompanied consistently by source/date/store detail. The currentness of promotion claims is not established by a publication/update date alone. The homepage calculator's actual interactive behavior was not verified. |

### Deal-page audit

The sitemap and live pages confirm the second supplied competitor has both [Whataburger Happy Hour Deals](https://whataburgermenuu.com/whataburger-happy-hour-deals/) and [Whataburger Coupons & Deals](https://whataburgermenuu.com/whataburger-couponsdeals/). Both cover app/Rewards offers, value promotions, expiry/eligibility, and location or ordering conditions; the coupons/deals article also uses tables and a redemption checklist. The Happy Hour page was dated August 23, 2026, and the coupons/deals page was last modified August 21, 2026 in the sitemap. Their copy presents the More for $4 launch and prior app campaigns as examples, but an older page or release does not establish an offer is still active today.

Primary-source cross-checks:

- The [official More for $4 announcement](https://stories.whataburger.com/value-more-for-4/) is dated August 18, 2026 and says participation and prices vary by location. This is safe as a dated historical example, not a present-tense deal claim.
- The [official Stories newsroom](https://stories.whataburger.com/) was checked December 18, 2026. It lists dated promotional/menu announcements; each must be checked for dates and participation before being treated as current.
- Google search surfaced the official benefits page at `https://whataburger.com/benefits`, but direct access was blocked in this research environment. Account-specific offers were not inspected, so none are claimed.

## Search/intent map (hypotheses, not demand metrics)

- Broad menu guide → `/` and `/menu`; category browsing → the seven category pages.
- Location-specific price/price-list queries → `/menu-prices/` and `/locations/`; price figures remain store- and date-specific.
- Calories/nutrition comparison → `/nutrition/` and eligible item pages; keep values tied to verified official records.
- Coupon, deal, app offer, Happy Hour, and value-promotion queries → one `/deals/` page. Do not create near-duplicate deal pages or city-specific coupon pages.
- Printable/PDF intent is present on the competitor site, but this project has not built a downloadable menu; do not imply its guide is an official PDF.
- The site excerpts and sitemap reveal topics, not Google rankings. Search suggestions and page counts are not search volume.

## Decision and implementation

Build one `/deals/` page because a supplied competitor has dedicated pages for this intent. The page is guidance-only: link to official benefits and announcement sources, disclose that personalized account offers are not visible to this guide, teach readers to check dates/eligibility/location/channel/stacking terms, and do not list unverified codes, fixed Happy Hour hours, or expired discounts as current. A dated official More for $4 announcement is clearly labelled historical. The page is linked from the primary navigation, homepage guide links, and footer, and is included in the XML sitemap.

## SEO-writer archive assessment

Useful: research intent before writing, read full available competitor pages, prefer primary sources, label date-sensitive facts, map one distinct intent per URL, add information competitors omit, and verify internal links and visible FAQs. Not adopted: hard exact-match keyword-density bands, mandatory repetition of every keyword variant, or blindly copying all competitor headings/elements; those can create unnatural or inaccurate copy. The supplied checker also offers a Google SERP command that requires `SERPER_API_KEY`; it was not run, and no paid API or paid SEO service was used. No archive code was executed.

## December 19 follow-up

The duplicate official menu URL was counted once. The official ordering page still exposed no readable menu body in this pass. Public first-party sources supplied the facts used on the site: [store-published breakfast hours](https://locations.whataburger.com/tx/san-antonio/18330-blanco-rd/delivery.html), [Kids Whatameal refresh](https://stories.whataburger.com/kids-whatameal-refresh/), [Rewards sign-up benefit](https://stories.whataburger.com/press-kit), and [More for $4 launch terms](https://stories.whataburger.com/value-more-for-4/).

The Netlify page was reviewed across its breakfast table, burger and chicken sections, customization, sides and shakes, FAQ, and outbound references. No dedicated offer page was found on that host. On the second independent site the current pass returned both deal articles plus [breakfast](https://whataburgermenuu.com/whataburger-breakfast-menu/), [burgers](https://whataburgermenuu.com/whataburger-burgers-guide/), [chicken](https://whataburgermenuu.com/chicken-menu/), [drinks and shakes](https://whataburgermenuu.com/drinks-menu/), [kids' meals](https://whataburgermenuu.com/kids-menu/), [Kids Whatameal news](https://whataburgermenuu.com/kids-whatameal-2026/), [diet and allergen questions](https://whataburgermenuu.com/faqs/), [locations and hours](https://whataburgermenuu.com/whataburger-locations/), and [About](https://whataburgermenuu.com/about-us/). A search extract was available for the homepage. Direct homepage retrieval failed in this pass. The two deal articles were readable and informed the choice to keep a single guide for value pricing, app offers, coupons, and Happy Hour questions.

| Priority | Target queries and reader task | Destination and change |
|---|---|---|
| High | whataburger menu with prices, whataburger menu calories | `/` answers both in the search title and routes readers to menu browsing, prices, breakfast and nutrition. `/menu` is the category directory. |
| High | whataburger menu prices, how much is a Whataburger, Whatameal price | `/menu-prices` leads with six item-only examples from the same dated store records as the searchable table, then explains how to check a local combo price. |
| High | whataburger breakfast menu, breakfast hours, what time does Whataburger stop serving breakfast | `/menu/breakfast` answers the overnight serving window, cites a store-published schedule, and links straight to verified items. |
| High | whataburger deals, Whatadeals, More for $4, whataburger app offers, free Whataburger sign-up, whataburger coupons | `/deals` gives the published value lineup and launch terms, explains the advertised sign-up benefit, and sends readers to their selected store or account for current eligibility. |
| Medium | whataburger kids menu, Kids Whatameal, what comes in a Kids Whatameal | `/menu/kids` gives four choices and included sides from the official refresh announcement, with a link for current local pricing. |
| Monitor | whataburger nutrition calculator, whataburger shakes, allergen menu, menu PDF | Existing nutrition, drinks and allergen resources cover their own intents. An up-to-date printable menu and a complete custom meal nutrition calculator would require additional verified menu data. |

The public search listings confirm page visibility for some queries or domain checks. The [free Ahrefs overview](https://ahrefstop.com/websites/whataburger.com) also reports US visibility for the official domain on the menu and breakfast-menu terms. City-specific US Google positions, complete competitor keyword exports, and this site's live ranking were unavailable. The targets above reflect observed content and reader intent. For the archive review, Google documents that it can choose page text for snippets and that snippet length depends on device width. [Google Search Central snippet guidance](https://developers.google.com/search/docs/appearance/snippet)
