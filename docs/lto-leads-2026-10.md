# Limited-Time Items — Research Leads (2026-10-18)

Checked 2026-10-18 in web search (news vertical). None of these items exist in
`lib/menu-data.ts` yet (42 items, only `chicken-fajita-taco` flagged limitedTime).

## Press-release-backed (strong enough to add as awaiting-verification entries)

**1. Bacon Wrangler Double** — back Aug 18, 2026 for a limited time at
participating locations, per Whataburger press release via QSR Web (Aug 11,
2026). Two 100% beef patties, American + Monterey Jack, bacon, crispy onion
strings, pickles, smoky chipotle aioli, toasted bun. Junior size also exists.
Press release said "starts at $9.99, prices vary by location" — do NOT publish
as a price; capture the official per-item price via Show Nutrition instead.
One naming wrinkle: a third-party October 2026 price table lists "Bacon
Steakhouse Double — about $9.99". Verify the exact official item name in-app.
Source: https://www.qsrweb.com/news/whataburger-brings-back-bacon-wrangler-adds-chicken-option/

**2. Bacon Wrangler Chicken** — new Aug 18, 2026, same press release. Same
toppings + Monterey Jack on a Whatachick'n, spicy chicken, or grilled chicken
filet. "Starts at $7.99, prices vary by location."
Source: https://www.qsrweb.com/news/whataburger-brings-back-bacon-wrangler-adds-chicken-option/
Still available to order online as of Oct 1, 2026 (Food Republic roundup):
https://www.foodrepublic.com/2278743/best-fast-food-burgers-added-menus-2026/

**3. Hot Honey Crisp Whatachick'n Sandwich** — launched June 2, 2026 per press
release (QSR Web, May 22, 2026). Hand-breaded crispy Whatachick'n filet, creamy
red pepper cheddar cheese spread, hot honey made with chili crisp, potato bun.
Still listed on October 2026 third-party trackers ($7.99 sandwich / $10.99
Whatameal — third-party figures, do not publish).
Source: https://www.qsrweb.com/companies/whataburger/media/
Product detail: https://www.brandeating.com/2026/05/whataburger-new-hot-honey-crisp-whatachick-n-sandwich.html

## Weaker leads (do NOT add as entries until confirmed in-app)

- **Hatch Green Chile Bacon Burger** — a third-party tracker (updated Oct 10,
  2026) calls it the "newest limited time item on the board" at $13.49, but
  Whataburger's own stories about Hatch items are from 2020–2021. Unverified;
  check whether it appears in the live menu app during the Monday sprint.
  Tracker: https://whataburgermenunearme.us/specials/
- **"More for $4" value platform** — new Aug 18, 2026 per press release via QSR
  Web: "four of its popular menu items for $4 each." The four items are not
  established from the search snippet — identify them in the official app
  before adding anything. This supersedes the January 2026 Whatadeal
  ($3/$4/$5 + $2.49 upgrade) reporting; treat Whatadeal as stale.

## Expired — do not chase

- Chili Cheese Burger (deal tracker: "expired / archived offer")
- Whatacatch Sandwich/Platter (ran through Apr 6, 2026)
- Strawberry Hibiscus Whatafresher (launched March 2026, limited time)
- 76th-anniversary app deals (August 2026)

## Ready-to-paste entries for `lib/menu-data.ts`

Rules respected: no numeric figures, `verificationStatus` stays
`"awaiting-verification"`, `limitedTime: true`, sourceUrl points at the
press-release-derived article, `lastChecked: "2026-10-18"`. Add inside the
`MENU_ITEMS` array, then run `npm run build` to verify.

```ts
// Burgers
item({ id: "bacon-wrangler-double", slug: "bacon-wrangler-double", name: "Bacon Wrangler Double", category: "burgers", description: "Two 100% beef patties with American and Monterey Jack cheeses, bacon, crispy onion strings, pickles, and smoky chipotle aioli on a toasted bun.", availability: "Limited time — verify availability.", limitedTime: true, sourceUrl: "https://www.qsrweb.com/news/whataburger-brings-back-bacon-wrangler-adds-chicken-option/", lastChecked: "2026-10-18" }),
// Chicken
item({ id: "bacon-wrangler-chicken", slug: "bacon-wrangler-chicken", name: "Bacon Wrangler Chicken", category: "chicken", description: "Choice of Whatachick'n, spicy chicken, or grilled chicken filet with Monterey Jack cheese, bacon, crispy onion strings, pickles, and smoky chipotle aioli.", availability: "Limited time — verify availability.", limitedTime: true, sourceUrl: "https://www.qsrweb.com/news/whataburger-brings-back-bacon-wrangler-adds-chicken-option/", lastChecked: "2026-10-18" }),
item({ id: "hot-honey-crisp-whatachickn", slug: "hot-honey-crisp-whatachickn", name: "Hot Honey Crisp Whatachick'n Sandwich", category: "chicken", description: "Hand-breaded, crispy-fried Whatachick'n filet with creamy red pepper cheddar cheese spread and hot honey made with chili crisp on a potato bun.", availability: "Limited time — verify availability.", limitedTime: true, sourceUrl: "https://www.brandeating.com/2026/05/whataburger-new-hot-honey-crisp-whatachick-n-sandwich.html", lastChecked: "2026-10-18" }),
```

## Suggested next step

Fold these into the Monday sprint: while you're in the official menu app,
search for the three names above (plus "Hatch Green Chile" and the $4 value
items), record the exact official names/prices/nutrition via Show Nutrition,
and flip any confirmed entry's fields to verified per the sprint template.
