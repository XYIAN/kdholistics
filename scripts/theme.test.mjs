// Run with: npm test. What docs/theme.md promises: every theme can be read, and no colour is written anywhere else.
import assert from "node:assert/strict";
import { globSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import * as sass from "sass";
import { themes as listed } from "../src/themes.ts";

const root = new URL("..", import.meta.url).pathname;
const { css } = sass.compile(`${root}src/styles/index.scss`);
const themes = Object.fromEntries(
  [...css.matchAll(/:root\[data-theme="?([\w-]+)"?\]\s*{([^}]*)}/g)].map(([, id, body]) => [
    id,
    Object.fromEntries([...body.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6});/gi)].map(([, name, value]) => [name, value])),
  ]),
);

const light = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [high, low] = [light(a), light(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
};

const COLOUR_NAMES =
  "aliceblue|antiquewhite|aqua|aquamarine|azure|beige|bisque|black|blanchedalmond|blue|blueviolet|brown|burlywood|cadetblue|chartreuse|chocolate|coral|cornflowerblue|cornsilk|crimson|cyan|(?:dark|light|medium)?(?:blue|cyan|goldenrod|goldenrodyellow|gr[ae]y|green|pink|coral|salmon|orchid|purple|turquoise|yellow)|darkkhaki|darkmagenta|darkolivegreen|darkorange|darkred|(?:dark|medium)?(?:sea|spring)green|lightseagreen|(?:dark|light|medium)?slate(?:blue|gr[ae]y)|darkviolet|deeppink|(?:deep|light)?skyblue|dimgr[ae]y|dodgerblue|firebrick|floralwhite|forestgreen|fuchsia|gainsboro|ghostwhite|gold|greenyellow|honeydew|hotpink|indianred|indigo|ivory|khaki|lavender|lavenderblush|lawngreen|lemonchiffon|lightsteelblue|lime|limegreen|linen|magenta|maroon|mediumaquamarine|mediumvioletred|midnightblue|mintcream|mistyrose|moccasin|navajowhite|navy|oldlace|olive|olivedrab|orange|orangered|palegoldenrod|palegreen|paleturquoise|palevioletred|papayawhip|peachpuff|peru|plum|powderblue|rebeccapurple|red|rosybrown|royalblue|saddlebrown|sandybrown|seashell|sienna|silver|snow|steelblue|tan|teal|thistle|tomato|violet|wheat|white|whitesmoke|yellowgreen";

/** WCAG AA: 4.5 for text, 3 for the edges of controls and the focus ring. */
const PAIRS = [
  ["text", "band", 4.5],
  ["text-soft", "band", 4.5],
  ["link", "band", 4.5],
  ["control-edge", "band", 3],
  ["focus", "band", 3],
  ["text", "page", 4.5],
  ["text", "surface", 4.5],
  ["text-soft", "page", 4.5],
  ["text-soft", "surface", 4.5],
  ["link", "page", 4.5],
  ["link", "surface", 4.5],
  ["on-accent", "accent", 4.5],
  ["control-edge", "page", 3],
  ["control-edge", "surface", 3],
  ["focus", "page", 3],
  ["focus", "surface", 3],
];

test("the contrast sum is right", () => {
  assert.equal(contrast("#000000", "#ffffff"), 21);
  assert.ok(contrast("#767676", "#ffffff") >= 4.5 && contrast("#777777", "#ffffff") < 4.5);
});

test("every theme that can be picked has a palette, and the other way round", () => {
  assert.deepEqual(listed.map(({ id }) => id).sort(), Object.keys(themes).sort());
  assert.equal(new Set(listed.map(({ name }) => name)).size, listed.length);
  // The page is light with dark text, or the other way round, as the name says. The header button relies on it.
  for (const [id, { page, text }] of Object.entries(themes)) {
    assert.match(id, /^(?:[a-z0-9]+-)*(?:light|dark)$/, `${id}: an id is "<family>-light" or "<family>-dark"`);
    const mode = id.split("-").at(-1);
    const partner = id.replace(/\w+$/, mode === "light" ? "dark" : "light");
    assert.ok(themes[partner], `${id} needs ${partner}, for the button in the header`);
    assert.equal(light(page) > light(text), mode === "light", id);
    assert.match(css, new RegExp(`data-theme="?${id}"?\\]\\s*{\\s*color-scheme: ${mode};`), id);
  }
});

test("every palette is a theme, and all have the same colours", () => {
  const files = readdirSync(`${root}src/styles/themes/palettes`).map((f) => f.replace(/^_|\.scss$/g, ""));
  assert.ok(files.length >= 2);
  assert.deepEqual(Object.keys(themes).sort(), files.sort());
  const names = Object.keys(themes[files[0]]).sort();
  for (const [id, colours] of Object.entries(themes)) {
    assert.deepEqual(Object.keys(colours).sort(), names, id);
    const written = readFileSync(`${root}src/styles/themes/palettes/_${id}.scss`, "utf8").matchAll(
      /"([\w-]+)":\s*(#[0-9a-f]{6})/gi,
    );
    assert.deepEqual(
      colours,
      Object.fromEntries([...written].map(([, name, value]) => [name, value])),
      `${id} shows the colours of another palette`,
    );
  }
});

/** Words on a photo lie on a shade. Even a white spot of the photo under it leaves them readable: see _photo-top.scss. */
const mix = (a, b, part) =>
  `#${[1, 3, 5]
    .map((i) =>
      Math.round(parseInt(a.slice(i, i + 2), 16) * part + parseInt(b.slice(i, i + 2), 16) * (1 - part))
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
const shades = [
  ...(css.match(/\.photo-top \.words\s*{[^}]*}/)?.[0] ?? "").matchAll(/var\(--photo-shade\) (\d+)%/g),
].map((m) => Number(m[1]) / 100);
PAIRS.push(["on-photo", "photo", 4.5]);

test("words on a photo have a shade under them", () => {
  assert.ok(shades.length > 1, "no shade in _photo-top.scss");
  const [, above, fade] =
    css.match(/\.photo-top \.words\s*{[^}]*padding: ([\d.]+)rem[^}]*calc\(100% - ([\d.]+)rem\)/) ?? [];
  assert.ok(
    Number(above) >= Number(fade),
    `the words start ${above}rem down, where the shade needs ${fade}rem to become dark enough`,
  );
});

/**
 * Where the light behind the page is strongest: both pools on top of each other, and for words a speck in them.
 * A speck is three pixels wide, so it can sit behind a letter, but never behind the edge of a whole button.
 */
const strength = (name) => Number(css.match(new RegExp(`--ambient-${name}: (\\d+)%`))?.[1]) / 100;
const lit = ({ page, glow }, least) =>
  ["light", "light", ...(least > 3 ? ["specks"] : [])].reduce((under, name) => mix(glow, under, strength(name)), page);

test("words can be read where the light behind the page is strongest", (t) => {
  assert.ok(
    strength("light") >= 0 && strength("specks") >= 0,
    "--ambient-light and --ambient-specks in _tokens.scss are percentages",
  );
  for (const [id, colours] of Object.entries(themes))
    for (const [front, , least] of PAIRS.filter(([, back]) => back === "page")) {
      const ratio = contrast(colours[front], lit(colours, least));
      t.diagnostic(`${id}, ${front} on the light: ${ratio.toFixed(2)}, needs ${least}`);
      assert.ok(
        ratio >= least,
        `${id}: ${front} on the light behind the page: ${ratio.toFixed(2)}, needs ${least}. Make --ambient-light or --ambient-specks weaker.`,
      );
    }
});

test("what moves by itself stays behind, takes no clicks, and moves nothing else", () => {
  const rule = css.match(/\.ambient {([^}]*)}/)?.[1] ?? "";
  for (const line of ["position: fixed", "z-index: -1", "pointer-events: none"])
    assert.ok(rule.includes(line), `.ambient needs "${line}"`);
  const endless = [...css.matchAll(/([^{}]+){[^{}]*animation:[^;]*infinite/g)].map(([, selector]) => selector.trim());
  assert.ok(endless.length > 0, "nothing moves");
  for (const selector of endless) assert.match(selector, /^\.(ambient|butterfly)\b/, `${selector} never stops moving`);
  for (const [, name, steps] of css.matchAll(/@keyframes ([\w-]+)\s*{((?:[^{}]*{[^{}]*})*)/g))
    for (const [, property] of steps.matchAll(/([\w-]+):/g))
      assert.equal(property, "transform", `@keyframes ${name} changes ${property}`);
});

for (const [id, colours] of Object.entries(themes))
  test(`${id}: every pair of colours can be read`, (t) => {
    for (const [front, back, least] of PAIRS) {
      const ratio = contrast(
        colours[front],
        { ...colours, photo: mix(colours["photo-shade"], "#ffffff", Math.min(1, ...shades)) }[back],
      );
      t.diagnostic(`${id}, ${front} on ${back}: ${ratio.toFixed(2)}, needs ${least}`);
      assert.ok(ratio >= least, `${front} on ${back}: ${ratio.toFixed(2)}, needs ${least}`);
    }
  });

test("colours are written in the palettes and nowhere else", () => {
  const files = globSync("src/**/*.{scss,css,ts,tsx}", { cwd: root }).filter(
    (f) => !f.includes("palettes") && !f.startsWith("src/content/"),
  ); // "Suite #200" is no colour.
  assert.ok(files.length > 10);
  for (const file of files) {
    const found = readFileSync(root + file, "utf8").match(
      /#[0-9a-f]{3,8}\b(?=[;,"'\s)}])|\b(rgb|hsl|oklch|oklab|lab|lch)a?\(/gi,
    );
    assert.equal(found, null, `${file}: ${found}`);
  }
});

test("no colour is written by its name", () => {
  const names = new RegExp(`(?<![\\w-])(${COLOUR_NAMES})(?![\\w-])`, "i");
  assert.match("0 0 1px hotpink", names);
  assert.doesNotMatch("var(--red) white-space", names);
  for (const [line, property, value] of css.matchAll(/([\w-]+):\s*([^;{}]+)[;}]/g))
    if (!/^(--font|font|content|grid|animation)/.test(property)) assert.doesNotMatch(value, names, line);
  for (const file of globSync("src/**/*.tsx", { cwd: root }))
    for (const [line, value] of readFileSync(root + file, "utf8").matchAll(
      /(?:color|background|fill|stroke)\w*\s*[:=]\s*{?["'`]([^"'`]*)/gi,
    ))
      assert.doesNotMatch(value, names, `${file}: ${line}`);
});

