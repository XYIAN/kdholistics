// Checks every look a group on the Links page can have, also those Kas does not use yet: it builds a copy of the site
// in .next/looks with made-up links, and opens its Links page on a phone and a computer, in every theme.
// Looks for: rules of accessibility, a page that is too wide, a link too small to press, one the Tab key does not reach
// in her order or without a ring around it, a folded group that does not open with a key, and anything that moves though the visitor asked for stillness.
// Usage: node scripts/check-link-looks.mjs [--pictures]
// Needs `npm install --no-save playwright @axe-core/playwright`. --pictures takes the pictures for docs/components.md.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import sharp from "sharp";
import { themes } from "../src/themes.ts";
import { openSettled, serve } from "./lib/site.mjs";

const picture = { src: "/images/twisted-candles.webp", alt: "Three lit candles in glass holders on a mirrored tray" };
const groups = [
  {
    heading: "Look: cards",
    look: "cards",
    links: [
      { label: "A playlist", link: "https://a.example/1", text: "A sentence about it", icon: "pi pi-headphones" },
      {
        label: "A little shop",
        link: "https://a.example/2",
        text: "Another sentence, a little longer than the first",
        icon: "pi pi-shopping-bag",
      },
    ],
  },
  {
    heading: "Look: rows",
    look: "rows",
    band: true,
    links: [
      { label: "A playlist", link: "https://a.example/3", icon: "pi pi-headphones" },
      {
        label: "A link with a name so long that it needs a second line on a small phone",
        link: "https://a.example/4",
        icon: "pi pi-book",
      },
      { label: "My events", link: "/events", icon: "pi pi-calendar" },
    ],
  },
  {
    heading: "Look: icons",
    look: "icons",
    links: [
      { label: "Music", link: "https://a.example/5", icon: "pi pi-headphones" },
      { label: "Shop", link: "https://a.example/6", icon: "pi pi-shopping-bag" },
      { label: "Videos", link: "https://a.example/7", icon: "pi pi-youtube" },
      { label: "Events", link: "/events", icon: "pi pi-calendar" },
    ],
  },
  {
    heading: "Look: featured",
    look: "featured",
    text: "A sentence under the heading",
    links: [{ label: "One large link", link: "https://a.example/8", text: "A sentence about it", picture }],
  },
  {
    heading: "Look: folded",
    look: "folded",
    text: "A sentence above the links",
    links: [
      { label: "A book", link: "https://a.example/9", icon: "pi pi-book" },
      { label: "Where I like to walk", link: "https://a.example/10", icon: "pi pi-map" },
    ],
  },
  {
    heading: "Look: buttons",
    look: "buttons",
    links: [
      {
        label: "The one that matters most",
        link: "https://a.example/11",
        text: "A sentence about it",
        icon: "pi pi-sparkles",
      },
      {
        label: "A link with a name so long that it needs a second line on a small phone",
        link: "https://a.example/12",
        icon: "pi pi-book",
      },
      { label: "One without an icon", link: "/events" },
    ],
  },
];

const copy = ".next/looks";
fs.rmSync(copy, { recursive: true, force: true });
fs.mkdirSync(copy, { recursive: true });
for (const name of ["src", "public", "next.config.js", "tsconfig.json", "package.json"])
  fs.cpSync(name, `${copy}/${name}`, { recursive: true });
const file = `${copy}/src/content/links.ts`;
const start = "export const linkGroups: LinkGroup[] = ";
const [before, hers] = fs.readFileSync(file, "utf8").split(start);
if (hers === undefined)
  throw new Error(`src/content/links.ts: "${start}" is not there any more, so the examples cannot be put in.`);
fs.writeFileSync(file, `${before}${start}${JSON.stringify(groups)};\n`);
execFileSync(process.execPath, [fs.realpathSync("node_modules/next/dist/bin/next"), "build"], {
  cwd: copy,
  stdio: ["ignore", "ignore", "inherit"],
});

const site = await serve(`${copy}/out`);
const browser = await chromium.launch();
const problems = new Set();
const first = `h2:text-is("${groups[0].heading}")`;

