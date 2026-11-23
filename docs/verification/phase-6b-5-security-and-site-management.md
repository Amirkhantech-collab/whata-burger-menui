# Phase 6B-5 — Security Hardening & Website Management System

**Project:** Whataburger Menu Guide (v1 only — `~/workspace/whataburger-menu-guide/`)
**Phase:** 6B-5
**Date:** November 23, 2026
**Reference store:** Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, USA

> **Outcome in one line:** the site's real security gap was that its production responses carried **no security headers at all** — a full header set, tailored to this exact application, is now configured and verified. The audit also found the project had **no version control**; a local git repository now protects it. A complete, zero-cost maintenance system (four runnable checks + six documents) is in place. **No actual exploitable vulnerability was found** — the findings below distinguish confirmed issues, hardening, and the one thing that still cannot be verified (dependency vulnerabilities, §5). Nothing was deployed; no hosting or domain was touched.

---

## 1–2. Security audit findings and actual vulnerabilities

**Confirmed issues (fixed):**
1. **No HTTP security headers** on production responses — no CSP, no MIME-sniffing protection, no frame protection, no referrer policy (measured on the served build before changes; only cache/ETag headers and, since 6B-4, no `X-Powered-By`). → Fixed (§3, §7).
2. **No version control** — the entire project (code, canonical data, evidence docs) existed as loose files with no history, rollback, or backup. → Fixed (§3).

**Hardening applied (not vulnerabilities, cheap insurance):**
3. The single `dangerouslySetInnerHTML` (JSON-LD emitter, first-party data only, no user input exists on this site) now escapes `<` as `\u003c`, so no data string can ever terminate the script element.

**Checked and found clean (evidence in `docs/security/security-audit.md`):** no secrets or credential-shaped values anywhere in the codebase; the only env vars are the two public-by-design values; `.env.example` holds placeholders only; `.gitignore` covers `.env*`; no API routes, no server actions, no uploads, no user input reaching a server (nothing to inject into); no open redirects (the proxy rewrites only to a fixed internal path); production source maps not enabled; error surface is the generic 404.

