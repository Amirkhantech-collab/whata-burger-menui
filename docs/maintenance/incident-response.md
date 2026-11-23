# Incident Response — Whataburger Menu Guide

A short playbook for the realistic incidents on a read-only informational site. The guiding rule: **stop the harm first, preserve evidence, and never "fix" data or configuration silently.** Anything marked OWNER needs the site owner's decision before action.

## 1. The site is down or serving errors

1. Confirm scope: open the live origin; try the homepage, one category, one product page. Note the exact error and time.
2. Check the host's status page and the project's deployments list — a bad deploy is the most likely cause.
3. Fastest safe recovery: **roll back to the previous deployment** in the host dashboard (one click on Vercel-class hosts). Do not debug on the live site.
4. After recovery, reproduce locally (`npm run build && npm run start`), find the cause, fix, run the full regression (`npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build`, `check:site`, `check:headers`), then redeploy.
5. Record the incident: date, duration, cause, fix — one paragraph appended to this file's log section.

## 2. Wrong menu data is live (price, nutrition, allergen)

This is the highest-severity incident class for this site — visitors may rely on allergen information.

1. **Immediately** correct or withdraw the figure: if the correct value is already evidenced in `docs/verification/`, fix the data to match the evidence and redeploy. If it is not evidenced, remove the value (the data model renders unverified fields as "not verified") and redeploy. Speed beats completeness here.
2. Trace how it happened: which change introduced it (`git log` / `git diff`), and whether the same change touched other figures — audit those too.
3. If an allergen figure was wrong, say so plainly in the incident log and consider a dated correction note on the affected page (OWNER decision).
4. Never invent a replacement figure. Re-verify from the official source first (Store #111 workflow), then publish with the new evidence date.

## 3. Suspected compromise (defaced pages, unknown content, strange redirects)

1. Treat the hosting account as the perimeter: check the host dashboard for unknown deployments, team members, or changed environment variables.
2. Roll back to the last known-good deployment; change the hosting account password and enable/confirm two-factor authentication (OWNER performs — credentials never pass through this project).
3. Diff the repository against the last known-good commit (`git log`, `git diff`). If the repo itself contains unknown changes, restore from the backup copy (see `backup-and-recovery.md`) rather than cleaning by hand.
4. Re-run the full regression + `check:headers` + `check:site` before redeploying. Check Search Console for security warnings and request a review if Google flagged the site.

## 4. A secret is accidentally exposed

There are no secrets in this project by design; if one ever appears (a future feature's key committed or printed):

1. **Rotate/revoke it at the provider first** — deleting it from the repo does not un-expose it. (OWNER/provider action.)
2. Remove it from the code, replace with an environment variable, and commit the removal. Note that the value remains in git history — for a real secret, history rewriting is an OWNER decision with its own risks; rotation is the actual protection.
3. Record what was exposed, where, and for how long — without printing the value.

## 5. A dependency vulnerability is announced

1. Run `npm audit` (pipeline/owner machine) and identify whether the vulnerable package is in the production path (`next`, `react`, `react-dom`) or dev-only.
2. Production + exploitable on a static read-only site is rare; still: apply the patch update, run the full regression, redeploy promptly.
3. Dev-only or unreachable: schedule with the monthly patch pass. Record the decision and reasoning in the log.

## 6. Search Console reports a hack, manual action, or mass 404s

1. Read the exact notice; identify affected URLs.
2. For 404s: compare against the sitemap — if valid pages are 404ing live, treat as Incident 1. If Google is reporting old/invalid URLs, confirm they return genuine 404s (correct behaviour) and let the report age out.
3. For a hack/manual action: follow Incident 3, then use Search Console's reconsideration/review flow with a factual summary of what was found and fixed.

## Incident log

*(Append one dated paragraph per incident: what happened, impact, cause, fix.)*

- *(none recorded as of November 23, 2026 — the site is not yet deployed.)*
