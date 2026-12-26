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
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [high, low] = [light(a), light(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
};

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
    const written = readFileSync(`${root}src/styles/themes/palettes/_${id}.scss`, "utf8").matchAll(/"([\w-]+)":\s*(#[0-9a-f]{6})/gi);
    assert.deepEqual(colours, Object.fromEntries([...written].map(([, name, value]) => [name, value])), `${id} shows the colours of another palette`);
  }
});

/** The light behind the top of a page, where it is strongest: see _page-top.scss. */
const mix = (a, b, part) => `#${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * part + parseInt(b.slice(i, i + 2), 16) * (1 - part)).toString(16).padStart(2, "0")).join("")}`;

PAIRS.push(["text", "lit", 4.5], ["text-soft", "lit", 4.5], ["link", "lit", 4.5], ["control-edge", "lit", 3], ["focus", "lit", 3]);

for (const [id, colours] of Object.entries(themes))
  test(`${id}: every pair of colours can be read`, (t) => {
    for (const [front, back, least] of PAIRS) {
      const ratio = contrast(colours[front], back === "lit" ? mix(colours.glow, colours.page, 0.16) : colours[back]);
      t.diagnostic(`${id}, ${front} on ${back}: ${ratio.toFixed(2)}, needs ${least}`);
      assert.ok(ratio >= least, `${front} on ${back}: ${ratio.toFixed(2)}, needs ${least}`);
    }
  });

test("colours are written in the palettes and nowhere else", () => {
  const files = globSync("src/**/*.{scss,css,ts,tsx}", { cwd: root }).filter((f) => !f.includes("palettes") && !f.startsWith("src/content/")); // "Suite #200" is no colour.
  assert.ok(files.length > 10);
  for (const file of files) {
    const found = readFileSync(root + file, "utf8").match(/#[0-9a-f]{3,8}\b(?=[;,"'\s)])|\b(rgb|hsl|oklch|oklab|lab|lch)a?\(/gi);
    assert.equal(found, null, `${file}: ${found}`);
  }
});

test("every custom property that is used exists", () => {
  const defined = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1])).add("--font-text").add("--font-display"); // from src/styles/fonts.ts;
  for (const [, name] of css.matchAll(/var\((--[\w-]+)/g)) assert.ok(defined.has(name), name);
});

test("no custom property inside a media query, where it never works", () => {
  assert.doesNotMatch(css, /@media[^{]*var\(/);
});
