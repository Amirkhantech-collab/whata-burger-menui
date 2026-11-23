# Security Headers — Whataburger Menu Guide

Configured in `next.config.ts` (`headers()` on `/:path*`), verified with `npm run check:headers` against the served production build. Set in Phase 6B-5 (November 23, 2026).

## What is sent on every response

| Header | Value | Why |
|---|---|---|
| Content-Security-Policy | see below | Restricts where scripts, styles, images, fonts, and connections may come from; blocks framing and plugins |
| X-Content-Type-Options | `nosniff` | Stops MIME-type sniffing |
| X-Frame-Options | `DENY` | Legacy frame protection alongside CSP `frame-ancestors` |
| Referrer-Policy | `strict-origin-when-cross-origin` | Sends only the origin to other sites; full URL stays same-origin |
| Permissions-Policy | camera, microphone, geolocation, payment, usb, magnetometer, gyroscope, accelerometer, interest-cohort all `()` | The site uses none of these browser features; deny them all |
| X-Powered-By | *(absent — disabled in 6B-4)* | No framework fingerprint |

## The Content-Security-Policy, directive by directive

```
default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';
img-src 'self' data:; font-src 'self'; connect-src 'self'; media-src 'self';
worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'self';
form-action 'self'; frame-src 'none'; frame-ancestors 'none'
```

- This site loads **no external subresources** — system fonts, no third-party scripts; images (added in Phase 7) are same-origin files — so `'self'` everywhere costs nothing.
- **`script-src 'unsafe-inline'` is a deliberate, documented trade-off.** Next.js static prerendering inlines its flight-data `<script>` blocks (37 on the homepage); blocking inline scripts would break every page. A nonce-based policy would force dynamic rendering and dismantle the approved Cache Components architecture. The residual risk is acceptable because the site has no HTML-injection vector: React escapes all rendered output, and the one raw-HTML emitter (JSON-LD) escapes `<` and is fed only first-party data.
- **Development-only exception (Phase 7):** when the config is loaded by `next dev` (`NODE_ENV=development`), script-src additionally allows `'unsafe-eval'`, because React's development build and Turbopack's dev tooling evaluate code at runtime and the browser blocks them otherwise (the "eval() is not supported in this environment" console error). The production policy above **never** contains `'unsafe-eval'`: the regression test asserts this, and `npm run check:headers` against a production server verifies the served policy. Never add `'unsafe-eval'` to the production policy, and never run a production deployment with `NODE_ENV=development`.
- `style-src 'unsafe-inline'` is retained defensively for framework-injected styles in future Next.js versions; the site's own CSS is a single external file.
- `object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'` close the plugin, clickjacking, base-hijack, and form-exfiltration classes outright.

## Deployment-day addition — HSTS (do NOT enable early)

`Strict-Transport-Security` is intentionally **absent** until the site is live on its confirmed HTTPS domain. Enabling it on the wrong origin or before HTTPS is verified can lock visitors out. On deployment day, after HTTPS is confirmed working on the final domain, add to the same header list in `next.config.ts`:

```
{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }
```

Do **not** add `preload` without a separate owner decision (preload is effectively irreversible). The regression test in `tests/data.test.ts` currently asserts HSTS is absent — update that assertion in the same change that enables it, and re-run `npm run check:headers` against the live origin.

## Cache-Control

Not overridden. The framework already serves fingerprinted static assets immutably and manages HTML caching under Cache Components (`s-maxage` + stale-while-revalidate semantics observed on the served build). No response on this site is sensitive or per-user, so no additional cache restrictions apply.

## If a future feature needs an exception

Adding an external script, font, image host, or embed requires a matching CSP source added here **in the same change**, with the reason recorded in this file. Never loosen `object-src`, `base-uri`, or `frame-ancestors` to make something fit.
