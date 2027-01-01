// Accessibility check: opens every page of the built site, runs axe (WCAG 2 A and AA rules) in
// every theme, tries the menu and the choices in the footer with a keyboard, and looks whether all that moves can be stilled.
// Usage: node scripts/check-a11y.mjs [--update]
// Needs `npm install --no-save playwright @axe-core/playwright`.
// scripts/known-a11y.json lists the problems that already existed, as "rule: element". Another event or
// another page repeats those and still passes; a new kind of problem fails, for example text that a
// colour change made too pale. Remove an entry when it is fixed. Only the maintainer uses --update.
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { themes } from "../src/themes.ts";
import { checkKeyboard } from "./lib/keyboard.mjs";
import { checkButterfly } from "./lib/butterfly.mjs";
import { checkMovement } from "./lib/movement.mjs";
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
    const classes = [...holder.classList]
      .map((c) => c.replace(/^[A-Za-z0-9]{6}_(?=[a-z])/, ""))
      .sort()
      .join(".");
    return `${classes || holder.tagName.toLowerCase()}${holder === e ? "" : ` ${e.tagName.toLowerCase()}`}`;
  }, selector);

/**
 * Text and buttons that something else lies on top of. axe does not notice these: a whole page once
 * looked empty because its background was in front of it. It looks along every line of words, not at the box
 * around them: a heading is as wide as the page, and the butterfly may sit in the empty part beside its words.
 */
const findCovered = (page) =>
  page.evaluate(() => {
    const covered = [];
    for (const [i, e] of document.querySelectorAll("main :is(h1, h2, h3, h4, p, li, a, button)").entries()) {
      if (!e.textContent.trim() || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
      e.scrollIntoView({ block: "center", behavior: "instant" });
      const lines = [];
      const range = document.createRange();
      const texts = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
      while (texts.nextNode()) {
        if (texts.currentNode.parentElement.getBoundingClientRect().width <= 1) continue; // only for screen readers: nothing to see
        range.selectNodeContents(texts.currentNode);
        lines.push(...[...range.getClientRects()].filter((r) => r.width > 1 && r.height > 1));
      }
      const points = lines.flatMap((r) =>
        Array.from({ length: Math.ceil(r.width / 20) }, (_, i) => [
          r.x + (i + 0.5) * (r.width / Math.ceil(r.width / 20)),
          r.y + r.height / 2,
        ]),
      );
      const top = points
        .map(([x, y]) => document.elementFromPoint(x, y))
        .find(
          (top) =>
            top &&
            !e.contains(top) &&
            !top.contains(e) &&
            !(top.closest(".card-link") && e.closest(".card")?.contains(top)),
        ); // the link of a card lies over the whole card on purpose
      if (!top) continue;
      e.setAttribute("data-covered", i);
      covered.push({
        selector: `[data-covered="${i}"]`,
        text: e.textContent.trim().slice(0, 60),
        by: `<${top.tagName.toLowerCase()} class="${top.getAttribute("class") ?? ""}">`,
      });
    }
    window.scrollTo(0, 0);
    return covered;
  });

const jobs = findRoutes("out").flatMap((route) => Object.keys(VIEWPORTS).map((view) => ({ route, view })));
await pool(jobs, Number(process.env.PAGES_AT_ONCE ?? (process.env.CI ? 4 : 2)), async ({ route, view }) => {
  const context = await browser.newContext({ viewport: VIEWPORTS[view], reducedMotion: "reduce" });
  const page = await openSettled(context, site.url + route);
  // axe gives up on contrast above a gradient. scripts/theme.test.mjs works out the contrast on this layer instead.
  await page.addStyleTag({ content: ".ambient { display: none }" });
  const tryAxe = async (where) => {
    // The booking calendar is another company's page; its problems are not ours to fix.
    const axe = new AxeBuilder({ page }).exclude("iframe");
    const { violations } = await axe.withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    for (const v of violations)
      for (const n of v.nodes) {
        const problem = `${v.id}: ${await nameElement(page, String(n.target[0]))}`;
        if (!found.has(problem))
          found.set(problem, `${where}: ${v.help}. ${n.any[0]?.message ?? ""}\n          ${n.html.slice(0, 160)}`);
      }
  };
  await tryAxe(`${route} (${view})`);
  // The other themes have the same layout, so one width is enough.
  if (view === "desktop")
    for (const { id } of themes.slice(1)) {
      await page.evaluate((id) => (document.documentElement.dataset.theme = id), id);
      await tryAxe(`${route} (${id})`);
    }
  for (const { selector, text, by } of await findCovered(page)) {
    const problem = `covered: ${await nameElement(page, selector)}`;
    if (!found.has(problem))
      found.set(
        problem,
        `${route} (${view}): visitors cannot see or press "${text}", because ${by} lies on top of it.`,
      );
  }
  await context.close();
});
const keyboard = await checkKeyboard(browser, site.url, findRoutes("out"));
const movement = [
  ...(await checkMovement(browser, site.url)),
  ...(await checkButterfly(browser, site.url, findRoutes("out"))),
];
await browser.close();
site.close();

for (const p of keyboard) console.log(`ERROR   keyboard: ${p}`);
for (const p of movement) console.log(`ERROR   movement: ${p}`);
if (keyboard.length || movement.length) process.exitCode = 1;

const fresh = [...found.keys()].filter((p) => !known.has(p)).sort();
if (process.argv.includes("--update")) {
  fs.writeFileSync(knownFile, JSON.stringify([...found.keys()].sort(), null, 2) + "\n");
  console.log(`Wrote ${found.size} known problems to ${knownFile}`);
} else {
  for (const p of [...known].filter((k) => !found.has(k)).sort())
    console.log(`fixed?  ${p} is in scripts/known-a11y.json but was not seen; remove it if it is fixed`);
  for (const p of fresh) console.log(`ERROR   ${p}\n          ${found.get(p)}`);
  if (fresh.length) {
    console.error(
      `\n${fresh.length} new problem(s) that make the site harder to read or use for some visitors. For colours, see docs/theme.md.`,
    );
    process.exitCode = 1;
  } else console.log(`Checked ${jobs.length} page views. Nothing worse than before.`);
}
