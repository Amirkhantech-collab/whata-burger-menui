# Localhost & home-network guide (Windows)

How to run the Whataburger Menu Guide on your Windows computer, and how to open it from a phone or tablet on the same Wi-Fi. Everything here is for your **local network only** — none of it publishes the site to the internet.

## 1. On your own computer (localhost)

```powershell
npm ci          # first time only — installs the locked dependencies
npm run dev
```

Open **http://localhost:3000**. Stop the server with `Ctrl + C`.

For the optimized production build instead:

```powershell
npm run build
npm run start
```

Same address: **http://localhost:3000**.

## 2. Open it from another device on the same Wi-Fi

The development server already listens on all network interfaces — when it starts it prints a line like:

```
- Network:  http://192.168.1.42:3000
```

That Network address is the one to use on your other device. If you prefer to make the binding explicit, use the project's network script (same server, hostname stated):

```powershell
npm run dev:network
```

### Find your computer's local IPv4 address yourself

1. Open PowerShell on the Windows computer.
2. Run `ipconfig`.
3. Under your Wi-Fi adapter, read the **IPv4 Address** — it usually looks like `192.168.x.x` or `10.0.x.x`.

### On the phone/tablet

1. Connect it to the **same Wi-Fi network** as the computer.
2. Open the browser and go to `http://COMPUTER-IP:3000` — for example `http://192.168.1.42:3000`.
3. Keep the server running on the computer while you browse; closing the PowerShell window stops the site.

### Windows Firewall

The first time Node.js accepts network connections, Windows may ask *"Do you want to allow Node.js to communicate on these networks?"* — tick **Private networks** and click **Allow access**. That is the correct, safe permission for home use.

If you clicked Block (or no prompt appeared and the phone can't connect):

1. Open **Windows Security → Firewall & network protection → Allow an app through firewall**.
2. Find **Node.js JavaScript Runtime** in the list and make sure **Private** is ticked. (If it's missing, click *Allow another app…* and browse to `C:\Program Files\nodejs\node.exe`.)

**Do not turn Windows Firewall off.** The per-app Private-network permission above is all this needs, and it keeps the server unreachable from outside your home network.

## 3. Safety rules for network testing

- The development server is a **testing tool**: it is reachable by anyone on your Wi-Fi while it runs. Stop it (`Ctrl + C`) when you're done.
- **Never** set up router port-forwarding to port 3000, and never use a "public URL"/tunnel tool for this project — that would expose a development server to the internet.
- This changes nothing about production: domain, hosting, and DNS are untouched by local testing.

## 4. Troubleshooting

- **Phone says "site can't be reached"** — check, in order: both devices on the same Wi-Fi · the server is still running on the computer · you used the *current* IPv4 address (it can change when the router restarts — re-run `ipconfig`) · the firewall permission above is set to Private.
- **The address works on the computer but not the phone** — almost always the firewall permission or a different network (for example, the phone on mobile data or a guest Wi-Fi). Guest networks often isolate devices from each other by design.
- **Console warning: "eval() is not supported in this environment"** — fixed in Phase 7: the development server now permits `eval` for React's dev tooling in development mode only. If you still see it, you are running an older copy of the project — use the latest ZIP. The production build never allows it.
- **Hydration warnings.** The two React warnings in the December 26 log contain extra `bis_skin_checked`, `bis_register` and `__processed_…` attributes. The extension ID prefix in the log matches [Urban VPN Proxy](https://chromewebstore.google.com/detail/urban-vpn-proxy/eppiocemhmnlbhjplcgkofciiegomcon). The attribute names alone cannot identify a specific extension. Open the local site with `npm run open:clean -- http://localhost:3001` using the port printed by Next.js. This starts a temporary Chrome profile and leaves your regular settings untouched. To keep using your normal profile, check [Chrome’s extension site access settings](https://support.google.com/chrome_webstore/answer/2664769?hl=en) and reload after restricting the extension. Investigate any warnings that persist in a clean profile.
- **Port 3000 already in use** — an earlier server is still running in another window. Close it, or start on another port: `npm run dev -- -p 3001` and use port 3001 in the addresses above.
