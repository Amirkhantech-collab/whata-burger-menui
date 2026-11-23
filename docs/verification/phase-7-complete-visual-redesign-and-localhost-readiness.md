# Phase 7 — Complete Visual Redesign, Image Integration, Bug Fixes & Local Network Readiness

**Project:** Whataburger Menu Guide (v1 only)
**Date:** November 23, 2026
**Baseline:** known-good commit `7c99673` (clean tree) before work began. Phase commits: `814c275` (issues A–C), `f0682b1` (redesign + imagery). Nothing deployed; no domain/hosting changes; v2 never inspected.

## 1. Issue A — CSP blocks eval() in development — FIXED

**Root cause.** The Phase 6B-5 Content-Security-Policy (`next.config.ts`, applied to every response) sets `script-src 'self' 'unsafe-inline'` with no `'unsafe-eval'`. React's development build and Turbopack's dev tooling evaluate code at runtime, so the browser blocks them and React reports *"eval() is not supported in this environment"*. The directive responsible is `script-src` in the single CSP header from `next.config.ts`.

**Fix.** The policy is now built conditionally: when the config is loaded by `next dev` (`NODE_ENV=development`), script-src becomes `'self' 'unsafe-inline' 'unsafe-eval'`; in every other context the policy is byte-identical to 6B-5. All other directives and headers are unchanged in both modes.

**Verified on served responses (not assumed):**
- Development (`npm run dev`, port 3140): served CSP contains `script-src 'self' 'unsafe-inline' 'unsafe-eval'`.
- Production (`npm run build` + `next start`): served CSP is the original policy with **no** `'unsafe-eval'`; `npm run check:headers` passes in full.
- A regression assertion was added to the existing security test: the non-development config must not contain `'unsafe-eval'`. `docs/security/security-headers.md` documents the exception and warns never to deploy with `NODE_ENV=development`.

**Dev vs production CSP (the only difference):**

| | Development | Production |
|---|---|---|
| script-src | `'self' 'unsafe-inline' 'unsafe-eval'` | `'self' 'unsafe-inline'` |
| All other directives | identical | identical |

## 2. Issue B — React hydration mismatch — INVESTIGATED: browser extension, not the application

**Findings.**
1. **Code audit:** a full search of `app/`, `components/`, and `lib/` finds **no** `Date.now()`, `Math.random()`, `typeof window` rendering branches, locale-dependent date formatting, or unstable server/client data anywhere in the rendering path. All pages are statically prerendered from the same data the client hydrates against.
2. **Server-output evidence:** the raw HTML served by both the development and production servers was scanned for `bis_skin_checked`, `bis_register`, and `__processed_` across the homepage, a product page, and the menu hub — **zero occurrences in every case**. The server never emits these attributes, so they cannot be an application mismatch.
3. **Attribution:** the `bis_` prefix is Bitdefender's; its browser extension (anti-tracker/protection) stamps `bis_skin_checked="1"`, `bis_register="..."`, and `__processed_...="true"` onto page elements after the HTML arrives but before React hydrates, and React then reports the difference at whatever component contains the stamped element — which is why the warnings pointed at the layout, homepage sections, SearchBox, MenuCard, and Footer indiscriminately.

**Action taken:** no application components were changed (they are correct), and `suppressHydrationWarning` was **not** used anywhere. The owner-facing troubleshooting procedure (test in an InPrivate window with extensions disabled; optionally exclude `localhost` in the extension) is in `docs/operations/localhost-and-network-guide.md` §4 and §2 of this report's summary. A clean-browser test on the owner's machine remains the one confirmation only the owner can run; the server-side evidence above is conclusive about the application's own output.

## 3. Issue C — Localhost & local-network access — DONE

- `npm run dev` works on `localhost:3000` as before (Turbopack setup untouched).
- **Binding fact (from the bundled Next.js 16 CLI docs, verified live):** `next dev` already defaults to hostname `0.0.0.0` — the running server printed a `Network:` URL and its listening socket was `*:3140` / `0.0.0.0:3141`. An explicit script was added anyway for clarity: **`npm run dev:network`** (`next dev -H 0.0.0.0`), tested live (socket `0.0.0.0:3141`, homepage and price page 200).
- New guide: `docs/operations/localhost-and-network-guide.md` — localhost steps, finding the Windows IPv4 via `ipconfig`, opening `http://COMPUTER-IP:3000` from another device on the same Wi-Fi, the Windows Firewall per-app Private-network permission (with the explicit instruction **not** to disable the firewall), port-forwarding/tunnel warnings, and troubleshooting (including both console issues above). `README-LOCALHOST.md` gained a short network section pointing to it.
- **Honest limit:** same-machine requests to this sandbox's LAN address are blocked by the sandbox network itself, so the end-to-end phone-to-Windows test can only be run on the owner's network; binding was proven at the socket level here.

