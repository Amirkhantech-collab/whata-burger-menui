# Limited-Time Items — Holiday 2026 Lineup (research leads)

**Official launch:** 2026-10-20 — Whataburger press release via PRNewswire
(published 2026-10-20T09:00:00-04:00). "Beginning Oct. 20" at participating
locations, limited time. This is launch-day news: none of these four items
exist in `lib/menu-data.ts` yet.

Source: https://www.prnewswire.com/news-releases/whataburger-blazes-into-the-holidays-with-four-limited-time-favorites-302913544.html
QSR coverage: https://www.qsrmagazine.com/news/whataburger-bringing-the-heat-with-holiday-menu/

## The four items (official descriptions from the press release)

**1. Bacon Blaze Jalapeño Double** (returning fan-favorite) — Two fresh,
100% beef patties layered with creamy Jalapeño Ranch, jalapeño cream cheese,
smoky bacon, sliced jalapeños, and real aged cheddar cheese. Jr. size also
available.

**2. Bacon Blaze Chicken** (new) — Same "kick" on premium chicken: guest's
choice of grilled or Whatachick'n® filet on a toasted potato bun.

**3. Sleigh Berry Whatafresher** (new) — Festive refresher with tart
cranberry, juicy citrus, and a hint of cozy holiday warmth. Real cranberry
pieces plus a lightly sweet, creamy soft whip.

**4. White Chocolate Raspberry Shake** (new) — Sweet white chocolate and
tart raspberry flavors in a creamy vanilla shake; "tastes like white
chocolate raspberry cheesecake."

## Press-reported starting prices — do NOT publish as site figures

The press release itself states: Bacon Blaze Jalapeño Double starts at
$9.99; Jr. Bacon Blaze Jalapeño Double and Bacon Blaze Chicken start at
$7.99; Sleigh Berry Whatafresher starts at $3.69; White Chocolate Raspberry
Shake starts at $3.99. "Prices vary by location." Per the site's
no-unverified-figures rule, these stay out of the data entries — capture the
official per-item price via Show Nutrition in the app instead.

## Rotation watch — lead to confirm in-app

The Aug-18 Bacon Wrangler lineup (Double + Chicken) was still orderable
online as of Oct 1, 2026 (Food Republic roundup). With the holiday lineup
starting Oct 20, the Wranglers may rotate off. While in the official menu
app, check whether Bacon Wrangler Double / Chicken still appear — if gone,
flip their `limitedTime` entries to `availability: "No longer available —
verified [date]"` rather than deleting them (expired items are content, not
junk).

## Ready-to-paste entries for `lib/menu-data.ts`

Rules respected: no numeric figures, `verificationStatus` stays
`"awaiting-verification"`, `limitedTime: true`, `sourceUrl` points at the
official press release, `lastChecked: "2026-10-20"`. Add inside the
`MENU_ITEMS` array, then run `npm run build` to verify.

```ts
// Burgers
item({ id: "bacon-blaze-jalapeno-double", slug: "bacon-blaze-jalapeno-double", name: "Bacon Blaze Jalapeño Double", category: "burgers", description: "Two fresh 100% beef patties with creamy Jalapeño Ranch, jalapeño cream cheese, smoky bacon, sliced jalapeños, and real aged cheddar cheese. Jr. size also available.", availability: "Limited time — verify availability.", limitedTime: true, sourceUrl: "https://www.prnewswire.com/news-releases/whataburger-blazes-into-the-holidays-with-four-limited-time-favorites-302913544.html", lastChecked: "2026-10-20" }),
// Chicken
item({ id: "bacon-blaze-chicken", slug: "bacon-blaze-chicken", name: "Bacon Blaze Chicken", category: "chicken", description: "Choice of grilled or Whatachick'n filet on a toasted potato bun with the Bacon Blaze jalapeño kick.", availability: "Limited time — verify availability.", limitedTime: true, sourceUrl: "https://www.prnewswire.com/news-releases/whataburger-blazes-into-the-holidays-with-four-limited-time-favorites-302913544.html", lastChecked: "2026-10-20" }),
// Drinks
item({ id: "sleigh-berry-whatafresher", slug: "sleigh-berry-whatafresher", name: "Sleigh Berry Whatafresher", category: "drinks-shakes", description: "Festive refresher with tart cranberry, juicy citrus, real cranberry pieces, and a lightly sweet creamy soft whip.", availability: "Limited time — verify availability.", limitedTime: true, sourceUrl: "https://www.prnewswire.com/news-releases/whataburger-blazes-into-the-holidays-with-four-limited-time-favorites-302913544.html", lastChecked: "2026-10-20" }),
item({ id: "white-chocolate-raspberry-shake", slug: "white-chocolate-raspberry-shake", name: "White Chocolate Raspberry Shake", category: "drinks-shakes", description: "Sweet white chocolate and tart raspberry flavors in a creamy vanilla shake — tastes like white chocolate raspberry cheesecake.", availability: "Limited time — verify availability.", limitedTime: true, sourceUrl: "https://www.prnewswire.com/news-releases/whataburger-blazes-into-the-holidays-with-four-limited-time-favorites-302913544.html", lastChecked: "2026-10-20" }),
```

