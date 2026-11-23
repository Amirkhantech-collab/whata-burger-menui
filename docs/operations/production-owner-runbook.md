# Production Owner Runbook — Whataburger Menu Guide

**For the site owner. Plain language, exact commands.** This runbook assumes the site has been deployed with the owner's own hosting and domain plan. Steps that depend on the hosting provider are marked **[provider]** — do those in the host's dashboard; everything else is the same everywhere.

The detailed references behind this runbook: `docs/maintenance/website-maintenance-plan.md` (the system), `docs/maintenance/monthly-maintenance-checklist.md` (the monthly pass), `docs/maintenance/incident-response.md` (emergencies), `docs/maintenance/backup-and-recovery.md` (backups), `docs/security/security-headers.md` (headers and the HSTS step).

---

## 1. What to check after launch

**In the first 24 hours:**
1. Open the site on your phone and on a desktop browser. Load the homepage, one category, the Drinks page, the price table, and one product page.
2. From the project folder, run the two live checks (replace the domain with yours):
   - `npm run check:site -- https://your-domain.com` — every page must return 200, robots and sitemap must work, a fake product URL must return 404.
   - `npm run check:headers -- https://your-domain.com` — every line must say PASS.
3. Confirm the padlock: the site opens on `https://`, typing the `http://` address redirects to `https://`, and the www/non-www version you did *not* choose redirects to the one you did. **[provider]** — redirect settings live in the host/DNS dashboard.
4. Add the HSTS header (one line, instructions in `docs/security/security-headers.md`) **only after** step 3 passes, then redeploy and re-run `check:headers`.
5. Submit the sitemap in Google Search Console (Sitemaps → enter `sitemap.xml`).
6. Check the Contact page shows your real email, and send yourself a test message through it.

**First 7 days:** run `check:site` against the live domain once more; look at Search Console for errors or security warnings.
**First 30 days:** do the first monthly checklist pass, run `npm audit` (step 2), and make sure a backup copy exists off the development machine (§7).

## 2. Commands you will actually use

Run these from the project folder (`~/workspace/whataburger-menu-guide/`):

| When | Command | What "good" looks like |
|---|---|---|
| Any time you change anything | `npx tsc --noEmit` then `npm run lint` then `npm test` then `npm run build` | No errors; all tests pass (18 today); build finishes with 78 pages |
| Monthly, and before deploying | `npm audit` | "found 0 vulnerabilities" — see §3 if not. **Note:** this command is blocked inside the AI's sandbox environment; run it on your own machine or in your host's/CI pipeline, where it works normally |
| Monthly | `npm run check:freshness` | All three tiers say OK, with their review deadlines (limited-time prices 30 days, core prices 90 days, nutrition 180 days) |
| Monthly, and after any config change | `npm run check:env` | 0 failures. Warnings mean the site URL or contact email variables are unset — fix before deploying |
| After deploying, monthly | `npm run check:site -- https://your-domain.com` | All PASS |
| After deploying, monthly | `npm run check:headers -- https://your-domain.com` | All PASS |
| Monthly, informational | `npm outdated` | Shows which packages have newer versions. **Inspection only — it changes nothing.** Updating is a separate, deliberate task: see "Updating dependencies safely" below. Never run `npm update` blindly on this project |

### Updating dependencies safely

`npm outdated` only *shows* you what exists — it updates nothing. When you decide an update is worth doing (a security fix, or the monthly patch pass), treat it as a small project, never a reflex:

1. **Start from a known-good commit.** `git status` must be clean, so you can always get back to exactly where you were.
2. **Review before you change anything.** From the `npm outdated` list, note each package, its current version, and the target version. Check the package's release notes for breaking changes — especially `next`, `react`, and `eslint`. If a version jump is a major (the first number changes), stop: that's a developer task, not maintenance.
3. **Update deliberately and one package at a time** with a targeted command — `npm install <package>@<exact-version>` — rather than `npm update`, which moves everything within range at once and makes it impossible to tell which change caused a problem if one appears.
4. **Inspect what actually changed:** `git diff package.json package-lock.json`. The lockfile diff should show only the package(s) you intended (and their knock-on dependencies). If it shows surprises, stop and review.
5. **Run the full regression:** `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build`, and — if the site is running — `npm run check:headers` and `npm run check:site`. All must pass.
6. **Commit the update on its own** with a message naming the package and version, e.g. `Update next 16.4.2 -> 16.4.6`. If anything misbehaves later, §6's rollback procedure can now undo exactly this change.

## 3. How to recognize a problem