## 4. Homepage redesign

- **Photographic hero:** full-bleed AI-generated burger photograph (`hero-burger.jpg`, dark slate, steam, copy space) with a dark gradient overlay, the independence badge, the existing H1 and supporting text in white, the menu search in a raised white card, and two CTAs (full menu / verified prices). The reference-store disclosure strip follows immediately below, unchanged in content. The hero is labelled an illustration in the visible page text and in its alt text.
- **Category cards** now carry photography (5 imaged categories; Desserts and Kids keep honest text cards — they have no verified items).
- **Featured items** use the upgraded MenuCard (below).
- **Breakfast section** rebuilt as a photo-plus-content panel (same copy and facts, image on one side, "at a glance" list retained).
- **New "How menu information is verified here" section:** three steps (read at the official source → recorded field by field → withheld when unverified) summarizing the existing methodology, linked to Sources & Methodology.
- Price-overview, nutrition, ordering-guidance, FAQ, and disclaimer sections retained with consistent styling. FAQ content and all JSON-LD are unchanged.

## 5. Product images

20 AI-generated illustrative photographs were created for this guide (no official or competitor imagery, no logos/branding/text in any frame; two spot-checked visually, all inventoried). They were resized to 1200 px and recompressed (68–199 KB each), are self-hosted in `public/images/`, and are served through Next.js image optimization (verified: the optimizer returns a 78 KB variant of the 107 KB hero). Mapping lives in `lib/menu/images.ts`; full inventory in `docs/verification/product-image-inventory.md`.

