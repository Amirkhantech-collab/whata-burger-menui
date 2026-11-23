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
  let bad = 0;
  for (const loc of locs) {
    const path = loc.replace(/^https?:\/\/[^/]+/, "") || "/";
    const res = await fetch(base + path);
    const body = await res.text();
    const canonical = body.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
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
