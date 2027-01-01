// Run with: npm test. The layers behind the pages: docs/how-to/background.md, src/content/ambient.ts and _ambient.scss say the same.
// Whether words can be read on them: theme.test.mjs, which takes the two strengths this file holds every layer to.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import * as sass from "sass";
import { ambientLayers, everyPage, onePage } from "../src/content/ambient.ts";
import { layerOf } from "../src/lib/ambient.ts";

const root = new URL("..", import.meta.url).pathname;
const { css } = sass.compile(`${root}src/styles/index.scss`);
const { requiredPages } = JSON.parse(readFileSync(`${root}scripts/known-issues.json`, "utf8"));
/** The rules for the layers, without the steps of the movements. */
const rules = [...css.matchAll(/([^{}]*\.ambient[^{}]*){([^{}]*)}/g)].map(([, selector, body]) => ({
  selector: selector.trim(),
  body,
}));

test("every layer is one that exists, and every page with one of its own is a page", () => {
  const names = Object.keys(ambientLayers);
  assert.ok(
    names.includes(everyPage),
    `src/content/ambient.ts: everyPage is "${everyPage}". Choose one of ${names.join(", ")}.`,
  );
  const pages = requiredPages.map((page) => page.replace(/\/$/, "") || "/");
  for (const [page, layer] of Object.entries(onePage)) {
    assert.ok(
      names.includes(layer),
      `src/content/ambient.ts: ${page} has "${layer}". Choose one of ${names.join(", ")}.`,
    );
    assert.ok(
      pages.includes(page),
      `src/content/ambient.ts: there is no page ${page}. An address starts with "/" and has no "/" at the end.`,
    );
  }
});

test("a page has its own layer, with or without a slash at the end, and every other page the usual one", () => {
  const own = { "/links": "stars", "/": "mist" };
  assert.deepEqual(
    ["/links", "/links/", "/", "/about/", "/links/more", null].map((path) => layerOf(path, own, "light")),
    ["stars", "stars", "mist", "light", "light", "light"],
  );
});

test("the guide knows every layer, and no other", () => {
  const rows = [...readFileSync(`${root}docs/how-to/background.md`, "utf8").matchAll(/^\| `(\w+)` \|/gm)].map(
    ([, name]) => name,
  );
  assert.deepEqual(rows.sort(), Object.keys(ambientLayers).sort());
});

test("every layer but the usual one has its rules in the styles", () => {
  const styled = new Set([...css.matchAll(/\.ambient\[data-layer="?(\w+)"?\]/g)].map(([, name]) => name));
  assert.deepEqual(
    [...styled].sort(),
    Object.keys(ambientLayers)
      .filter((name) => name !== "light")
      .sort(),
  );
});

test("no layer is stronger than the two values the contrast is worked out from", () => {
  assert.ok(rules.length > 5);
  for (const { selector, body } of rules) {
    // Two pools of light may lie on top of each other, and one speck on both. So each pool is drawn once, in a part of its own.
    const pools = body.match(/var\(--ambient-light\)/g)?.length ?? 0;
    if (pools)
      assert.ok(
        pools === 1 && /^\.ambient[^ ]*::(before|after)/.test(selector),
        `${selector}: a pool of light is ::before or ::after of .ambient, once`,
      );
    if (/var\(--ambient-specks\)/.test(body)) assert.match(selector, /\.specks/, selector);
    for (const [, amount] of body.matchAll(/var\(--glow\) ([^,]+),/g))
      assert.match(amount, /^var\(--ambient-(light|specks)\)$/, `${selector}: ${amount} of the glow`);
    for (const [, size] of body.matchAll(/transparent ([\d.]+)px/g))
      assert.ok(Number(size) <= 3, `${selector}: a speck is at most 3px wide at its edge, not ${size}px`);
    assert.doesNotMatch(body, /opacity|filter|mix-blend-mode|url\(/, selector);
  }
});

test("still and none do not move", () => {
  for (const name of ["still", "none"]) {
    const own = rules.filter(({ selector }) => selector.includes(name));
    assert.ok(
      own.some(({ body }) => /animation: none|display: none/.test(body)),
      name,
    );
    assert.ok(!own.some(({ body }) => /infinite/.test(body)), name);
  }
});

test("the layer is part of the layout, so it is there before any script runs", () => {
  assert.match(readFileSync(`${root}src/app/layout.tsx`, "utf8"), /<Ambient \/>/);
  assert.ok(existsSync(`${root}src/components/Ambient.tsx`));
});