- **14 products** have images on their menu cards and product pages (classic burger, Double Meat, Bacon & Cheese, Patty Melt, Breakfast on a Bun, Honey Butter Chicken Biscuit, Taquito, Chicken Strips, WhataWings, Fries, Onion Rings, Garden Salad, Craft Lemonade, Iced Coffee), plus the Shakes family artwork and 5 category images.
- Every image is disclosed as illustrative: alt text begins "Illustrative photograph…", product pages carry the caption *"Illustrative photo (AI-generated for this guide) — not an official Whataburger product photograph."*, and cards carry the same disclosure in their footer line.
- **35 products deliberately have no image** (packaged/branded drinks that can't be depicted without brand packaging; near-identical variants where reuse would mislead) — the inventory doc records the reasoning. Their cards keep the typographic tile.
- A new regression test ("site imagery integrity") asserts every mapped file exists, has illustrative alt text and declared dimensions, and that every mapping key is a real product/family id.

## 6. Price page redesign (`/menu-prices/`)

- Controls moved into a clean card with visible labels (Search / Category / Sort) and a **Reset filters** button that appears whenever any control differs from default; the empty state and its clear button are unchanged in behavior.
- Results are now **grouped into one professional table per category** (category heading + verified-count), each with a dark-orange header row, zebra striping, hover highlighting, right-aligned tabular prices, exact configuration labels, and verification dates. Sorting applies within groups; search and category filtering behave exactly as before (same row terms and aliases).
- Mobile keeps cards, now grouped under the same category headings with the price prominent.
- **Data integrity re-verified on the served page: 284 price cells = 142 desktop + 142 mobile rows** — all 142 verified rows present, Store #111 disclosure intact, no price schema added. (Sticky headings were considered and deliberately not used: with grouped tables each heading sits directly above its rows.)

## 7. Other pages

- **Menu hub:** category cards upgraded to the same photographic cards as the homepage.
- **Category pages:** photographic banner (imaged categories) above the H1; all content, disclosures, and the drinks experience unchanged.
- **Product pages:** illustrative photo with caption under the disclosure strip; related items, tables, and panels unchanged.
- **Header/Footer/SearchBox/CompareTool/DrinksExperience:** verified consistent with the refreshed system; no changes were needed beyond what the shared components carry. No routes, titles, descriptions, canonicals, or structured data changed anywhere.

## 8. Accessibility & responsive checks

- Post-redesign crawl of all 66 sitemap pages: **exactly one H1 per page, zero heading-order skips** (the new price-group headings are H2 under the page H1), all form controls labelled (visible labels now, previously sr-only on the price page), focus indicators unchanged (global `:focus-visible` rule), images all carry meaningful alt text with dimensions declared (no layout shift), zebra/hover states never carry meaning alone.
- Contrast: white on the new orange-700 table header = 5.18:1 (passes AA); hero text sits on a ≥60%-black gradient over a dark photograph with the badge using amber-200 on translucent black.
- **Stated limitation (unchanged from earlier phases):** this environment has no browser that can reach the local server, so no screenshot/device visual pass was possible; verification is by served-HTML inspection, the responsive class system, and the automated checks above. A device pass on the owner's Windows machine (now easy via §3) remains advisable.

## 9. Performance findings

Laboratory payload measurements (served HTML, local): homepage 91,243 → **116,049** bytes (hero + image markup/srcsets), menu hub 48,013 → 57,441, a category page 61,378 → 68,678, product page 48,444 → 51,152, price page 243,124 → 244,187, drinks page 485,827 → 491,436. Images are lazy-loaded except the hero and category/product lead images (`priority`), use responsive `sizes`, and are optimizer-compressed per request. No new dependencies were added. No Core Web Vitals are claimed (no valid field tool here).

## 10. SEO regression results

Full crawl of the production build: sitemap still **66 URLs**, all 200 with self-referencing canonicals; **zero** noindex, duplicate titles/descriptions unchanged (no metadata was edited), exactly one H1 per page, zero heading skips, zero broken internal links (check:site passes), structured data untouched and still matching visible content. No URLs added or removed; images are not submitted to the sitemap and no image-SEO claims are made.

## 11. Security regression results

- Production CSP verified free of `'unsafe-eval'` on the served response and from the extracted ZIP copy; `check:headers` 16/16 PASS; all 6B-5 headers intact.
- `check:env`: 0 failures (2 expected placeholder warnings). No secrets anywhere in the project or the ZIP (only `.env.example`). No new dependencies; the JSON-LD escaping hardening from 6B-5 is untouched.

## 12. Complete test & build results

- `npx tsc --noEmit` — zero errors.
- `npm run lint` — **zero errors.** Disclosure: lint initially reported 2 errors in `tests/data.test.ts` (`require()` imports from the 6B-2C review test). Verified present on the untouched baseline commit too — a pre-existing issue earlier phase reports (including 6B-6) incorrectly described as clean. Fixed in this phase by converting them to static imports; behavior identical, all assertions unchanged.
- `npm test` — **19/19 pass** (18 prior + the new imagery-integrity test).
- `npm run build` — **78 static pages** + proxy.
- `check:headers` PASS · `check:env` 0 failures · `check:site` all PASS (66 URLs + genuine-404 probe) · `check:freshness` all tiers OK (LTO Dec 22, 2026 · core prices Feb 20, 2027 · nutrition May 21, 2027).
- Development server: homepage and price page 200, dev CSP correct, hero present; `dev:network` binding proven at the socket.

## 13. Final ZIP

`~/workspace/whataburger-menu-guide-final.zip` — **≈3.0 MB, 168 entries**: complete source, all 20 images, docs (including the new guide, inventory, and this report), configs, lockfile, `.env.example`, README + localhost/network instructions. Excludes `node_modules`, `.next`, `.git`, caches, logs, and any real `.env` (only `.env.example` is present). **Verified from a fresh extraction:** `npm ci` succeeded, tests 19/19, production build 78 pages, server returned 200 for `/`, `/menu-prices`, and the hero image, with a production CSP containing no `'unsafe-eval'`. The original project is untouched by the packaging (git tree clean).

## 14. Remaining limitations & owner actions

1. Confirm the hydration warning is gone in a clean InPrivate window (Bitdefender extension) — 2 minutes on the owner's machine; the application side is proven clean.
2. Run the phone-on-Wi-Fi test from the new guide; allow Node.js on Private networks if Windows Firewall prompts.
3. A visual device pass (phone/tablet/desktop widths) remains the one check this environment cannot perform.
4. `npm audit` is still blocked by this sandbox's registry policy — run it once on the Windows machine (1 minute; commands in the runbook).
5. Freshness deadlines unchanged: limited-time prices by **December 22, 2026**.

**Phase 7 complete. Stopping for ChatGPT's review — no further changes until then.**
