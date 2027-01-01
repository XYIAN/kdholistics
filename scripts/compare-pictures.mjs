// Compares two folders of pictures made by screenshots.mjs and writes only the pages that changed.
// Usage: node scripts/compare-pictures.mjs <before> <after> <result folder>
// Needs `npm install --no-save pixelmatch pngjs playwright`.
// Result: changes.json plus small JPEGs (<page>__<view>__before.jpg / __after.jpg).
import fs from "node:fs";
import path from "node:path";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";
import { chromium } from "playwright";

const [before, after, out] = process.argv.slice(2).map((p) => path.resolve(p));
const MIN_CHANGED_PIXELS = 20; // ignores single-pixel rendering noise
fs.mkdirSync(out, { recursive: true });

const list = (dir) => fs.readdirSync(dir).filter((f) => f.endsWith(".png"));
const names = [...new Set([...list(before), ...list(after)])].sort();
const read = (dir, name) =>
  fs.existsSync(path.join(dir, name)) ? PNG.sync.read(fs.readFileSync(path.join(dir, name))) : null;

/** Number of differing pixels; pages of different height are compared over the taller one. */
function changedPixels(a, b) {
  const width = Math.max(a.width, b.width);
  const height = Math.max(a.height, b.height);
  const pad = (img) => {
    const canvas = new PNG({ width, height, fill: true });
    PNG.bitblt(img, canvas, 0, 0, img.width, img.height, 0, 0);
    return canvas.data;
  };
  return pixelmatch(pad(a), pad(b), null, width, height, { threshold: 0.1 });
}

const changes = [];
for (const name of names) {
  const a = read(before, name);
  const b = read(after, name);
  const [page, view] = name.replace(/\.png$/, "").split("__");
  if (!a || !b) changes.push({ page, view, kind: a ? "removed" : "new" });
  else {
    const pixels = changedPixels(a, b);
    if (pixels >= MIN_CHANGED_PIXELS)
      changes.push({
        page,
        view,
        kind: "changed",
        percent: +((100 * pixels) / (Math.max(a.width, b.width) * Math.max(a.height, b.height))).toFixed(2),
      });
  }
}

// Shrink the changed pictures: full-page PNGs are far too heavy to show in a pull request.
if (changes.length) {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const c of changes) {
    for (const [side, dir] of [
      ["before", before],
      ["after", after],
    ]) {
      const file = path.join(dir, `${c.page}__${c.view}.png`);
      if (!fs.existsSync(file)) continue;
      const jpeg = await page.evaluate(
        async ({ src, maxWidth }) => {
          const img = new Image();
          img.src = src;
          await img.decode();
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          return canvas.toDataURL("image/jpeg", 0.8);
        },
        {
          src: `data:image/png;base64,${fs.readFileSync(file).toString("base64")}`,
          maxWidth: { phone: 390, tablet: 600, desktop: 900 }[c.view],
        },
      );
      fs.writeFileSync(path.join(out, `${c.page}__${c.view}__${side}.jpg`), Buffer.from(jpeg.split(",")[1], "base64"));
    }
  }
  await browser.close();
}
fs.writeFileSync(path.join(out, "changes.json"), JSON.stringify({ compared: names.length, changes }, null, 2));
console.log(`Compared ${names.length} pictures, ${changes.length} differ.`);
for (const c of changes)
  console.log(`${c.kind.padEnd(8)}${c.page} (${c.view})${c.percent === undefined ? "" : ` ${c.percent}%`}`);
