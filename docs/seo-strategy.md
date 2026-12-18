# SEO Strategy

Last updated: 2026-11-22 (Phase 2C — aligned with Phase 2A/2B approved decisions).

## Positioning

An independent, trustworthy Whataburger menu guide that competes on usefulness, accuracy, transparency, page experience, and site structure — not on claiming to be official, not on publishing exact figures it cannot verify, and not on mass-producing thin pages. No rankings are promised. Technical SEO alone does not outrank an established competitor.

## Principles

1. **One page per distinct intent.** See `keyword-map.md`. No city, misspelling, or word-order variant pages.
2. **Accuracy over volume.** A withheld figure beats a fabricated figure. Every numeric claim needs a source + date, or it is labelled awaiting verification. Price information must be location-specific, dated and sourced.
3. **Satisfy the query on the page.** Each page answers its intent in the first screen, then offers tools and related links.
4. **Crawlable, fast, accessible.** Server-rendered content, standard anchors, semantic HTML, sitemap + robots, valid structured data that matches visible content.
5. **Original copy.** Summarize facts in original language. Do not copy competitor or official text wholesale. Do not reproduce copyrighted images.
6. **No thin pages (approved policy).** A page exists only if it can answer its intent substantially with verified or honestly-labelled information. Page count is never a goal in itself; accuracy, user usefulness, freshness and original content outrank page count (Phase 2B decision 10).
7. **Field-level verification.** Verification is tracked separately for each field group (price, calories, nutrition, allergens, availability), never as one blanket item-level "verified" status. See the model and freshness policy in `data-sources.md`.

## Approved strategic decisions (Phase 2B, 2026-11-22)

1. One `/locations/` information page only. **No city/state programmatic SEO pages.**
2. Price information must be location-specific, dated, and sourced.
3. Store #111 (1521 Airline Rd, Corpus Christi, TX) is the initial reference store. All five historical price/calorie observations from 2026-10-21 require **re-verification before republication**.
4. **No secret-menu page.**
5. `/deals/` is **guidance-only**. Coupon codes or discounts must never be invented.
6. Deployment and domain purchase remain **deferred**.
7. Item pages are **gated** (see the publishing gate below).
8. Keyword autosuggest counts are **not** search volume, traffic, or demand (see `keyword-map.md`).
9. Competitor research is **not exhaustive** — only the competitor homepage has been directly inspected so far (see `competitor-analysis.md`).

## Site structure

Existing:
- `/` — broad menu guide (browse + search + featured + breakfast section + FAQ).
- `/menu/<category>/` — **seven** category guides (burgers, breakfast, chicken, sides, drinks-shakes, desserts, kids). Desserts and Kids currently show an honest empty state until their items are verified.
- `/menu-prices/` — how pricing works + Whatameal concept + why prices vary; dated, location-specific price tables may be added only after re-verification at the reference store.
- `/nutrition/` — how to compare nutrition + compare tool + how to verify via official sources.
- `/allergens/` — allergen guidance via official tool + in-store verification.
- `/about/`, `/sources-and-methodology/`, `/contact/`, `/privacy/`, `/disclaimer/` — trust pages.

Approved but NOT yet built (labelled PROPOSED in all documents until they exist):
- `/printable-menu/` — this site's own printable menu summary; never presented as an official PDF.
- `/menu/<category>/<item>/` — gated item pages (see below).

Built 2026-12-18:
- `/deals/` — guidance-only deals page, justified by observed competitor offer pages; directs users to official channels and does not invent or promise active offers.

## Item-page publishing gate (approved)

An individual item page may be published only when **all** of the following are verified and recorded per the model in `data-sources.md`:
- Item existence confirmed in the official menu at the reference store (Store #111).
- Price verified, with store + verification date.
- Calories verified.
- Nutrition read from the official "Show Nutrition" dialog (protein and sodium at minimum).
- Allergens read from the same official dialog.
- Availability / limited-time status recorded, with a re-check date under the freshness policy.
- An original description written for this site.

Until an item passes every gate field, it is served by its category page and, where relevant, the nutrition page. No exceptions for page-count reasons.

## Internal linking

- Homepage links to every category, prices, nutrition, allergens.
- Every category page links to sibling categories, prices, nutrition, and homepage.
- Prices page links to categories; nutrition page links to allergens; allergens page links to nutrition and sources.
- When built: `/locations/` links to prices, breakfast and the official locator; `/deals/` links to prices and kids; gated item pages link to their category, nutrition and allergens, with breadcrumbs.
- `/deals/` is linked from the primary navigation, homepage guide links, and footer.
- Anchor text is descriptive (e.g., "See the breakfast menu guide", not "click here").

## Structured data

- `WebSite` on homepage (site identity, no false claims).
- `WebPage` + `BreadcrumbList` on content pages.
- `FAQPage` only on pages where the FAQ is visibly rendered and matches the schema exactly (homepage + category pages where FAQ is shown).
- No `Menu` / `NutritionInformation` / `Offer` schema with invented prices or calories. Do not emit schema for data we do not have.

## Measurement (requires live deployment — not done locally; deployment deferred)

- Submit sitemap in Google Search Console; monitor indexing, queries, and click-through.
- Track: indexed vs submitted URLs, top queries per page, Core Web Vitals, internal-link clicks on search/filter/compare tools.
- Do not report rankings, PageSpeed scores, or Search Console data that were not measured.

## Content review from the SEO Content Writer workflow

- Match the opening to the reader's immediate task. For nutrition, show verified examples and put the comparison tool one jump away. Link each example to its detailed panel and source.
- Use competitor headings to spot questions readers still need answered. Keep original copy and use the official record for the exact item, location or serving size. Repeated third-party figures do not substitute for primary evidence.
- Give each route a descriptive title and a short summary of what readers can do there. Use relevant internal links and check that page anchors and links resolve. Review the generated HTML so the main answer is available on page load.
- Review with the site's existing tools. The archive's search API, exact-keyword quotas, fixed pixel limits and exported article bundles are unnecessary for these Next.js pages. [Google Search Central guidance on helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Google title link guidance](https://developers.google.com/search/docs/appearance/title-link)
