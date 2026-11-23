# Security Audit — Whataburger Menu Guide

**Scope:** the v1 application in this repository (Next.js 16.4.2, App Router, Cache Components). Audited November 23, 2026 (Phase 6B-5). This document records what was checked, what was found, and what remains. It contains no secret values — the project holds none.

## Posture in one paragraph

This is a read-only informational site: no accounts, no payments, no uploads, no API routes, no server actions, no database, and no user input that reaches a server. Its attack surface is correspondingly small: the production build's HTML responses, the client-side filter/search islands, and the supply chain (npm dependencies). The audit concentrated on those three.

## A. Secrets and environment

- **No secrets exist in the codebase.** A pattern scan for credential-shaped assignments across `app/`, `lib/`, `components/`, `proxy.ts`, and `next.config.ts` found none. There are no API keys or tokens anywhere in the project.
- The only environment variables are **public by design** (both are `NEXT_PUBLIC_*`, i.e. intentionally shipped to browsers): `NEXT_PUBLIC_SITE_URL` (the site's own URL) and `NEXT_PUBLIC_CONTACT_EMAIL` (the published contact address). Neither is sensitive; both have placeholder fallbacks (`whataburger-menu-guide.example.com`, `hello@example.com`) that must be replaced at deployment — `npm run check:env` warns when they are unset.
- Only `.env.example` exists in the repo; it contains placeholders only. `.gitignore` ignores `.env*` with the `.env.example` exception (verified; also covered by `check:env`).
- **Rule for the future:** never add a non-public secret as a `NEXT_PUBLIC_*` variable (it would be inlined into client JavaScript). If a future feature needs a real secret, it must be server-only, set in the host's dashboard, and never committed. If a secret is ever committed by accident: rotate it first, then remove it, and tell the owner — do not just delete the line.

## B. HTTP security

Before this phase, HTML responses carried **no security headers**. They are now configured in `next.config.ts` and verified on the served build (`npm run check:headers`). Details and rationale: `docs/security/security-headers.md`. HSTS is deliberately **not** enabled yet — it belongs to the confirmed HTTPS production domain (deployment-day step, documented there).

## C. Application security

- **XSS:** React escapes all rendered values by default. The single `dangerouslySetInnerHTML` in the codebase is the JSON-LD emitter in `lib/seo.tsx`, fed exclusively by first-party structured-data objects built from our own verified records — there is no user input on this site. Hardened in this phase: `<` is escaped to `\u003c` in the serialized output so no string value can terminate the script element.
- **Redirects:** the only rewrite is the 6B-2C proxy sending invalid menu paths to a fixed internal not-found path; there are no open redirects and no user-controlled redirect targets. The framework's trailing-slash 308s are canonical-only.
- **Input/injection:** there is nothing to inject into — no server endpoints, no queries, no file handling, no uploads. Search and filters run entirely in the visitor's browser over data shipped with the page.
- **Errors:** production error surface is the site's own generic 404 page; no stack traces or implementation details are exposed (framework production mode; `poweredByHeader` disabled in 6B-4).
- **Source maps:** production browser source maps are not enabled (framework default, not overridden).

## D. Next.js production configuration

- Cache Components architecture preserved; all pages prerendered; the proxy preserves genuine 404 behaviour (regression-checked every phase and by `npm run check:site`).
- Server/client boundary: data files are imported by server components and the price/search islands receive only the fields they render; no server-only values exist to leak (see A).

## E. Dependencies

- Production dependencies are exactly three, all mainstream: `next`, `react`, `react-dom` (plus dev tooling: Tailwind, ESLint, TypeScript, types).
- **`npm audit` cannot run in this environment** — the registry's audit endpoint is blocked by policy (attempted in 6B-4 and again in 6B-5; the command errors out before producing results). No vulnerability conclusion is drawn either way. **Run `npm audit` in the deployment pipeline and at every monthly maintenance pass** (see the maintenance plan).
- `npm outdated` (which does work here) shows patch-level updates available: `next`/`eslint-config-next` 16.4.2 → 16.4.6, `@tailwindcss/turbopack` 4.3.3 → 4.3.5. They were **not** applied in this phase: with no audit evidence of a vulnerability, a framework patch bump is a change risk without a demonstrated benefit. The maintenance plan schedules patch updates as a deliberate, regression-gated task.
- The lockfile (`package-lock.json`) is committed (as of this phase's initial git commit), so builds are reproducible with `npm ci`.

## F. Version control (new in this phase)

The project previously had **no git repository at all** — no history, no rollback, no backup. A local repository was initialized in this phase with a baseline commit of the complete site; `.gitignore` already excluded `node_modules`, `.next`, build output, and env files. There is **no remote** — nothing was uploaded anywhere. Adding a private remote (e.g. a private GitHub repository) is an owner decision; see `docs/maintenance/backup-and-recovery.md`.

## Remaining risks (honest list)

1. Dependency vulnerabilities are **unknown**, not absent — the audit tool limitation above. Mitigated by the tiny dependency set; closed by running `npm audit` in the pipeline.
2. CSP `script-src` retains `'unsafe-inline'` (required by Next.js static prerendering; see the headers doc). The residual risk is bounded by the absence of any HTML-injection vector (React escaping + the escaped JSON-LD emitter).
3. HSTS is pending the deployment-day step.
4. No off-machine backup exists until the owner adds a private remote or copies the repository folder elsewhere.
