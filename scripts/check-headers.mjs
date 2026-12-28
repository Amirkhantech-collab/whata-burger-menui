#!/usr/bin/env node
/**
 * Security-header verification (Phase 6B-5).
 *
 * Usage: npm run check:headers -- [baseUrl]
 *   baseUrl defaults to http://localhost:3000 (serve the production build
 *   first: npm run build && npm run start).
 *
 * Checks the homepage and one product page for the headers configured in
 * next.config.ts, the absence of X-Powered-By, and reports (does not fail
 * on) the deliberate absence of HSTS before deployment. Exits 1 on any
 * failure. Makes no changes.
 */
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const paths = ["/", "/menu/burgers/whataburger-patty-melt"];
let failures = 0;

function expect(cond, label) {
  console.log(`${cond ? "PASS" : "FAIL"}  ${label}`);
  if (!cond) failures++;
}

for (const p of paths) {
  const res = await fetch(base + p);
  const h = res.headers;
  console.log(`\n== ${p} (HTTP ${res.status}) ==`);
  expect(res.status === 200, "Page responds successfully");
  const csp = h.get("content-security-policy") ?? "";
  expect(!csp.includes("unsafe-eval"), "Production scripts cannot use eval");
  expect(csp.includes("frame-ancestors 'none'"), "CSP frame-ancestors 'none'");
  expect(csp.includes("object-src 'none'"), "CSP object-src 'none'");
  expect(csp.includes("default-src 'self'"), "CSP default-src 'self'");
  expect(h.get("x-content-type-options") === "nosniff", "X-Content-Type-Options: nosniff");
  expect(h.get("x-frame-options") === "DENY", "X-Frame-Options: DENY");
  expect(!!h.get("referrer-policy"), "Referrer-Policy present");
  expect(!!h.get("permissions-policy"), "Permissions-Policy present");
  expect(h.get("x-powered-by") === null, "X-Powered-By absent");
  if (h.get("strict-transport-security") === null) {
    console.log("INFO  Strict-Transport-Security absent — expected before deployment; add it on the HTTPS production domain (docs/security/security-headers.md).");
  }
}
console.log(failures === 0 ? "\nAll header checks passed." : `\n${failures} header check(s) FAILED.`);
process.exit(failures === 0 ? 0 : 1);
