// Takes a desktop and a phone screenshot of every page of the built site (out/).
// Used by CI so a change can be reviewed by eye without a Netlify deploy preview.
// Usage: node scripts/screenshots.mjs [outputDir]   (needs `npm i --no-save playwright` and a built out/)
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { chromium } from "playwright";

const outDir = path.resolve("out");
const shotDir = path.resolve(process.argv[2] ?? "screenshots");
const routes = ["/", "/about/", "/services/", "/services/energy-work/", "/services/holistic-healing/", "/services/wellness-coaching/", "/services/moon-circles/", "/events/", "/events/moonCircles/", "/credentials/", "/links/", "/social/", "/contact/"];
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".json": "application/json", ".txt": "text/plain" };

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let file = path.join(outDir, p);
  if (!file.startsWith(outDir)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  if (!fs.existsSync(file)) { res.writeHead(404).end("not found"); return; }
  res.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" }).end(fs.readFileSync(file));
});
await new Promise((r) => server.listen(0, r));
const base = `http://localhost:${server.address().port}`;

fs.mkdirSync(shotDir, { recursive: true });
const browser = await chromium.launch();
for (const [name, viewport] of [["desktop", { width: 1280, height: 900 }], ["phone", { width: 390, height: 844 }]]) {
  const context = await browser.newContext({ viewport, reducedMotion: "reduce" });
  for (const route of routes) {
    const page = await context.newPage();
    await page.goto(base + route, { waitUntil: "load" });
    await page.waitForTimeout(3500); // loading screen
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 100)); }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(500);
    const file = `${name}${route === "/" ? "_home" : route.replace(/\/$/, "").replace(/\//g, "_")}.png`;
    await page.screenshot({ path: path.join(shotDir, file), fullPage: true });
    await page.close();
  }
  await context.close();
}
await browser.close();
server.close();
console.log(`Wrote ${fs.readdirSync(shotDir).length} screenshots to ${shotDir}`);