**Assessed and deliberately not done:** HSTS (deployment-day only, per the brief — the exact step is documented and a regression test asserts its current absence so it can't be enabled or forgotten silently); dependency updates (§5).

## 3. Fixes implemented

1. **Security headers** in `next.config.ts` via `headers()` on `/:path*`: CSP (`default-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`, self-only resource directives), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, a fully-closed `Permissions-Policy`. The one documented trade-off: `script-src` keeps `'unsafe-inline'` because Next.js static prerendering inlines its flight-data scripts (37 on the homepage) — a nonce policy would force dynamic rendering and break the approved Cache Components architecture. Verified live on the served build (16/16 header checks on two page types). Full rationale: `docs/security/security-headers.md`.
2. **JSON-LD escaping** in `lib/seo.tsx` (above).
3. **Git initialized** (branch `main`) with a baseline commit of the complete site; `.gitignore` already excluded dependencies, build output, and env files. No remote was added and nothing was uploaded — a private remote is an owner decision (backup doc).

## 4. Remaining security risks

- Dependency vulnerability status is **unknown** (§5) — the standing residual risk until `npm audit` runs in a pipeline.
- CSP `'unsafe-inline'` for scripts (bounded: no HTML-injection vector exists; React escapes output and the one raw emitter is escaped + first-party).
- HSTS pending deployment day.
- No off-machine backup until the owner adds a private remote or copies the folder (checklist covers it).

## 5. Dependency audit results and limitations

- Inventory: production dependencies are exactly `next` 16.4.2, `react`, `react-dom`; dev tooling is Tailwind/ESLint/TypeScript/types. `package-lock.json` is committed, so `npm ci` reproduces the tree.
- **`npm audit` was attempted again and is still blocked** by this environment's registry policy (the audit endpoint errors before returning data). No vulnerability claim is made in either direction.
- `npm outdated` works and shows patch-level updates: `next`/`eslint-config-next` 16.4.2 → 16.4.6, `@tailwindcss/turbopack` 4.3.3 → 4.3.5. **Not applied:** with no audit evidence of a vulnerability, the brief's own rule (justified changes only, each with a stated reason) makes a blind framework bump the wrong move; the maintenance plan schedules patch updates as a deliberate regression-gated monthly task, and the incident playbook covers the urgent case.

## 6. Environment-variable safety results

`npm run check:env` (new): 0 failures. It confirms `.env.example` assigns only the documented public variable and `.gitignore` covers env files; it warns — correctly — that `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_CONTACT_EMAIL` are unset locally, so placeholder fallbacks would be used (the pre-deployment state). No sensitive value is public: both variables are public by design, and the audit doc records the standing rule that a real secret must never become a `NEXT_PUBLIC_*` variable.

## 7. HTTP security-header results

Before: no security headers (measured). After: the full set in §3.1, verified by `npm run check:headers` against the served production build — **16/16 PASS** across the homepage and a product page, `X-Powered-By` absent, HSTS reported as an informational (expected pre-deployment). Cache-Control is deliberately not overridden: the framework already serves fingerprinted assets immutably and manages HTML caching under Cache Components, and no response is sensitive or per-user.

## 8. Monitoring architecture

Zero-cost and local, built from the project's own commands plus four scripts (§11): **technical** — test suite, type/lint/build health, `check:site` (robots/sitemap/canonicals/genuine-404 against local or live origin); **security** — monthly `npm audit` (pipeline), `check:env`, `check:headers`, git-diff review for configuration drift; **content** — `check:freshness` enforcing the approved 30/90/180-day review policy from the data itself. No external monitoring service is configured; a free uptime pinger is noted as optional and owner-approved only. Full design: `docs/maintenance/website-maintenance-plan.md`.

## 9. Backup and recovery plan

`docs/maintenance/backup-and-recovery.md`: what must survive (codebase incl. canonical data; the `docs/` evidence trail; the two public env values — with the explicit warning that git does not protect them), the current state (local git, no remote, no off-machine copy — stated honestly), a backup checklist (commit discipline, monthly folder copy, optional private remote on owner approval), and a restore procedure ending in a verified rebuild (`npm ci` → env → tsc/tests/build → served checks).

## 10. Maintenance documentation created

- `docs/security/security-audit.md` — the audit record and standing rules.
- `docs/security/security-headers.md` — every header, the CSP reasoning, and the exact deployment-day HSTS step.
- `docs/maintenance/website-maintenance-plan.md` — the monitoring/content/security care system and the owner-approval list.
- `docs/maintenance/backup-and-recovery.md` — §9.
- `docs/maintenance/incident-response.md` — playbooks for outage, wrong-data-live (the highest-severity class here, allergens), compromise, secret exposure, dependency CVEs, and Search Console actions, with an incident log.
- `docs/maintenance/monthly-maintenance-checklist.md` — the 30–45 minute operational pass with a pass log.

## 11. Scripts created and how to use them

All in `scripts/`, Node.js built-ins only, clear PASS/FAIL output, meaningful exit codes, no secret printing, no data modification:

- `npm run check:headers -- [baseUrl]` — verifies the header set on a served build or live origin (16/16 PASS locally).
- `npm run check:env` — validates env configuration and repo hygiene (0 failures; 2 expected pre-deployment warnings).
- `npm run check:site -- [baseUrl]` — robots + all 66 sitemap URLs 200 with self-referencing canonicals + genuine 404 (all PASS locally; one script bug was found and fixed during this phase — it false-flagged the homepage canonical over a trailing-slash spelling difference, now normalized with the reason commented).
- `npm run check:freshness` — compiles the data layer and reports per-tier deadlines from the evidence dates: **LTO Dec 22, 2026 · core prices Feb 20, 2027 · nutrition May 21, 2027 — all OK today**; exits 1 when a tier goes overdue.

## 12. Files changed

- `next.config.ts` — security headers (§3.1).
- `lib/seo.tsx` — JSON-LD `<` escaping.
- `tests/data.test.ts` — new security-headers configuration test (asserts the required directives, the supporting headers, `poweredByHeader: false`, and the deliberate absence of HSTS).
- `tsconfig.test.json` — test compile includes `next.config.ts`.
- `package.json` — four `check:*` script entries.
- `scripts/check-headers.mjs`, `scripts/check-env.mjs`, `scripts/check-site.mjs`, `scripts/check-freshness.mjs` — created.
- Six documentation files (§10) + this report.
- Repository initialized (`.git/`) with a baseline commit — no code content change.

No canonical menu data, routes, or page content were changed.

## 13. Regression test results

- **TypeScript:** pass, zero errors. **ESLint:** pass, zero errors.
- **Tests: 18/18 pass** (the 17 preserved + the new security-headers test).
- **Production build:** pass — 78 static pages + proxy.
- **Served smoke tests after changes:** all four check scripts pass (§11); spot routes, genuine 404s, and page payloads unchanged (the headers add ~1 KB per response; content bytes identical).

## 14. Work that requires deployment or domain access

- Enable HSTS (exact step in the headers doc) once the HTTPS production domain is confirmed.
- Run `npm audit` in the deployment pipeline (the sandbox blocks it here).
- Set `NEXT_PUBLIC_SITE_URL` / `NEXT_PUBLIC_CONTACT_EMAIL` in the host dashboard and re-run `check:env` + `check:headers` + `check:site` against the live origin.
- Optionally add a private git remote (owner's accounts, owner's decision).

## 15. Practical recurring maintenance schedule

- **Every change:** tsc · lint · `npm test` · build · commit.
- **Monthly (≈30–45 min):** the checklist in `docs/maintenance/monthly-maintenance-checklist.md` — tree health, served checks, `npm audit` + patch review, `check:freshness`, outbound-link spot check, backup copy, log the pass.
- **On the freshness deadlines:** Store #111 re-verification passes (LTO ~Dec 22, 2026; core prices ~Feb 20, 2027; nutrition/allergens ~May 21, 2027 — the script recomputes; trust it over memory).
- **On any incident:** the playbook in `docs/maintenance/incident-response.md`, logged when resolved.

**Confirmations:** v2 was not inspected, edited, or modified. No hosting or domain was selected, purchased, or configured; nothing was deployed; no paid service, tool, or dependency was introduced; no verified menu fact was changed; no secret exists in the project to expose, and none is printed in any 6B-5 document.

**Phase 6B-5 complete. Stopping here for review — no further phase has been started.**
