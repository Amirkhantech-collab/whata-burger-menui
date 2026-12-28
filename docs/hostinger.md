# Hostinger shared hosting

The shared-hosting target is a static export for the root of a domain. Build on your computer with Node.js 24 and npm. Upload only the generated ZIP contents. The hosting account needs to serve directory indexes, custom 404 responses and Apache-compatible header rules. The local preview checks the files and applies the generated page policies in Chrome. It cannot verify how your actual hosting account interprets .htaccess.

## Preview

Run these commands from the project directory. Use `npm.cmd` in PowerShell if the execution policy blocks `npm.ps1`.

```powershell
npm ci
npm test
npm run lint
npm run check:freshness
npm run build:hostinger
npm run preview:hostinger
```

Open [the preview](http://127.0.0.1:4173) and run these checks in a second terminal. The automated browser check uses an isolated Chrome profile.

```powershell
npm run check:site -- http://127.0.0.1:4173
npm run check:headers -- http://127.0.0.1:4173
npm run check:browser
```

Stop the preview with Ctrl+C before rebuilding. For ordinary development run `npm run dev`. The separate `npm run build` and `npm run start` pair targets a Node server. Rebuild for your chosen target when switching between them.

## Prepare the public package

1. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin without a trailing slash. Uncomment `NEXT_PUBLIC_CONTACT_EMAIL` and set a monitored public address. Neither value is secret. Contact opens the visitor’s email app.
2. Run `npm run check:env` and resolve any warnings. Check overdue items against the reference restaurant and update only values and dates supported by evidence. The December 26 review could not reconfirm Bacon Blaze Whatachick’n, Sleigh Berry Whatafresher or the White Chocolate Raspberry Shake at store 111. The [seasonal announcement](https://stories.whataburger.com/holidays-four-limited-time-favorites-2026/) gives starting prices for participating locations.
3. Run `npm run build:hostinger` again and repeat the preview checks. Without a real domain and inbox the build produces `build/hostinger-preview.zip` with an HTTP noindex directive. Use **build/hostinger.zip** for publication. Check that this archive was created by the latest build.
4. Keep a backup of the domain’s existing files outside the web root. In Hostinger File Manager extract the release in the domain’s [public_html directory](https://www.hostinger.com/support/1583328-what-to-do-when-a-website-shows-index-of-at-hostinger/). The root should contain index.html, .htaccess, _next, images, menu and the other pages. Keep the nested .htaccess files and Next.js navigation text files. Keep source code, environment files, backups and the ZIP outside the web root.
5. Enable SSL and HTTPS redirection for the canonical domain in hPanel. Redirect any alternate domain to the same origin. Disable HTML minification or script injection that would alter the generated script hashes. Keep HTML and all its security policies together when updating or restoring a backup. Clear host and CDN caches.
6. Replace the example origin below with your live address and repeat the checks.

```powershell
npm run check:site -- https://your-domain.com
npm run check:headers -- https://your-domain.com
npm run check:browser -- https://your-domain.com
```

Verify direct visits to product URLs, the custom 404, search and the public contact address. Confirm HTTPS, compression, asset caching, the absence of a noindex header on public pages and the per-page [script hashes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/script-src) before submitting sitemap.xml to Search Console. Enable HSTS only after validating permanent HTTPS. Use PageSpeed Insights on the live domain for measurements including network latency and hosting.

## Build details

The [Next.js static export](https://nextjs.org/docs/app/guides/static-exports) produces directory indexes with trailing-slash links. The packaging script adds responsive WebP variants, font licenses and request headers. It also provides the dot-separated navigation filenames expected by the browser when Next produces nested paths on Windows. The server can return 404 for missing files without a proxy or a catch-all route. Do not route missing URLs to the homepage.