for (const [width, height] of [
  [320, 700],
  [390, 844],
  [1280, 900],
]) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
  const page = await openSettled(context, `${site.url}/links/`);
  await page.addStyleTag({ content: ".ambient { display: none }" }); // axe gives up on contrast above a gradient: scripts/theme.test.mjs works that out
  const say = (words) => problems.add(`${width} px: ${words}`);
  if (!(await page.locator(first).count())) throw new Error("The examples are not on the page.");

  const tryAxe = async () => {
    for (const { id } of themes) {
      await page.evaluate((id) => (document.documentElement.dataset.theme = id), id);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      for (const { help, nodes } of violations) say(`${id}: ${help}: ${nodes[0].html.slice(0, 120)}`);
    }
  };
  await tryAxe();
  const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (wide > 0) say(`the page is ${wide} px wider than the screen`);
  const moves = await page.evaluate(
    () =>
      document.getAnimations().filter((one) => one.playState === "running" && one.effect.target?.closest("main"))
        .length,
  );
  if (moves) say(`${moves} things move`);

  const inClosed = await page.evaluate(() =>
    [...document.querySelectorAll('main [aria-expanded="false"]')]
      .flatMap((one) => [...document.getElementById(one.getAttribute("aria-controls")).querySelectorAll("a")])
      .filter((a) => a.checkVisibility({ visibilityProperty: true }))
      .map((a) => a.textContent),
  );
  if (inClosed.length) say(`the Tab key and screen readers reach "${inClosed[0]}" in a group that is closed`);

  // Every link of the examples, in the order of the file. What opens a folded group comes before its links.
  const expected = groups.flatMap(({ heading, look, links }) => [
    ...(look === "folded" ? [heading] : []),
    ...links.map(({ label }) => label),
  ]);
  await page.evaluate((heading) => {
    const h2 = [...document.querySelectorAll("h2")].find((one) => one.textContent === heading);
    h2.tabIndex = -1;
    h2.focus();
  }, groups[0].heading);
  for (const label of expected) {
    await page.keyboard.press("Tab");
    const on = await page.evaluate(() => {
      const e = document.activeElement;
      const whole = e.matches(".card-link") ? e.closest(".card") : e;
      const { width, height } = whole.getBoundingClientRect();
      const ring = [getComputedStyle(e), getComputedStyle(e, "::after")].some(
        ({ outlineStyle, outlineWidth }) => outlineStyle !== "none" && parseFloat(outlineWidth) >= 2,
      );
      return { words: e.textContent, width, height, ring, opens: e.getAttribute("aria-expanded") };
    });
    if (!on.words.startsWith(label)) say(`the Tab key goes to "${on.words}", and "${label}" comes next in the list`);
    if (Math.min(on.width, on.height) < 44)
      say(`"${label}" is only ${Math.round(on.width)} by ${Math.round(on.height)} px large`);
    if (!on.ring) say(`"${label}" has no ring around it when the Tab key reaches it`);
    if (on.opens === null) continue;
    await page.keyboard.press("Enter");
    await page.waitForTimeout(400); // as long as it takes to unfold
    const open = await page.evaluate(() => document.activeElement.getAttribute("aria-expanded"));
    if (on.opens !== "false" || open !== "true") say(`"${label}" does not open with the Enter key`);
  }
  await tryAxe(); // once more, now that all is open
  await context.close();
}

if (process.argv.includes("--pictures")) {
  const context = await browser.newContext({ viewport: { width: 900, height: 900 }, reducedMotion: "reduce" });
  const page = await openSettled(context, `${site.url}/links/`);
  fs.mkdirSync("docs/pictures", { recursive: true });
  await page.locator(`[aria-expanded="false"]:has-text("Look:")`).click();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(400);
  for (const { heading, look } of groups) {
    const shot = await page.locator(".section", { hasText: heading }).screenshot();
    await sharp(shot).webp({ quality: 80 }).toFile(`docs/pictures/links-${look}.webp`);
  }
}
await browser.close();
site.close();

for (const problem of problems) console.log(`ERROR   ${problem}`);
if (problems.size) process.exitCode = 1;
else console.log(`Checked ${groups.length} looks at 3 widths in ${themes.length} themes.`);
