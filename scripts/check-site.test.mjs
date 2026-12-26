// Run with: npm test   (node --test)
// Builds a tiny fake site in a temp folder and runs check-site.mjs on it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const script = path.join(path.dirname(fileURLToPath(import.meta.url)), "check-site.mjs");

function run(source, { menuPath = "/events/moonCircles", cardPath = "energy-work", photo } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "check-site-"));
  const write = (file, text) => {
    fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
    fs.writeFileSync(path.join(dir, file), text);
  };
  write("scripts/known-issues.json", JSON.stringify({ requiredPages: ["/events/moonCircles"] }));
  write("src/content/menu.ts", `export const menuItems = [{ label: "Events", path: "${menuPath}" }];`);
  write("src/content/services-overview.ts", `export const cards = [{ path: "${cardPath}" }];`);
  write("out/services/energy-work/index.html", "<html></html>");
  write("src/page.tsx", source);
  write("out/index.html", "<html></html>");
  write("out/events/moonCircles/index.html", "<html></html>");
  write("public/images/Logo.png", "x");
  if (photo) write("public/images/photo.webp", photo);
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

test("a photo that says where it was taken fails, also in another format, and one without passes", async () => {
  const plain = () => sharp({ create: { width: 8, height: 8, channels: 3, background: "white" } });
  const gps = { IFD0: { Make: "Phone" }, IFD3: { GPSLatitudeRef: "N", GPSLatitude: "1/1 2/1 3/1" } };
  for (const format of ["jpeg", "webp"]) {
    const { stdout, status } = run("", { photo: await plain()[format]().withExif(gps).toBuffer() });
    assert.equal(status, 1, stdout);
    assert.match(stdout, /ERROR\s+public\/images\/photo\.webp says where it was taken \(KD-P05/);
  }
  assert.equal(run("", { photo: await plain().jpeg().withExif({ IFD0: { Make: "Phone" } }).toBuffer() }).status, 0);
});
