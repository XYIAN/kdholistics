// Checks the About and the Contact page of the built site in a browser: Kas's words are there without a script,
// Instagram and her email are the ways to reach her, no page of the site shows another email address, and nothing is too wide or too pale, on a phone and in every theme.
// On the home page it looks at the photos above the Social button: all there, described, whole, and none sticks out.
// Usage, after `npm run build`: node scripts/check-about-contact.mjs [about|contact]
// Needs `npm install --no-save playwright`.
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { themes } from "../src/themes.ts";
import { allContent } from "./lib/content.mjs";
import { findRoutes, openSettled, pool, serve } from "./lib/site.mjs";

const content = Object.fromEntries(await allContent());
const INSTAGRAM = "https://instagram.com/holistickas";
const pages = {
  about: { words: content["src/content/about.ts"], title: "Heart of HolisticKas", band: true, pictures: 2 },
  contact: { words: content["src/content/contact.ts"], title: "Connect", band: false, pictures: 1 },
};
const chosen = process.argv[2] ? [process.argv[2]] : Object.keys(pages);
const WIDTHS = [320, 375, 768, 1440];

const problems = [];
const plain = (text) => text.replace(/\*/g, "").replace(/\s+/g, " ").trim();
/** Every sentence in a content file; an address or a channel's name is not one. */
const texts = (value) =>
  typeof value === "string"
    ? [value]
    : value && typeof value === "object"
      ? Object.entries(value).flatMap(([key, inside]) => (["src", "channel"].includes(key) ? [] : texts(inside)))
      : [];

// One address, the one in contact-details.ts (issue #52).
const email = content["src/content/contact-details.ts"].channels.email.link;
for (const route of findRoutes("out")) {
  const html = fs.readFileSync(path.join("out", route, "index.html"), "utf8");
  const others = [...html.matchAll(/(?:mailto:)?([\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,})/gi)]
    .map(([, address]) => address)
    .filter((address) => `mailto:${address}` !== email);
  if (others.length) problems.push(`${route} shows another email address: ${others[0]}`);
  if (["about", "contact", "social"].includes(route.replaceAll("/", "")) && !html.includes(`href="${email}"`))
    problems.push(`${route} has no link to ${email}`);
}

const site = await serve("out");
const browser = await chromium.launch();

for (const name of chosen) {
  const { words, title, band, pictures } = pages[name];
  const expect = (ok, message) => ok || problems.push(`/${name}: ${message}`);

  // What search engines and visitors without scripts get.
  const quiet = await browser.newContext({ javaScriptEnabled: false });
  const still = await quiet.newPage();
  await still.goto(`${site.url}/${name}/`);
  const read = plain(await still.locator("main").innerText());
  const head = plain(
    `${await still.title()} ${await still.locator('meta[name="description"]').getAttribute("content")}`,
  );
  const described = await still.locator("main img").evaluateAll((all) => all.map((e) => e.alt));
  for (const text of texts(words))
    expect(
      [read, head, ...described].some((place) => place.includes(plain(text))),
      `the page does not show "${text.slice(0, 70)}"`,
    );
  const titles = await still.locator("h1").allInnerTexts();
  expect(
    titles.length === 1 && titles[0] === title,
    `the main heading is ${JSON.stringify(titles)}, not only "${title}"`,
  );
  const reach = still.locator(`main a[href="${INSTAGRAM}"]`);
  expect((await reach.count()) === 1, `there is not exactly one link to ${INSTAGRAM}`);
  if (await reach.count()) {
    expect(
      (await reach.first().getAttribute("target")) === "_blank" &&
        /noopener/.test(await reach.first().getAttribute("rel")),
      "the link to Instagram does not open safely in a new tab",
    );
    expect(/Instagram/.test(await reach.first().textContent()), "the link to Instagram does not say where it goes");
  }
  expect((await still.locator(`main a[href="${email}"]`).count()) === 1, `there is not exactly one link to ${email}`);
  expect(
    (await still.locator("main :is(form, input, textarea, iframe, .calendar)").count()) === 0,
    "there is a form or a calendar",
  );
  expect(
    described.length === pictures && described.every(Boolean),
    `there are ${described.length} pictures, not ${pictures}, or one has no description`,
  );
  await quiet.close();

  // Two pages at a time, each opened once and looked at in every theme: a theme only changes the colours.
  await pool(WIDTHS, 2, async (width) => {
    const context = await browser.newContext({ viewport: { width, height: 800 }, reducedMotion: "reduce" });
    const page = await openSettled(context, `${site.url}/${name}/`);
    for (const { id } of themes) {
      const where = `${width} px, ${id}`;
      await page.evaluate((id) => (document.documentElement.dataset.theme = id), id);
      const seen = await page.evaluate(() => {
        // The canvas turns any way of writing a colour into numbers.
        const pen = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", {
          willReadFrequently: true,
        });
        const light = (colour) => {
          pen.fillStyle = colour;
          pen.fillRect(0, 0, 1, 1);
          const [r, g, b] = [...pen.getImageData(0, 0, 1, 1).data]
            .map((c) => c / 255)
            .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        const contrast = (a, b) => {
          const [high, low] = [light(a), light(b)].sort((x, y) => y - x);
          return (high + 0.05) / (low + 0.05);
        };
        const band = document.querySelector("main .band");
        const colour = (e, what) => getComputedStyle(e)[what];
        return {
          tooWide: document.documentElement.scrollWidth - innerWidth,
          outside: [...document.querySelectorAll("main :is(h1, h2, p, a, img)")]
            .filter((e) => e.getBoundingClientRect().right > innerWidth + 1 || e.getBoundingClientRect().left < -1)
            .map((e) => e.tagName),
          missing: [...document.querySelectorAll("main img")].filter((e) => !e.naturalWidth).length,
          reach: [...document.querySelectorAll("main a.button")].filter(
            (e) => e.checkVisibility() && e.getBoundingClientRect().width > 0,
          ).length,
          small: [...document.querySelectorAll("main a.button, main a.button-quiet")].filter(
            (e) => e.getBoundingClientRect().height < 44,
          ).length,
          band: band && {
            words: Math.min(
              ...[...band.querySelectorAll("h2, p")].map((e) =>
                contrast(colour(e, "color"), colour(band, "backgroundColor")),
              ),
            ),
            button: Math.min(
              ...[...band.querySelectorAll("a.button")].map((e) =>
                contrast(colour(e, "color"), colour(e, "backgroundColor")),
              ),
            ),
            differs: colour(band, "backgroundColor") !== colour(document.body, "backgroundColor"),
          },
        };
      });
      expect(
        seen.tooWide <= 0 && !seen.outside.length,
        `${where}: something is wider than the screen (${seen.outside.join(", ") || `${seen.tooWide} px`})`,
      );
      expect(!seen.missing, `${where}: a picture does not load`);
      expect(seen.reach === 1, `${where}: there is not exactly one filled button, the way to reach her`);
      expect(!seen.small, `${where}: a button is too small for a finger`);
      if (band) {
        expect(seen.band, `${where}: the darker band is missing`);
        if (seen.band) {
          expect(seen.band.differs, `${where}: the band has the colour of the page`);
          expect(
            seen.band.words >= 4.5,
            `${where}: the words in the band have a contrast of ${seen.band.words.toFixed(2)}, needs 4.5`,
          );
          expect(
            seen.band.button >= 4.5 && Number.isFinite(seen.band.button),
            `${where}: the button in the band has a contrast of ${seen.band.button.toFixed(2)}, needs 4.5`,
          );
        }
      }
      if (process.env.PICTURES) {
        fs.mkdirSync(process.env.PICTURES, { recursive: true });
        await page.screenshot({ path: `${process.env.PICTURES}/${name}-${width}-${id}.png`, fullPage: true });
      }
    }
    await context.close();
  });
}

