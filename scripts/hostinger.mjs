import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, dirname, join } from "node:path";
import sharp from "sharp";
import nextEnv from "@next/env";

const require = createRequire(import.meta.url);
nextEnv.loadEnvConfig(process.cwd(), false);
execFileSync(process.execPath, ["scripts/check-env.mjs"], { stdio: "inherit" });
const preview = !process.env.NEXT_PUBLIC_SITE_URL || !process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
  /(^|\.)example\.com$/i.test(new URL(process.env.NEXT_PUBLIC_SITE_URL).hostname) ||
  /@example\.com$/i.test(process.env.NEXT_PUBLIC_CONTACT_EMAIL);

execFileSync(process.execPath, [require.resolve("next/dist/bin/next"), "build"], {
  env: { ...process.env, HOSTINGER_EXPORT: "1" },
  stdio: "inherit",
});

const root = "out";
const files = readdirSync(root, { recursive: true });
// On Windows Next 16.5.3 can emit nested segment paths. Chrome requests
// the dot-separated names used by the App Router on every platform.
for (const file of files) {
  const path = file.replaceAll("\\", "/");
  const start = path.indexOf("__next.");
  if (start < 0 || !path.endsWith(".txt") || !path.slice(start).includes("/")) continue;
  const alias = path.slice(0, start) + path.slice(start).replaceAll("/", ".");
  if (!existsSync(join(root, alias))) copyFileSync(join(root, file), join(root, alias));
}
const htmlFiles = files.filter(file => file.endsWith(".html"));
const images = new Set();
const common = readFileSync("scripts/hostinger.htaccess", "utf8");
const rules = new Map([[root, preview ? common + '\nHeader always set X-Robots-Tag "noindex"\n' : common]]);

// Each page has different Next.js bootstrap scripts. Permit exactly those inline
// scripts and same-origin bundles. Keep the source HTML unchanged after hashing.
for (const file of htmlFiles) {
  const path = join(root, file);
  const html = readFileSync(path, "utf8");
  if (/bis_skin_checked|bis_register|__processed_|\/_next\/image\?/.test(html)) {
    throw new Error("Unexpected extension attribute or server-only image in " + file);
  }
  for (const [url] of html.matchAll(/\/images\/[a-z0-9-]+-\d+\.webp/g)) images.add(url);
  const hashes = new Set();
  for (const [, attributes, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (!code || /\bsrc=|application\/ld\+json/i.test(attributes)) continue;
    hashes.add("'sha256-" + createHash("sha256").update(code.replace(/\r\n?/g, "\n")).digest("base64") + "'");
  }
  const csp = [
    "default-src 'self'", "script-src 'self' " + [...hashes].join(" "),
    "script-src-attr 'none'", "style-src 'self' 'unsafe-inline'", "img-src 'self' data:",
    "object-src 'none'", "base-uri 'none'", "frame-ancestors 'none'", "frame-src 'none'", "form-action 'self'",
  ].join("; ");
  if (!hashes.size || csp.length > 7500) throw new Error("Inspect the inline scripts on " + file);
  const dir = dirname(path);
  rules.set(dir, (rules.get(dir) ?? "") +
    `\n<Files "${basename(file)}">\n  Header always set Content-Security-Policy "${csp}"\n</Files>\n`);
}
for (const [dir, text] of rules) writeFileSync(join(dir, ".htaccess"), text);

if (images.size === 0) throw new Error("Missing static image references");
// The typeahead and meal planner render thumbnails only after interaction.
for (const file of readdirSync("public/images")) {
  if (!file.endsWith(".jpg")) continue;
  for (const width of [48, 96]) images.add("/images/" + basename(file, ".jpg") + "-" + width + ".webp");
}
const variants = Array.from(images);
for (let i = 0; i < variants.length; i += 4) {
  await Promise.all(variants.slice(i, i + 4).map(async url => {
    const [, name, width] = url.match(/^\/images\/([a-z0-9-]+)-(\d+)\.webp$/);
    const src = join("public", "images", name + ".jpg");
    await sharp(src).resize({ width: Number(width), withoutEnlargement: true })
      .webp({ quality: name === "hero-burger" ? 78 : 73 }).toFile(join(root, url));
  }));
}

const locs = [...readFileSync("out/sitemap.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)];
if (!locs.length || !existsSync("out/404.html")) throw new Error("Sitemap or 404 page missing");
for (const [, loc] of locs) {
  const html = readFileSync(join(root, new URL(loc).pathname, "index.html"), "utf8");
  if (!html.includes(`rel="canonical" href="${loc}"`) || (html.match(/<h1\b/g) ?? []).length !== 1) {
    throw new Error("Check canonical URL and heading on " + loc);
  }
}
console.log(`Checked ${locs.length} sitemap pages, generated ${variants.length} responsive WebP files.`);
for (const family of ["@fontsource/anton", "@fontsource-variable/dm-sans"]) {
  copyFileSync(join("node_modules", family, "LICENSE"), join(root, basename(family) + "-license.txt"));
}
mkdirSync("build", { recursive: true });
const archive = preview ? "hostinger-preview.zip" : "hostinger.zip";
if (process.platform === "win32") {
  execFileSync("tar.exe", ["-a", "-cf", join("build", archive), "-C", root, "."]);
} else {
  // Write a new archive to avoid keeping stale files when re-packaging.
  const zip = execFileSync("zip", ["-qr", "-", "."], { cwd: root, maxBuffer: 100 * 1024 * 1024 });
  writeFileSync(join("build", archive), zip);
}
console.log("Created build/" + archive);
if (preview) console.warn("Preview only (noindex). Set the production domain and public contact inbox before uploading.");
else console.log("Extract at the Hostinger domain root. Keep all .htaccess files.");
