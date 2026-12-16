// Run with: npm test   (node --test)
// Builds a tiny fake site in a temp folder and runs check-site.mjs on it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const script = path.join(path.dirname(fileURLToPath(import.meta.url)), "check-site.mjs");

function run(source) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "check-site-"));
  const write = (file, text) => {
    fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
    fs.writeFileSync(path.join(dir, file), text);
  };
  write("scripts/known-issues.json", JSON.stringify({ requiredPages: ["/events/moonCircles"] }));
  write("src/constants/MAIN_MENU.ts", 'export const MENU = [{ label: "Home", route: "" }];');
  write("src/page.tsx", source);
  write("out/index.html", "<html></html>");
  write("out/events/moonCircles/index.html", "<html></html>");
  write("public/images/Logo.png", "x");
  const result = spawnSync(process.execPath, [script], { cwd: dir, encoding: "utf8" });
  fs.rmSync(dir, { recursive: true, force: true });
  return result;
}

const link = (href) => `export const x = <a href="${href}">x</a>;`;
const image = (src) => `export const x = <img src="${src}" />;`;

test("a link with the right letter case passes", () => {
  const r = run(link("/events/moonCircles"));
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test("a link with the wrong letter case fails, even on a disk that ignores case", () => {
  const r = run(link("/events/mooncircles"));
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.match(r.stdout, /ERROR\s+link \/events\/mooncircles/);
});

test("an image with the right letter case passes", () => {
  const r = run(image("/images/Logo.png"));
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test("an image with the wrong letter case fails", () => {
  const r = run(image("/images/logo.png"));
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.match(r.stdout, /ERROR\s+image \/images\/logo\.png/);
});
