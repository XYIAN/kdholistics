// Accessibility check: opens every page of the built site and runs axe (WCAG 2 A and AA rules).
// Usage: node scripts/check-a11y.mjs [--update]
// Needs `npm install --no-save playwright @axe-core/playwright`.
// scripts/known-a11y.json lists the problems that already existed, as "rule: element". Another event or
// another page repeats those and still passes; a new kind of problem fails, for example text that a
// colour change made too pale. Remove an entry when it is fixed. Only the maintainer uses --update.
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { VIEWPORTS, findRoutes, openSettled, pool, serve } from "./lib/site.mjs";

const knownFile = path.resolve("scripts/known-a11y.json");
const known = new Set(fs.existsSync(knownFile) ? JSON.parse(fs.readFileSync(knownFile, "utf8")) : []);
const site = await serve("out");
const browser = await chromium.launch();
const found = new Map(); // problem -> where and why

/** Names an element by its own classes, or its nearest parent's, leaving out generated parts. */
const nameElement = (page, selector) =>
  page.evaluate((selector) => {
    const e = document.querySelector(selector);
    if (!e || e === document.documentElement) return "page";
    const holder = e.closest("[class]") ?? e;
    const classes = [...holder.classList].map((c) => c.replace(/^[A-Za-z0-9]{6}_(?=[a-z])/, "")).sort().join(".");
    return `${classes || holder.tagName.toLowerCase()}${holder === e ? "" : ` ${e.tagName.toLowerCase()}`}`;
  }, selector);

const jobs = findRoutes("out").flatMap((route) => Object.keys(VIEWPORTS).map((view) => ({ route, view })));
await pool(jobs, Number(process.env.PAGES_AT_ONCE ?? (process.env.CI ? 4 : 2)), async ({ route, view }) => {
  const context = await browser.newContext({ viewport: VIEWPORTS[view], reducedMotion: "reduce" });
  const page = await openSettled(context, site.url + route);
  // The booking calendar is another company's page; its problems are not ours to fix.
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).exclude("iframe").analyze();
  for (const v of violations)
    for (const n of v.nodes) {
      const problem = `${v.id}: ${await nameElement(page, String(n.target[0]))}`;
      if (!found.has(problem)) found.set(problem, `${route} (${view}): ${v.help}. ${n.any[0]?.message ?? ""}\n          ${n.html.slice(0, 160)}`);
    }
  await context.close();
});
await browser.close();
site.close();

const fresh = [...found.keys()].filter((p) => !known.has(p)).sort();
if (process.argv.includes("--update")) {
  fs.writeFileSync(knownFile, JSON.stringify([...found.keys()].sort(), null, 2) + "\n");
  console.log(`Wrote ${found.size} known problems to ${knownFile}`);
} else {
  for (const p of [...known].filter((k) => !found.has(k)).sort()) console.log(`fixed?  ${p} is in scripts/known-a11y.json but was not seen; remove it if it is fixed`);
  for (const p of fresh) console.log(`ERROR   ${p}\n          ${found.get(p)}`);
  if (fresh.length) {
    console.error(`\n${fresh.length} new problem(s) that make the site harder to read or use for some visitors. For colours, see docs/theme.md.`);
    process.exitCode = 1;
  } else console.log(`Checked ${jobs.length} page views. Nothing worse than before.`);
}
