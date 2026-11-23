# Phase 6B-6A — Final Runbook Safety Corrections

**Project:** Whataburger Menu Guide (v1 only)
**Date:** November 23, 2026
**Scope:** documentation only. No application code, configuration, data, dependencies, SEO, or security headers were changed. No dependencies were updated. Nothing was deployed.

## Correction 1 — Dependency update safety (`docs/operations/production-owner-runbook.md`)

- The §2 commands table previously said patch updates could be applied "with `npm update`". It now states `npm outdated` is **inspection only**, that updating is a separate deliberate task, and: **never run `npm update` blindly on this project**.
- A new subsection, **"Updating dependencies safely"** (§2), now prescribes the full procedure: start from a clean known-good git commit → review each package's current/target versions and release notes (majors are a developer task) → update **one package at a time** with a targeted `npm install <package>@<exact-version>` instead of `npm update` → inspect `git diff package.json package-lock.json` for surprises → run the full regression (`npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build`, plus `check:headers`/`check:site` when running) → commit the update on its own with a versioned message.
- §3's dependency-problem paragraph now routes the reader through that procedure instead of implying a direct apply-and-redeploy.

## Correction 2 — Git rollback safety (same file, §6)

The section previously told the owner to "undo the last change" with `git revert HEAD`. It now:

- Opens with an explicit warning: **do not copy-paste a revert command blindly**.
- Requires, in order: inspect `git status` (and stop if uncommitted changes exist) → inspect `git log --oneline` → identify the exact problematic commit → review it with `git show <hash>` before touching it → revert **that commit by its exact hash** (`git revert <commit-hash>`) → run regression checks (`npm test`, `npm run build`) before redeploying, and stop for help if they fail.
- Explains in simple language the difference between `git revert` (safe: adds a reversing commit, history preserved) and destructive history-changing commands (`git reset --hard`, `git push --force` — work can disappear permanently), with a standing rule never to use the destructive ones on this project unless a developer explicitly directs it.

## Consistency alignment (one line, disclosed)

`docs/maintenance/website-maintenance-plan.md` §"Security monitoring" mentioned `npm update` within ranges as a routine option, which contradicted Correction 1. That single sentence now matches the runbook (targeted updates, one at a time, full regression, never blind). No other maintenance text was altered.

**Not edited, deliberately:** the Phase 6B-6 report (§9) lists `npm update` and `git revert HEAD` among owner commands — that report is the historical record of the runbook as written in 6B-6 and, per this project's practice, phase reports are not rewritten; this 6B-6A report is the superseding record for those two instructions.

## Files changed

- `docs/operations/production-owner-runbook.md` — §2 table row, new "Updating dependencies safely" subsection, §3 pointer, §6 rewritten.
- `docs/maintenance/website-maintenance-plan.md` — one sentence aligned (above).
- `docs/verification/phase-6b-6a-runbook-corrections.md` — this report.

## Verification

The final runbook was re-read in full around both corrections: the table reference resolves to the new subsection, the subsection's step 6 cross-references §6, §6's procedure uses exact hashes throughout, and no other runbook guidance conflicts with the corrected text. Documentation-only change — no build or test run is applicable, and the project's code state is untouched (18/18 tests and the 78-page build from 6B-6 stand).

**Phase 6B-6A complete. Stopping for review — no new phase has begun.**
