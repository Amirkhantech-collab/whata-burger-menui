# Phase 6B-6 — Production Security & Site Management Handover

**Project:** Whataburger Menu Guide (v1 only — `~/workspace/whataburger-menu-guide/`)
**Phase:** 6B-6
**Date:** November 23, 2026

## 1. Executive verdict

**READY WITH CONDITIONS.** Every control that can be implemented and verified before deployment is in place and re-verified this phase, and the recovery procedure is no longer just documented — it was **drill-tested end-to-end and passed**. The conditions are all deployment-day items that cannot exist before a live origin does: running `npm audit` in an unrestricted environment, confirming HTTPS/redirects on the real domain, enabling HSTS after HTTPS is proven, submitting the sitemap, and placing one backup copy off this machine. None of them requires code changes. Details and the exact checklist are in §6–§7.

## 2. Existing controls reviewed (Step 1)

The 6B-5 documents and implementation were re-read and checked against the live tree — all accurate, nothing rewritten:

- **Implemented and verified:** security headers in `next.config.ts` (re-verified this phase: 16/16 header checks pass on the served build); JSON-LD `<` escaping in `lib/seo.tsx`; `poweredByHeader` off; the four scripts (`check:headers`, `check:env`, `check:site`, `check:freshness`) all present, tracked in git, and re-run green this phase; the regression test for the header configuration (18/18 tests pass); git repository with a clean tree and two commits.
- **Documented but not yet performable (by design):** HSTS activation; `npm audit` in the deployment pipeline; live-origin checks; Search Console submission. These are deployment-day steps, listed in §6.
- **Cannot be verified until deployed:** HTTPS/certificate behaviour, domain redirects, host-level file exposure, real 404 behaviour at the host, uptime. The checklist in §7 covers each with a verification method.
- **Gaps found and closed this phase:** (a) the maintenance plan had no launch-period cadence — a 24-hour / 7-day / 30-day + weekly / monthly / quarterly schedule was appended; (b) there was no single owner-facing runbook — created at `docs/operations/production-owner-runbook.md`, including the full host-agnostic production checklist; (c) the backup plan was untested — a restore drill was performed (§4).

## 3. Dependency audit result and limitations (Step 2)

- **Registry check:** package metadata and downloads work from this environment (`npm outdated` returns data; a full `npm ci` succeeded during the recovery drill).
- **`npm audit` is still blocked.** Attempted again this phase: the registry's audit endpoint (`POST /-/npm/v1/security/audits/quick`) is denied by this environment's package-registry policy and returns an error before any results. This is an environment restriction, not a project problem.
- **Therefore: no vulnerability conclusion exists.** The production dependency set remains exactly `next` 16.4.2, `react`, `react-dom`; patch updates are available (`next`/`eslint-config-next` → 16.4.6, `@tailwindcss/turbopack` → 4.3.5) and remain a deliberate, regression-gated maintenance task — not applied blind here, per the standing rule.
- **Exact commands for the owner** (any normal machine or CI, ~1 minute): `cd` into the project, then `npm audit` (read the summary), `npm audit --json` (full detail if anything is found), and `npm outdated` for the update inventory. What to do with findings is in the runbook §3 and the incident playbook §5.

## 4. Backup and recovery findings (Step 3)

- **Git state verified:** branch `main`, two commits, working tree clean; 45 documentation files tracked; spot-checked as tracked: `package-lock.json`, `.env.example`, `next.config.ts`, `proxy.ts`, all four scripts, the full `lib/menu/` data layer. The only files outside version control are generated artifacts (`next-env.d.ts`, `tsconfig.tsbuildinfo`, `node_modules`, `.next`) plus one empty scaffold directory (`public/images`) — none is needed to rebuild.
- **Recovery drill PERFORMED (the phase's main new evidence):** the repository was cloned to a scratch location outside the project, file inventory diffed against the original (identical apart from the generated files above), then `npm ci` → `npm test` (**18/18 pass**) → `npm run build` (**78 pages**) all succeeded from the clone alone. The documented restore procedure is proven. The drill copy was deleted afterwards; the real project was never touched. (One practical note from the drill: the machine's `/tmp` is a small 512 MB tmpfs and filled during the first attempt — the drill was re-run on the main disk and passed. Irrelevant to the project; relevant to anyone repeating the drill here.)
- **The honest limitation stands:** all of this lives on one machine. A local commit is not an off-device backup. The free procedure is in the backup doc and runbook §7: monthly copy of the whole folder (including `.git`) to a second owner-controlled location, or — owner decision only — a **private** git remote. No remote was created and nothing was uploaded this phase.

## 5. Exact changes made

- `docs/operations/production-owner-runbook.md` — **created** (owner runbook + the Step 4 production checklist as its final section).
- `docs/maintenance/website-maintenance-plan.md` — **appended** the launch-period and recurring operating schedule (Step 5). No existing text altered.
- `docs/verification/phase-6b-6-production-security-and-operations-handover.md` — this report.
- **No code, configuration, data, header, or SEO changes.** No dependencies added or updated. HSTS remains deliberately disabled. (Working tree changes are documentation only, committed with this phase.)

