#!/usr/bin/env node
/**
 * Menu-data freshness report (Phase 6B-5).
 *
 * Usage: npm run check:freshness
 *
 * Compiles the data layer with the project's test tsconfig, then reports
 * the earliest review deadline per tier against the approved policy:
 *   limited-time prices 30 days · core prices 90 days · nutrition 180 days
 * (review deadlines, not accuracy guarantees). Exits 1 if any tier is
 * OVERDUE. Read-only: it never modifies canonical data.
 */
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
execFileSync(process.execPath, [require.resolve("typescript/bin/tsc"), "-p", "tsconfig.test.json"], { stdio: "inherit" });
const { ALL_PRODUCTS } = require("../.test-build/lib/menu/index.js");

const DAY = 86400000;
const today = new Date();
today.setUTCHours(0, 0, 0, 0);

function datesOf(p) {
  const out = [];
  if (p.evidence?.verifiedOn) out.push(p.evidence.verifiedOn);
  for (const v of p.variants ?? []) for (const c of v.configurations ?? []) if (c.evidence?.verifiedOn) out.push(c.evidence.verifiedOn);
  for (const c of p.configurations ?? []) if (c.evidence?.verifiedOn) out.push(c.evidence.verifiedOn);
  return out;
}

function tier(name, products, days) {
  const all = products.flatMap(datesOf).sort();
  if (all.length === 0) { console.log(`${name}: no dated evidence found — INVESTIGATE`); return 1; }
  const earliest = new Date(`${all[0]}T00:00:00Z`);
  const deadline = new Date(earliest.getTime() + days * DAY);
  const remaining = Math.round((deadline - today) / DAY);
  const status = remaining < 0 ? "OVERDUE" : remaining <= 14 ? "DUE SOON" : "OK";
  console.log(`${name}: earliest evidence ${all[0]} · review deadline ${deadline.toISOString().slice(0, 10)} · ${remaining} day(s) remaining · ${status}`);
  return remaining < 0 ? 1 : 0;
}

const active = ALL_PRODUCTS.filter((p) => p.listingStatus === "current" || p.listingStatus === "unverified");
const lto = active.filter((p) => p.limitedTime);
let failures = 0;
failures += tier("Limited-time prices (30d) ", lto, 30);
failures += tier("Core prices (90d)         ", active, 90);
failures += tier("Nutrition/allergens (180d)", active, 180);
console.log(failures === 0 ? "\nNo tier is overdue." : "\nAt least one tier is OVERDUE — schedule a re-verification pass (see docs/maintenance/website-maintenance-plan.md).");
process.exit(failures === 0 ? 0 : 1);
