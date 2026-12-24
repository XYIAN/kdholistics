// Takes a desktop, a tablet and a phone picture of every page of a built site.
// Usage: node scripts/screenshots.mjs <pictures folder> [built site, default out]
// Needs `npm install --no-save playwright`. CI runs it, so a change can be judged by eye
// without a Netlify deploy preview.
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { VIEWPORTS, findRoutes, openSettled, pool, routeName, serve } from "./lib/site.mjs";

const shotDir = path.resolve(process.argv[2] ?? "screenshots");
const outDir = path.resolve(process.argv[3] ?? "out");
fs.mkdirSync(shotDir, { recursive: true });

const site = await serve(outDir);
const browser = await chromium.launch();
const contexts = {};
for (const [name, viewport] of Object.entries(VIEWPORTS)) contexts[name] = await browser.newContext({ viewport, reducedMotion: "reduce" });

const jobs = findRoutes(outDir).flatMap((route) => Object.keys(VIEWPORTS).map((view) => ({ route, view })));
await pool(jobs, Number(process.env.PAGES_AT_ONCE ?? (process.env.CI ? 4 : 2)), async ({ route, view }) => {
  const page = await openSettled(contexts[view], site.url + route);
  // The background picture is fixed to the window, so a full-page picture would be white below the first screen.
  await page.evaluate(() => {
    const height = `${document.documentElement.scrollHeight}px`;
    for (const e of document.querySelectorAll(".global-background, .global-overlay")) e.style.height = height;
  });
  await page.screenshot({ animations: "disabled", path: path.join(shotDir, `${routeName(route)}__${view}.png`), fullPage: true });
  await page.close();
});

await browser.close();
site.close();
console.log(`Wrote ${jobs.length} pictures to ${shotDir}`);