- **Security problem:** Search Console shows a security warning; pages you didn't create appear; the site redirects somewhere strange; `check:headers` starts failing; the host reports deployments you didn't make. → Go to §4/§8 and the incident playbook (`docs/maintenance/incident-response.md` §3).
- **Dependency problem:** `npm audit` reports vulnerabilities. Note the severity and whether the package is `next`, `react`, or `react-dom` (the only ones that run in production). High/critical in those three = update soon — follow "Updating dependencies safely" (§2) to apply the fix version audit suggests, verify, then redeploy. Anything else = handle at the monthly pass.
- **Site problem:** pages fail to load, `check:site` reports non-200 pages or wrong canonicals, or visitors report errors. → §4.
- **Data problem:** a price, nutrition value, or allergen list on the site doesn't match the official Whataburger source. → §5. Treat allergen errors as urgent.

## 4. If the site goes down

1. Check whether it's everyone or just you (open it on your phone on mobile data).
2. **[provider]** Open the host dashboard: is the latest deployment marked failed? Is the host itself having an outage (their status page)?
3. **[provider]** If a recent deployment looks bad, use the host's **rollback / redeploy previous deployment** control. This is the fastest safe fix — do not try to debug the live site.
4. Once it's back, find the cause locally before deploying anything new: `npm run build` must pass, plus `npm test`. Then deploy the fix.
5. Write one paragraph in the incident log at the end of `docs/maintenance/incident-response.md`: date, how long, cause, fix.

## 5. If wrong prices or allergen information are discovered

This is the most serious content problem this site can have — people may rely on allergen information.

1. **Act the same day.** If the correct figure is already in the project's evidence files (`docs/verification/`), correct the data file to match the evidence. If it isn't evidenced, remove the figure (the site then honestly shows "not verified") — never guess a replacement.
2. Re-run `npm test` and `npm run build`, redeploy, and open the affected page live to confirm the fix.
3. Check whether the same mistake touched other items (search the data files for the same pattern), and note the incident in the incident log.
4. The proper fix is a re-verification pass against the official Whataburger menu (Store #111) — schedule it; don't invent numbers in the meantime.

## 6. How to roll back a bad code update

The project uses git; every phase of work is a commit. **Do not copy-paste a revert command blindly** — reverting the wrong commit can undo good work. Work through these steps in order:

1. **Look at the current state first:** `git status` — it should say "working tree clean". If it lists uncommitted changes, stop: those changes are not in any commit yet, and reverting won't touch them. Commit them or ask a developer.
2. **Find the exact bad commit:** `git log --oneline` (newest first). Identify the commit that introduced the problem — by its message and date, not by guessing "the latest one".
3. **Review what that commit changed before undoing it:** `git show <commit-hash>` — read the diff. Confirm it really is the change that caused the problem, and notice anything else it touched that you may want to keep.
4. **Revert that exact commit, by its hash:** `git revert <commit-hash>` (use the hash from step 2, e.g. `git revert 041d132`). Git creates a *new* commit that reverses the change.
5. **Re-verify before deploying:** `npm test` and `npm run build` must both pass, then redeploy. If they fail, stop and get help rather than stacking more reverts.
6. If things are truly tangled, restore from backup instead (§7) rather than experimenting.

**Revert vs. the destructive commands — the simple version:** `git revert` is the safe option: it *adds* a new commit that undoes an old one, so the history still shows what happened and nothing is lost. Commands like `git reset --hard` and `git push --force` *rewrite or erase* history — work can disappear permanently, and anyone else with a copy ends up out of sync. **Never use `git reset --hard` or force-push on this project** unless a developer who understands the consequences tells you to, in those words.

## 7. How to restore the website from backup

Proven by a full drill on November 23, 2026 (fresh copy → install → tests → build, all passed):

1. Get the code: clone the private remote if one exists, or copy the backed-up project folder to your machine.
2. Install exactly the locked dependencies: `npm ci` (needs Node.js 20.9 or newer).
3. Set the two environment values (in a `.env.local` file locally, or the host dashboard **[provider]** for production): `NEXT_PUBLIC_SITE_URL` = your https domain (no trailing slash), `NEXT_PUBLIC_CONTACT_EMAIL` = your real inbox. `npm run check:env` confirms they're sane.
4. Verify before trusting it: `npx tsc --noEmit`, `npm test`, `npm run build` — all pass — then deploy and run the two live checks from §1.

**Important:** a git commit on one machine is **not** an off-device backup. Keep a copy of the whole project folder (including the hidden `.git` folder) in a second place you control, refreshed monthly — or, with a developer's help, push to a *private* repository. Never make the repository public: it contains the project's full research.

## 8. What should never be changed casually

- **Menu figures** (prices, calories, nutrition, allergens, ingredients): only ever changed with fresh evidence from the official source, with the verification date updated. Never typed from memory, another website, or a guess.
- **Security headers / CSP** in `next.config.ts`: loosening them to make something work can silently remove real protection. Any change gets re-verified with `check:headers` and a note in `docs/security/security-headers.md`.
- **URLs and page structure:** they are the SEO asset. Renaming or deleting pages needs a strategy decision, not a tidy-up impulse.
- **The two environment variables' names**, and the rule that real secrets never become `NEXT_PUBLIC_*` variables (those are visible to every visitor's browser).
- **`.gitignore`'s env rules**: `.env` files (except `.env.example`) must stay ignored.
- **Deleting the `docs/verification/` reports**: they are the evidence behind every number on the site.