// Words beside the portrait on About need room for some seven words a line, or they are tiring to read.
if (chosen.includes("about"))
  await pool([1024, 1100, 1200, 1280, 1360, 1440, 1920], 2, async (width) => {
    const context = await browser.newContext({ viewport: { width, height: 800 }, reducedMotion: "reduce" });
    const page = await openSettled(context, `${site.url}/about/`);
    const room = await page.evaluate(() => {
      const [photo, words] = [".portrait", ".portrait + p"].map((part) =>
        document.querySelector(part).getBoundingClientRect(),
      );
      return photo.top < words.bottom && photo.bottom > words.top + 8 ? photo.left - words.left : words.width;
    });
    if (room < 360)
      problems.push(
        `/about: ${width} px: only ${Math.round(room)} px for the words beside the portrait; they need 360`,
      );
    await context.close();
  });

const row = content["src/content/images.ts"].siteImages.social;
if (!process.argv[2])
  await pool(WIDTHS, 2, async (width) => {
    const context = await browser.newContext({ viewport: { width, height: 800 }, reducedMotion: "reduce" });
    const page = await openSettled(context, `${site.url}/`);
    for (const { id } of themes) {
      await page.evaluate((id) => (document.documentElement.dataset.theme = id), id);
      const shown = await page.locator(".social-photos img").evaluateAll(async (all) => {
        for (const img of all) img.loading = "eager";
        await Promise.all(all.map((img) => img.decode().catch(() => {})));
        return all.map((img) => ({
          src: new URL(img.src).pathname,
          alt: img.alt,
          loaded: img.naturalWidth > 0,
          box: img.getBoundingClientRect().toJSON(),
          shape: img.naturalWidth / img.naturalHeight,
        }));
      });
      const where = `/: ${width} px, ${id}`;
      if (shown.map(({ src, alt }) => src + alt).join() !== row.map(({ src, alt }) => src + alt).join())
        problems.push(`${where}: the photos above the Social button are not those in images.ts`);
      for (const { src, loaded, box, shape } of shown) {
        if (!loaded) problems.push(`${where}: ${src} does not load`);
        if (box.width < 100 || box.left < 0 || box.right > width)
          problems.push(`${where}: ${src} sticks out, or is too small`);
        if (Math.abs(box.width / box.height - shape) > 0.02)
          problems.push(`${where}: ${src} is cut off; it has to be upright, 4 by 5`);
      }
    }
    await context.close();
  });

await browser.close();
site.close();
for (const problem of problems) console.log(`ERROR   ${problem}`);
if (problems.length) {
  console.error(`\n${problems.length} problem(s).`);
  process.exitCode = 1;
} else
  console.log(
    `Checked ${chosen.join(" and ")}${process.argv[2] ? "" : ", and the photos on Home,"} at ${WIDTHS.join(", ")} px in ${themes.length} themes. OK`,
  );