## Suggested next step

Fold these four into the next in-app verification pass: search each name,
record the exact official item name (watch for "Bacon Blaze" vs "Bacon
Blaze Jalapeño"), size variants, price, calories, allergens, and ingredients
via Show Nutrition, then flip confirmed fields to verified. Confirm the
Bacon Wrangler items' status at the same time.

## In-app verification — 2026-10-21 (read-only, logged-out guest browser)

All four holiday items are **live and orderable** in the official menu app.
Location used: Whataburger #111 — "Airline & S Padre Island", 1521 Airline
Rd, Corpus Christi, TX 78412. **All figures below are location-scoped to
#111, not nationwide.** Show Nutrition dialogs were NOT opened, so
protein/sodium/allergens/ingredients remain uncaptured; price and the
calorie figure shown on each item page are observed, not full-verified.

| Item | Exact app name | Price (#111) | Calories (item page) | Size/variant | Notes |
|---|---|---|---|---|---|
| Bacon Blaze Jalapeño Double | Bacon Blaze Jalapeño Double | $10.29 | 1080 Cal | "Double Only" (also as Whatameal® w/ medium fries + medium drink) | Press release said "starts at $9.99" — app price is $0.30 higher at this location |
| Bacon Blaze Chicken | **Bacon Blaze Whatachick'n** | $7.99 | 765 Cal | "Sandwich" (also as Whatameal®) | App name differs from press release's "Bacon Blaze Chicken" — use the app's name in the data entry |
| Sleigh Berry Whatafresher | Sleigh Berry Whatafresher® | $3.69 | 295 Cal | 16 oz (base 175 + cranberries 0 + soft whip 120) | Matches press starting price |
| White Chocolate Raspberry Shake | White Chocolate Raspberry Shake | $4.79 | 560 Cal | Medium — 20 oz; also offered as **White Chocolate Raspberry Malt** ($4.79, 570 Cal) | Press release said "starts at $3.99" — app price is $0.80 higher at this location |

**Jr. finding — answers the open entry-vs-fold question:** "Bacon Blaze
Jalapeño Double Jr." appears as a **separate menu entry** in the Jr. Meals
category ($7.99, 640 Cal; also as Jr. Whatameal® with small fries + small
drink). It is NOT a size/variant on the Double's item page. Recommendation:
its own entry — the app's structure already treats it that way.

**Bacon Wrangler rotation — resolved at #111:** Bacon Wrangler Double and
Bacon Wrangler Chicken do **not** appear anywhere in the app (every item in
Limited & All-Time Favorites, Burgers, Chicken, Jr. Meals, and Drinks &
Shakes was browsed; the app has no keyword search). They appear rotated off
at this location as of 2026-10-21. Per standing rule: when the Wrangler
entries are added to `lib/menu-data.ts`, mark them `availability: "No
longer available — verified 2026-10-21 (Whataburger #111)"` rather than
deleting them — one location's menu is not proof of nationwide removal.

**Homepage corroboration:** whataburger.com's homepage carries a "HERE FOR
A LIMITED TIME — BACON BLAZE JALAPEÑO" hero promo with an Order Now button,
consistent with the Oct 20 launch.
