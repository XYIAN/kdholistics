// Run with: npm test
// Text must stay readable after a colour change: at least 4.5 to 1 contrast (WCAG AA) against every
// background it sits on. The browser check cannot see this on pages with a picture behind the text.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const css = fs.readFileSync(new URL("../src/styles/theme.scss", import.meta.url), "utf8");
const TEXT = ["color-primary-text", "color-primary-text-dark"];
const BEHIND = ["color-primary-light", "color-primary-soft", "color-card", "color-card-tint"];

function colour(name) {
  const value = css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{3,6})\\s*;`))?.[1];
  assert.ok(value, `--${name} must exist in theme.scss and be a # colour such as #8b5e34`);
  const hex = value.length === 4 ? [...value.slice(1)].map((c) => c + c).join("") : value.slice(1);
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
}
const light = (name) => {
  const [r, g, b] = colour(name).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

for (const text of TEXT)
  for (const behind of BEHIND)
    test(`--${text} is readable on --${behind}`, () => {
      const ratio = contrast(text, behind);
      assert.ok(ratio >= 4.5, `contrast is ${ratio.toFixed(2)} to 1 and must be at least 4.5: make --${text} darker or --${behind} lighter`);
    });
