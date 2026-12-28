// Loopback-only preview of the exported files. No server code goes into public_html.
import { createServer } from "node:http";
import { readFileSync, readdirSync } from "node:fs";
import { basename, dirname, extname, join } from "node:path";
import { gzipSync } from "node:zlib";

const types = {
  ".html": "text/html; charset=utf-8", ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml", ".css": "text/css", ".js": "text/javascript",
  ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2",
  ".ico": "image/x-icon", ".svg": "image/svg+xml", ".json": "application/json",
};
const files = new Map();
for (const file of readdirSync("out", { recursive: true })) {
  if (Object.hasOwn(types, extname(file))) files.set("/" + file.replaceAll("\\", "/"), join("out", file));
}
const globalRules = readFileSync("out/.htaccess", "utf8");
const headers = Object.fromEntries([...globalRules.matchAll(/^Header always set (\S+) "(.+)"$/gm)].map(m => m.slice(1)));
const server = createServer((request, response) => {
  const path = request.url.split("?")[0];
  if (!path.endsWith("/") && files.has(path + "/index.html")) {
    response.writeHead(301, { Location: path + "/" }).end();
    return;
  }
  const file = files.get(path.endsWith("/") ? path + "index.html" : path);
  const resolved = file ?? "out/404.html";
  const ext = extname(resolved);
  let data = readFileSync(resolved);
  const extra = {};
  if (ext === ".html") {
    const rules = readFileSync(join(dirname(resolved), ".htaccess"), "utf8");
    const section = rules.split(`<Files "${basename(resolved)}">`)[1];
    const policy = section?.match(/Content-Security-Policy "(.+)"/)?.[1];
    if (policy) extra["Content-Security-Policy"] = policy;
  }
  if (/gzip/.test(request.headers["accept-encoding"]) && /\.(html|css|js|txt|xml)$/.test(resolved)) {
    data = gzipSync(data);
    extra["Content-Encoding"] = "gzip";
  }
  response.writeHead(file ? 200 : 404, { ...headers, ...extra, "Content-Type": types[ext], "Content-Length": data.length });
  response.end(data);
});
server.listen(4173, "127.0.0.1", () => console.log("Hostinger preview at http://127.0.0.1:4173"));
