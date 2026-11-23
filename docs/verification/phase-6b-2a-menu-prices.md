# Phase 6B-2A — Store #111 Menu Price Table

- **Phase:** 6B-2A — Build the Store #111 menu price table (APPROVED implementation phase)
- **Date:** November 22, 2026
- **Project:** v1 only — `~/workspace/whataburger-menu-guide/`. v2 was not opened, inspected, or modified.
- **Scope honoured:** `/menu-prices/` only, plus its data builder, table component, and tests. Informational only — no ordering, cart, checkout, or purchase functionality; no new dependencies; nothing paid.

## 1. Files changed

**Created:**
- `lib/menu/price-table.ts` — server-side row builder over the canonical `lib/menu/` model (§2).
- `components/PriceTable.tsx` — client search/filter/sort + accessible table (desktop) and cards (mobile).
- `docs/verification/phase-6b-2a-menu-prices.md` — this report.

**Modified:**
- `app/menu-prices/page.tsx` — rebuilt: new title/meta for the verified table, reference-store disclosure strip near the top, the table section, a new **Freshness & review deadlines** section, and the previous narrative kept where still accurate (why prices vary, Whatameal, how to verify your price) with framing corrected — the page previously said the guide publishes no exact figures, which is no longer true.
- `tests/data.test.ts` — one test added for the price table (§5).

**Not touched:** all other routes, components, data files, and docs.

## 2. Data rules (as implemented in the builder)

- Source of truth is the canonical model only. A row exists **only** for a configuration whose price is field-verified (`isPricePublishable`).
- **Historical and excluded products never appear** — the builder reads active products only; all six historical records are absent (test-enforced).
- **Missing prices are absent, never zero-filled** — e.g. Green Chile Double has no row; the five core shake flavours have Small rows only, because only their Small prices were ever verified. Nothing is interpolated between sizes or configurations.
- **Genuine $0.00 is preserved** — Water appears at $0.00 (Kids and Medium), because the official page genuinely displays $0.00 for it.
- **Configurable products contribute one row per verified configuration** — salads appear per protein configuration, drinks per size; no single "representative" price is invented for any of them. Whatameal prices are not listed (never verified as configurations).
- Every row carries: product name, variant (flavour) name where applicable, the exact configuration label, the exact price, category, limited-time flag, **the full reference-store string** (Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, USA), and the **verification date**. A product whose evidence lacks a date produces no rows (defensive; the Phase 6A validator already requires dated evidence for verified fields).
- Search terms include approved aliases, so "coffee" finds Hot Coffee rows and "orange juice" finds Simply Orange® Juice rows.

## 3. Counts (from the built table)

- **142 verified price rows** in total:
  - Burgers 10 · Breakfast 10 · Chicken 13 · Sides 14 · Drinks & Shakes 95 (Soft Drink family 48 · Tea family 8 · Shakes family 14 · standalone drinks 25)
- **6 limited-time rows** (Sleigh Berry Whatafresher ×2 sizes, White Chocolate Raspberry Shake standalone ×3 sizes, Bacon Blaze Whatachick'n ×1).
- **2 genuine $0.00 rows** (Water — Kids, Medium).
- Desserts and Kids contribute no rows — nothing in those categories has a verified price, and the table does not pretend otherwise.

## 4. Page experience

- Reference-store disclosure strip directly under the introduction, before the table.
- Controls (deliberately few): search by name/alias, category filter, sort by name / price low→high / price high→low. A `role="status"` line always states how many of the 142 verified prices are showing.
- Desktop: a real `<table>` with a descriptive `<caption>` and `scope="col"` headers (Item · Size/configuration · Category · Price · Verified). Mobile: the same filtered rows as cards with the price prominent and the store/date context on every card.
- Item names link to their category pages (individual product pages do not exist yet — no dead links were created).
- Empty results explain *why* an item may be missing (not yet verified — never guessed) and offer a one-click reset.
- Structured data: breadcrumb only. No Offer/price schema was added — this site does not sell anything, and price schema would misrepresent it. No ratings, reviews, or aggregate statistics appear anywhere on the page.
- Freshness section states the policy exactly: core prices reviewed within 90 days, limited-time within 30 days, explicitly described as internal review deadlines, not guarantees.

## 5. Quality assurance results

- **TypeScript** (`npx tsc --noEmit`): **pass, zero errors.**
- **ESLint** (`npm run lint`): **pass, zero errors.**
- **Tests** (`npm test`): **12/12 pass** — including the new price-table test, which asserts: table size > 100 with unique keys; verified inclusion and correct variant/size mapping (Double Meat $7.19; Coca-Cola Classic Medium $2.69; WCR Malt Large $5.49); Water's $0.00 rows present; Green Chile Double absent; no Chocolate Shake Medium/Large rows (unverified prices); all six historical product ids absent; every row carries the #111 store string, a verification date, and a real non-negative price.
- **Production build** (`npm run build`): **pass — 24 routes.**
- **Rendered-page verification:** the production build was served locally and `/menu-prices` inspected — the disclosure strip, freshness wording, table caption and scoped headers, the status line, Water at $0.00, and correct sample prices are all present in the served HTML (the full table is server-rendered, so it is crawlable without JavaScript); Green Chile Double and the historical Bacon Blaze burgers are absent. Filter/search behaviour is client-side over the same row set the tests verify.
- **Screenshots:** not possible in this environment for the local site (same limitation as Phase 6B-1) — verification was by served-HTML inspection; a visual device pass remains advisable before launch.
- One defect was caught and fixed during the phase: the builder's first version failed type-checking because evidence dates are nullable in the schema; rows are now built only from dated evidence (§2).

## 6. Remaining notes

- The table will need its first freshness re-checks on the existing schedule (limited-time rows by ~December 22, 2026; core prices by ~February 20, 2027) — re-verification is a research task, not part of this phase.
- When individual product pages are built (a later phase), row links can point to them instead of category pages without any data change.

## 7. Confirmations

- **v2 was not touched.** No transactional functionality was introduced. No price was invented, estimated, carried over from a historical record, or borrowed from another configuration. No nationwide price claim appears anywhere on the page.

**Phase 6B-2A complete. Awaiting review before the next phase.**
