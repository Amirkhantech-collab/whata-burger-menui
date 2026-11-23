# Backup and Recovery — Whataburger Menu Guide

## What must survive

1. **The codebase** — everything in this repository: `app/`, `components/`, `lib/` (including the canonical menu data in `lib/menu/`), `public/`, config files, and `package-lock.json`.
2. **The documentation** — `docs/` (strategy, verification evidence reports for every phase, security and maintenance docs). The phase reports under `docs/verification/` are the evidence trail behind every published figure; losing them loses the ability to re-verify decisions.
3. **The environment configuration** — exactly two values, both public: the production site URL and the contact email. They live in the host's dashboard after deployment and in `.env.example` as documentation. **Git does not protect these** — they are recorded here so they can be re-entered by hand: `NEXT_PUBLIC_SITE_URL` (the live origin) and `NEXT_PUBLIC_CONTACT_EMAIL` (the site's inbox). Neither is a secret.

There are no databases, uploads, user accounts, or stored secrets to back up.

## Current state (since Phase 6B-5)

- The project is a **local git repository** (branch `main`) with the full site committed; `.gitignore` excludes `node_modules`, `.next`, test build output, and env files — everything in the repo is source.
- **There is no remote and no off-machine copy.** Git protects against bad edits and accidents on this machine, not against losing the machine/disk itself.

## Backup checklist

- [ ] After any working session: `git add -A && git commit` with a message naming the phase/change. Confirm `git status` is clean.
- [ ] Monthly: copy the whole project folder (including `.git`) to a second location the owner controls (external drive, or a private cloud folder). The folder copy *is* a complete backup — code, data, docs, and history.
- [ ] Owner decision (recommended): add a **private** git remote (e.g. a private GitHub repository) and push `main`. Private matters: the repository contains the project's full research and strategy. This uploads code to an external service, so it happens only on the owner's explicit instruction.
- [ ] After deployment: screenshot or note the host dashboard's environment-variable values into the owner's own records (they are public values; still, keep them with the project records, not in chat).

## Restore procedure

1. Get the code: clone the remote, or copy the backed-up folder back. (From a folder copy, everything below works as-is.)
2. Install dependencies exactly as locked: `npm ci` (uses `package-lock.json`; requires Node.js ≥ 20.9).
3. Set the environment: copy `.env.example` to `.env.local` for local work and fill in the real values, or set the two variables in the host dashboard for production.
4. Verify the restore before trusting it: `npx tsc --noEmit && npm test && npm run build` — all must pass (18 tests as of 6B-5), then serve (`npm run start`) and run `npm run check:site` + `npm run check:headers` against it.
5. If the canonical data itself is ever in doubt, the phase reports in `docs/verification/` are the source of truth for re-checking any figure against its evidence — never reconstruct figures from the rendered site or from memory.

## What recovery cannot do

- It cannot restore a lost domain or hosting account — those live with the providers and the owner's credentials.
- It cannot re-create Search Console history or rankings.
- It cannot recover uncommitted work — commit early, commit often.
