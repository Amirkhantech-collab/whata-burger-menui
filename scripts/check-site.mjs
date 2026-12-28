#!/usr/bin/env node
/**
 * Site integrity check (Phase 6B-5).
 *
 * Usage: npm run check:site -- [baseUrl]
 *   baseUrl defaults to http://localhost:3000 (serve the production build
 *   first, or pass the deployed origin after launch).
 *
 * Verifies: robots.txt serves and references the sitemap; every sitemap
 * URL returns 200 with a self-referencing canonical; an invalid menu URL
 * returns a genuine 404. Exits 1 on any failure. Makes no changes.
 */
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
let failures = 0;
const fail = (m) => { console.log(`FAIL  ${m}`); failures++; };
const pass = (m) => console.log(`PASS  ${m}`);

const robots = await fetch(`${base}/robots.txt`);
if (robots.status !== 200) fail(`robots.txt returned ${robots.status}`);
else {
  const text = await robots.text();
  if (text.includes("/sitemap.xml")) pass("robots.txt serves and references the sitemap.");
  else fail("robots.txt does not reference the sitemap.");
}

const sm = await fetch(`${base}/sitemap.xml`);
if (sm.status !== 200) fail(`sitemap.xml returned ${sm.status}`);
else {
  const xml = await sm.text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  console.log(`Sitemap lists ${locs.length} URLs.`);
  if (locs.length === 0 || new Set(locs).size !== locs.length) fail("Empty or duplicate sitemap entries");
  const titles = new Set();
  const deployed = base.startsWith("https://");
  if (deployed && locs.some(loc => new URL(loc).origin !== new URL(base).origin)) fail("Sitemap domain differs from the deployed site");
  const links = new Set(locs.map(loc => new URL(loc).pathname.replace(/\/$/, "")));
  let bad = 0;
  for (const loc of locs) {
    const path = loc.replace(/^https?:\/\/[^/]+/, "") || "/";
    const res = await fetch(base + path);
    const body = await res.text();
    const canonical = body.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    const title = body.match(/<title>([^<]+)<\/title>/)?.[1];
    if (deployed && (/noindex/i.test(res.headers.get("x-robots-tag") || "") || /<meta name="robots" content="[^"]*noindex/i.test(body))) fail(`${path} indexing disabled`);
    if (!title || titles.has(title)) fail(`${path} missing or duplicate page title`);
    titles.add(title);
    if ((body.match(/<h1\b/g) ?? []).length !== 1 || !body.includes('name="description"') || !body.includes('property="og:image"')) fail(`${path} incomplete SEO`);
    if (/bis_skin_checked|bis_register|__processed_/.test(body)) fail(`${path} injected attributes in HTML`);
    for (const [, href] of body.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) {
      if (!links.has(href.replace(/\/$/, ""))) fail(`${path} unexpected internal link to ${href}`);
    }
    if (res.status !== 200) { fail(`${path} returned ${res.status}`); bad++; }
    // Compare with trailing slashes normalized: the homepage canonical is
    // the bare origin while its sitemap <loc> carries a trailing slash —
    // the same URL, spelled two standard ways.
    else if (!canonical || canonical.replace(/\/$/, "") !== loc.replace(/\/$/, "")) { fail(`${path} canonical mismatch: ${canonical ?? "none"}`); bad++; }
  }
  if (bad === 0) pass("Every sitemap URL returns 200 with a self-referencing canonical.");
}

const invalid = await fetch(`${base}/menu/burgers/this-product-does-not-exist`);
if (invalid.status === 404) pass("Invalid product URL returns a genuine 404.");
else fail(`Invalid product URL returned ${invalid.status}, expected 404`);

console.log(failures === 0 ? "\nAll site checks passed." : `\n${failures} site check(s) FAILED.`);
process.exit(failures === 0 ? 0 : 1);