test("visitors who have not picked a theme see the one their device is set to", () => {
  const declared = (selector) =>
    css
      .match(new RegExp(`(?:^|[{}])\\s*${selector}\\s*{([^}]*--page:[^}]*)}`))?.[1]
      .replace(/\s+/g, " ")
      .trim();
  const theme = (id) => declared(`:root\\[data-theme="?${id}"?\\]`);
  const family = listed[0].id.replace(/-light$/, "");
  assert.ok(
    theme(`${family}-light`) && theme(`${family}-dark`),
    "the first in the list is a light one with a dark partner",
  );
  assert.equal(declared(":root"), theme(`${family}-light`));
  assert.equal(
    declared("@media \\(prefers-color-scheme: dark\\)\\s*{\\s*:root:not\\(\\[data-theme\\]\\)"),
    theme(`${family}-dark`),
  );
});

test("every icon that is used exists", () => {
  const drawn = new Set(
    [...readFileSync(`${root}node_modules/primeicons/primeicons.css`, "utf8").matchAll(/\.(pi-[\w-]+):+before/g)].map(
      (m) => m[1],
    ),
  );
  const used = globSync("src/**/*.{ts,tsx}", { cwd: root }).flatMap((file) =>
    [...readFileSync(root + file, "utf8").matchAll(/\bpi (pi-[\w-]+)/g)].map((m) => [file, m[1]]),
  );
  assert.ok(drawn.size > 200 && used.length > 10);
  for (const [file, icon] of used)
    assert.ok(drawn.has(icon), `${file}: there is no icon ${icon}, so nothing would show`);
});

test("every custom property that is used exists", () => {
  const defined = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]))
    .add("--font-text")
    .add("--font-display"); // from src/styles/fonts.ts;
  for (const [, name] of css.matchAll(/var\((--[\w-]+)/g)) assert.ok(defined.has(name), name);
});

test("no custom property inside a media query, where it never works", () => {
  assert.doesNotMatch(css, /@media[^{]*var\(/);
});
