#!/usr/bin/env node
/**
 * Environment-configuration validation (Phase 6B-5).
 *
 * Usage: npm run check:env
 *
 * Local only, no network, never prints values that look like secrets.
 * Checks:
 *  - NEXT_PUBLIC_SITE_URL, if set, is a valid https URL with no trailing
 *    slash (an unset value is a WARNING: the placeholder fallback in
 *    lib/site.ts will be used, which must never reach production).
 *  - NEXT_PUBLIC_CONTACT_EMAIL, if set, looks like an email address.
 *  - .env.example exists and documents only the two public variables.
 *  - .gitignore ignores .env files (with the .env.example exception).
 * Exits 1 on failures; warnings do not fail the run.
 */
import { readFileSync, existsSync } from "node:fs";

import nextEnv from "@next/env";
nextEnv.loadEnvConfig(process.cwd(), false);

let failures = 0;
let warnings = 0;
const fail = (m) => { console.log(`FAIL  ${m}`); failures++; };
const warn = (m) => { console.log(`WARN  ${m}`); warnings++; };
const pass = (m) => console.log(`PASS  ${m}`);

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
if (siteUrl === undefined) {
  warn("NEXT_PUBLIC_SITE_URL is not set — the placeholder fallback (whataburger-menu-guide.example.com) will be used. Set it before deploying.");
} else {
  try {
    const u = new URL(siteUrl);
    if (u.protocol !== "https:") fail("NEXT_PUBLIC_SITE_URL must use https:// in production.");
    else if (siteUrl !== u.origin) fail("Use just the HTTPS origin, without a path or trailing slash.");
    else if (/(^|\.)example\.com$/i.test(u.hostname)) warn("Replace the example domain before deployment.");
    else pass("NEXT_PUBLIC_SITE_URL is a valid https URL with no trailing slash.");
  } catch {
    fail("NEXT_PUBLIC_SITE_URL is not a valid URL.");
  }
}

const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
if (email === undefined) {
  warn("NEXT_PUBLIC_CONTACT_EMAIL is not set — the draft email form will remain hidden.");
} else if (/^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)) {
  if (/@example\.com$/i.test(email)) warn("Replace the example inbox before deployment.");
  else pass("NEXT_PUBLIC_CONTACT_EMAIL looks like an email address.");
} else {
  fail("NEXT_PUBLIC_CONTACT_EMAIL does not look like an email address.");
}

if (!existsSync(".env.example")) {
  fail(".env.example is missing.");
} else {
  const example = readFileSync(".env.example", "utf8");
  const assigned = [...example.matchAll(/^([A-Z0-9_]+)=/gm)].map((m) => m[1]);
  const unexpected = assigned.filter((k) => !["NEXT_PUBLIC_SITE_URL"].includes(k));
  if (unexpected.length === 0) pass(".env.example assigns only documented public variables.");
  else fail(`.env.example assigns unexpected variables: ${unexpected.join(", ")}`);
}

if (!existsSync(".gitignore")) {
  fail(".gitignore is missing.");
} else {
  const gi = readFileSync(".gitignore", "utf8");
  if (/^\.env\*/m.test(gi) && gi.includes("!.env.example")) pass(".gitignore ignores .env* with the .env.example exception.");
  else fail(".gitignore does not fully cover .env files.");
}

console.log(`\n${failures} failure(s), ${warnings} warning(s).`);
process.exit(failures === 0 ? 0 : 1);
