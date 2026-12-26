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

const filled = '<html><head><title>T</title><meta name="description" content="D"/></head><body><h1 class="x">H</h1></body></html>';

function run(source, { home = filled, menuPath = "/events/moonCircles", cardPath = "energy-work" } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "check-site-"));
  const write = (file, text) => {
    fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
    fs.writeFileSync(path.join(dir, file), text);
  };
  write("scripts/known-issues.json", JSON.stringify({ requiredPages: ["/events/moonCircles"] }));
  write("src/content/menu.ts", `export const menuItems = [{ label: "Events", path: "${menuPath}" }];`);
  write("src/content/services-overview.ts", `export const cards = [{ path: "${cardPath}" }];`);
  write("out/services/energy-work/index.html", filled);
  write("src/page.tsx", source);
  write("out/index.html", home);
  write("out/events/moonCircles/index.html", filled);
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

test("a menu entry or a service card that leads nowhere fails", () => {
  assert.match(run("", { menuPath: "/evnts" }).stdout, /ERROR\s+link \/evnts \(in src\/content\/menu\.ts\)/);
  assert.match(run("", { cardPath: "energy-wrok" }).stdout, /ERROR\s+link \/services\/energy-wrok/);
});

test("a page without its words in the HTML fails, also when only a script holds them", () => {
  const r = run("", { home: '<html><body><p>Loading</p><script>"<h1>H</h1><title>T</title>"</script></body></html>' });
  assert.equal(r.status, 1, r.stdout + r.stderr);
  for (const what of ["title", "description", "heading"]) assert.match(r.stdout, new RegExp(`ERROR\\s+page / has no ${what}`));
});
