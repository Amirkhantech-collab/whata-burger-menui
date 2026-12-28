import { chromium } from "playwright-core";

// Temporary browser profile. The user's regular extensions and settings stay untouched.
const url = new URL(process.argv[2] ?? "http://localhost:3000");
if (!["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) || url.protocol !== "http:") {
  throw new Error("Use the local URL printed by npm run dev.");
}
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || "chrome", headless: false });
try {
  const page = await browser.newPage({ viewport: null });
  page.on("console", message => {
    if (message.type() === "error") console.error(message.text());
  });
  await page.goto(url.href);
  await page.waitForEvent("close", { timeout: 0 });
} finally {
  await browser.close();
}
