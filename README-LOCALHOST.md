# Run the Whataburger Menu Guide on your own computer (Windows)

This project is a finished Next.js website. You can run it locally to browse it, inspect it, or develop it further. Nothing in this guide deploys it to the internet.

## Clean browser check

The two React warnings in the December 26 log contain extra `bis_skin_checked`, `bis_register` and `__processed_…` attributes. The extension ID prefix in the log matches [Urban VPN Proxy](https://chromewebstore.google.com/detail/urban-vpn-proxy/eppiocemhmnlbhjplcgkofciiegomcon). The attribute names alone cannot identify a specific extension. Open the local site with `npm run open:clean -- http://localhost:3001` using the port printed by Next.js. This starts a temporary Chrome profile and leaves your regular settings untouched. To keep using your normal profile, check [Chrome’s extension site access settings](https://support.google.com/chrome_webstore/answer/2664769?hl=en) and reload after restricting the extension. Investigate any warnings that persist in a clean profile.

For the shared-hosting build and local preview, follow [the Hostinger guide](docs/hostinger.md).

## What you need

- **Node.js 20.9 or newer** (the project was built and verified on Node 24). If you don't have it: download the **LTS** installer from https://nodejs.org, run it, then close and reopen PowerShell. Check your version any time with:

```powershell
node --version
```

## Steps

1. **Extract the ZIP** to a folder you own, for example `C:\Projects\whataburger-menu-guide`. Avoid extracting into `Downloads` or a folder synced by OneDrive — sync tools can lock files while dependencies install.
2. **Open the extracted folder in PowerShell:** in File Explorer, open the folder, click the address bar, type `powershell`, and press Enter. (Or open PowerShell and `cd` to the folder.)
3. **Install the exact locked dependencies** (needs internet once; takes a minute or two):

```powershell
npm ci
```

`npm ci` installs precisely what `package-lock.json` specifies — the same versions the site was verified with. Do not substitute `npm install` the first time.

4. **Environment variables — optional for local use.** The site runs without any configuration. Two values exist for production (the site's real URL and contact email) and both have placeholder fallbacks that are harmless locally. If you want page canonicals to point at your local address while you browse, create a file named `.env.local` in the project folder containing:

```
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

See `.env.example` for the documented variables. Never put real secrets in this project — it needs none.

5. **Start the site:**

```powershell
npm run dev
```

6. **Open it in your browser:** http://localhost:3000

Stop the server with `Ctrl + C` in PowerShell.

## Optional: run it the way production does

```powershell
npm run build
npm run start
```

Then open http://localhost:3000. This uses the optimized production build (the same build verified in the project reports).

## Optional: open it on your phone (same Wi-Fi)

The dev server prints a `Network:` address when it starts. Use `npm run dev:network` to make the binding explicit, find the computer's IPv4 with `ipconfig`, and open `http://COMPUTER-IP:3000` on the phone — allowing Node.js on **Private** networks if Windows Firewall asks. Full walkthrough: `docs/operations/localhost-and-network-guide.md`.

## Useful checks (all optional)

```powershell
npm test                          # the project's automated test suite (19 tests)
npm run check:env                 # validates the environment configuration
npm run check:freshness           # menu-data review deadlines (30/90/180-day policy)
npm run check:site -- http://localhost:3000     # with the production build running (npm run start)
npm run check:headers -- http://localhost:3000  # verifies the security headers
```

## Troubleshooting

- **`npm` is not recognized** — Node.js isn't installed or PowerShell was open during installation. Install Node.js LTS, then open a *new* PowerShell window.
- **`npm.ps1 cannot be loaded because running scripts is disabled`** — Windows PowerShell's execution policy is blocking npm's script shim. Either use `npm.cmd` in place of `npm` in every command above (for example `npm.cmd ci`), or allow local scripts for your user account once: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` and answer `Y`.
- **`npm ci` fails with `EPERM` or file-lock errors** — an antivirus or a syncing folder (OneDrive/Dropbox) is holding files. Move the project to a plain local folder like `C:\Projects\...`, close other programs, and run `npm ci` again. If a previous partial install is in the way, delete the `node_modules` folder and re-run `npm ci`.
- **`npm ci` says the lockfile is out of sync** — the project's `package.json` or `package-lock.json` was edited. Restore both from the ZIP and re-run; do not delete the lockfile.
- **Port 3000 is already in use** — something else is using it (often an earlier server you left running; close that PowerShell window). Or start on another port: `npm run dev -- -p 3001` and open http://localhost:3001.
- **The page loads but canonical/OG URLs show `whataburger-menu-guide.example.com`** — that's the placeholder fallback doing its job because no environment variable is set. Add the `.env.local` from step 4 and restart the server.
- **Changes to code don't appear** — with `npm run dev` they should appear on refresh. With the production build (`npm run start`), rebuild first: `npm run build`, then restart.

## What's inside

- `app/`, `components/`, `lib/` — the website itself; `lib/menu/` holds the verified menu data.
- `docs/` — strategy, verification evidence for every figure, security and maintenance documentation (`docs/operations/production-owner-runbook.md` is the owner's guide).
- `scripts/` — the maintenance check scripts used above.
- `proxy.ts` — routing protection that makes invalid menu URLs return genuine 404s.
- `tests/` — the automated test suite.