## 6. Production checks still waiting for deployment

HTTPS certificate validity · HTTP→HTTPS redirect · preferred-domain (www/non-www) redirect · canonical domain consistency on the live origin · HSTS activation (after HTTPS is proven) · host-level exposure checks (`.env`, `.git`, `package.json` must 404; no source maps) · genuine 404 behaviour at the host (no soft-404 fallback) · `npm audit` in an unrestricted environment · sitemap submission and Search Console verification · first off-device backup copy · device visual/keyboard pass on the live site (carried over from 6B-4).

## 7. Owner's deployment-day security checklist

The full checklist — every item with what to verify, how, the expected result, and the failure action, host-agnostic with provider steps marked — is the final section of `docs/operations/production-owner-runbook.md`. Its 15 items, in order: 1 HTTPS works · 2 HTTP→HTTPS redirect · 3 one preferred domain · 4 canonicals on the live domain (`check:site`) · 5 security headers live (`check:headers`) · 6 HSTS only after 1–3 hold · 7 robots/sitemap reachable + Search Console submission · 8 genuine 404s at the host · 9 no private files exposed (`.env.example`, `.git/config`, `package.json` must 404) · 10 no production source maps · 11 env vars set, no secrets present · 12 contact email real and tested · 13 off-device backup exists · 14 `npm audit` run once · 15 host deployment healthy.

## 8. Management schedule

Added to the maintenance plan this phase (summary): **First 24 hours** — live checks green, HTTPS/redirects confirmed, HSTS step, sitemap submitted, key pages eyeballed. **First 7 days** — live `check:site` re-run, Search Console error/security review, contact-email test. **First 30 days** — first monthly checklist pass, first real `npm audit`, indexing review, off-device backup confirmed. **Weekly** (~10 min) — phone visit + Search Console glance. **Monthly** (~30–45 min) — the full monthly checklist (tree health, live checks, audit + deliberate patches, `check:freshness`, link spot-check, backup, log). **Quarterly** (~1 hr) — restore drill re-run, security-doc drift review, dependency-major assessment.

## 9. Commands the owner will use

All real, all in the runbook with expected results: `npx tsc --noEmit` · `npm run lint` · `npm test` · `npm run build` · `npm audit` · `npm outdated` / `npm update` · `npm run check:env` · `npm run check:freshness` · `npm run check:site -- https://<domain>` · `npm run check:headers -- https://<domain>` · `npm ci` (restore) · `git log --oneline` / `git revert HEAD` (rollback).

## 10. Test and build results

On the real project, this phase: **TypeScript — pass, zero errors. ESLint — pass, zero errors. Tests — 18/18 pass. Production build — pass, 78 static pages + proxy.** Served checks: `check:site` 3/3 PASS groups (robots/sitemap, all 66 URLs + canonicals, genuine 404); `check:headers` 16/16 PASS; `check:env` 0 failures (2 expected pre-deployment warnings); `check:freshness` all tiers OK (deadlines Dec 22, 2026 / Feb 20, 2027 / May 21, 2027). Recovery drill (§4): clone → `npm ci` → 18/18 tests → 78-page build, all pass. Previous phases' results are preserved unchanged.

## 11. Remaining risks, by priority

1. **Dependency vulnerability status unknown** (audit blocked here) — highest priority only because it is unverified, not because anything is suspected; closes with one command on deployment day.
2. **No off-device backup yet** — the site survives bad edits but not a lost machine; closes with a folder copy or an approved private remote.
3. **Deployment-day misconfigurations** (soft-404 fallback, wrong deployed folder exposing repo files, placeholder canonicals) — each has a named check in §7; all are detectable in minutes with the provided scripts.
4. **CSP `script-src 'unsafe-inline'`** — documented architectural trade-off (Next.js prerendering); bounded by the absence of any HTML-injection vector.
5. **Freshness deadlines** — Dec 22, 2026 is the first (limited-time prices); the freshness script enforces them.

## 12. Verified facts vs recommendations

**Verified this phase (measured, not asserted):** git state and tracked-file inventory; script presence and green re-runs; header checks 16/16 on the served build; the audit endpoint's policy denial (exact error observed); the recovery drill's full pass from a clean clone; test/build results in §10.
**Recommendations (owner's decisions, not facts):** the private-remote option for off-device backup; the quarterly drill cadence; applying patch updates at the first monthly pass rather than immediately.
**Not claimed:** production security, deployment success, dependency safety, or live-site behaviour of any kind — the site is not deployed, and this report says so wherever it matters.

**Confirmations:** work was confined to `~/workspace/whataburger-menu-guide/`; v2 was never inspected or touched; no hosting or domain was selected, recommended, purchased, or changed; nothing was deployed; no credentials were requested, used, or committed; no paid tool or dependency was introduced; no existing security control was weakened; no transactional functionality exists or was added.

**Phase 6B-6 complete. Stopping here — no further phase has been started.**