## 9. When to get a developer

- Any `npm audit` high/critical finding in `next`, `react`, or `react-dom` that doesn't have an obvious patch update.
- A suspected hack or defacement (incident playbook §3) — after rolling back the deployment.
- Major dependency upgrades (the first number of a version changes), or framework migrations.
- Anything involving DNS, domain transfers, or HTTPS certificate errors that the host dashboard doesn't explain. **[provider]** — start with the host's support; it's their layer.
- Changes to page design, new pages, or new features — those are project phases with their own approvals, not maintenance.

---

## Deployment-day security checklist (host-agnostic)

For each item: what to verify, how, the expected result, and the failure action. **[provider]** marks steps done in the host/DNS dashboard.

1. **HTTPS works.** Open `https://your-domain.com`. Expected: page loads, padlock shown, no certificate warnings. If it fails: do not proceed with anything else; fix the certificate in the host dashboard **[provider]** (free certificates are standard) or contact host support.
2. **HTTP redirects to HTTPS.** Open `http://your-domain.com`. Expected: you land on the `https://` address. If not: enable "force HTTPS" / the equivalent redirect **[provider]**.
3. **One preferred domain.** Open both the www and non-www forms. Expected: one redirects to the other, consistently. If both serve the site: set the redirect **[provider]** — two live copies split search visibility and can serve different canonicals.
4. **Canonicals match the live domain.** Run `npm run check:site -- https://your-domain.com`. Expected: all PASS — this proves every page's canonical uses the real domain (the deployment must have `NEXT_PUBLIC_SITE_URL` set to it). If canonicals show the placeholder domain: set the variable **[provider]** and redeploy.
5. **Security headers live.** Run `npm run check:headers -- https://your-domain.com`. Expected: all PASS. If headers are missing: the deployment isn't running this codebase's config — check you deployed the right project/commit **[provider]**.
6. **HSTS — only now.** After items 1–3 have passed for at least a day of normal operation, add the HSTS line exactly as written in `docs/security/security-headers.md`, redeploy, re-run `check:headers`. Never add `preload`. If anything about HTTPS is still shaky: skip HSTS until it isn't — it is an enhancement, not a launch blocker.
7. **Robots and sitemap reachable.** `check:site` covers this (it fetches both). Expected: robots allows crawling and references the sitemap; the sitemap lists the real domain. Then submit the sitemap in Search Console.
8. **Genuine 404s.** `check:site` also covers this: a made-up product URL must return a real 404 (not a redirect to the homepage, not a 200 "not found" page). If it fails on the live host but passed locally: the host is rewriting errors **[provider]** — look for a "soft 404"/SPA fallback setting and disable it for this site.
9. **No private files exposed.** In a browser, try `https://your-domain.com/.env.example`, `/.git/config`, and `/package.json`. Expected: 404 (or blocked) for all three — the deployed output must contain only the built site. If any loads: the wrong folder was deployed **[provider]** — redeploy the project's build output, not the repository folder.
10. **No source maps in production.** View-source on a page and check the JS file URLs don't end in accessible `.map` files with source content (open one: expected 404). This project doesn't enable them; if a future build does, turn `productionBrowserSourceMaps` off.
11. **Environment variables set, secrets absent.** **[provider]** In the host dashboard confirm exactly the two public variables exist with the right values, and that nothing secret-looking was added "just in case". This site needs no secrets at all.
12. **Contact email real.** The Contact page shows the real inbox (variable from item 11) and a test message arrives.
13. **Backup exists.** Before announcing the site: one full copy of the project folder (including `.git`) stored off the development machine (§7).
14. **Dependency check done once.** On your own machine: `npm audit` (§2). Expected: 0 vulnerabilities, or findings triaged per §3. Record the date in the monthly checklist's pass log.
15. **Availability baseline.** **[provider]** Confirm the host shows the deployment as healthy, and (optional, free) note the host's status page address in your records for §4.
