// Run with: npm test   (node --test)
// Builds a tiny fake site in a temp folder and runs check-site.mjs on it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { siteName } from "../src/content/every-page.ts";
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const script = path.join(path.dirname(fileURLToPath(import.meta.url)), "check-site.mjs");

const filled =
  '<html><head><title>T</title><meta name="description" content="D"/></head><body><h1 class="x">H</h1></body></html>';

function run(
  source,
  { home = filled, event = filled, big = 1, menuPath = "/events/moonCircles", photo, sitemap } = {},
) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "check-site-"));
  const write = (file, text) => {
    fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
    fs.writeFileSync(path.join(dir, file), text);
  };
  write("scripts/known-issues.json", JSON.stringify({ requiredPages: ["/events/moonCircles"] }));
  write("src/content/menu.ts", `export const menuItems = [{ label: "Events", path: "${menuPath}" }];`);
  write("src/page.tsx", source);
  write("out/index.html", home);
  write("out/events/moonCircles/index.html", event);
  write("public/images/Logo.png", "x");
  for (const n of [1, 2]) write(`out/images/big-${n}.webp`, "x".repeat(big));
  if (sitemap)
    write("out/sitemap.xml", sitemap.map((route) => `<url><loc>https://example.com${route}</loc></url>`).join(""));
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

test("a menu entry that leads nowhere fails", () => {
  assert.match(run("", { menuPath: "/evnts" }).stdout, /ERROR\s+link \/evnts \(in src\/content\/menu\.ts\)/);
});

test("a page without its words in the HTML fails, also when only a script holds them", () => {
  const r = run("", { home: '<html><body><p>Loading</p><script>"<h1>H</h1><title>T</title>"</script></body></html>' });
  assert.equal(r.status, 1, r.stdout + r.stderr);
  for (const what of ["title", "description", "heading"])
    assert.match(r.stdout, new RegExp(`ERROR\\s+page / has no ${what}`));
});

test("a page that names another page as its own address fails, a difference in capitals does not", () => {
  const at = (address) =>
    filled.replace("</head>", `<link rel="canonical" href="https://example.com${address}"/></head>`);
  assert.equal(run("", { home: at("/") }).status, 0);
  assert.match(run("", { home: at("/about/") }).stdout, /ERROR\s+page \/ says its address is \/about\//);
  assert.equal(run("", { event: at("/events/mooncircles/") }).status, 0);
});

test("a page that only has the name of the site as its title fails", () => {
  assert.match(
    run("", { home: filled.replace(">T<", `>${siteName}<`) }).stdout,
    /ERROR\s+page \/ has no title of its own/,
  );
});

test("a link in a built page that leads nowhere fails, wherever its address came from", () => {
  assert.match(
    run("", { home: filled.replace("</body>", '<a class="b" href="/contcat/">x</a></body>') }).stdout,
    /ERROR\s+link \/contcat\/ \(on page \/\)/,
  );
});

test("a link without an address fails", () => {
  for (const nowhere of ["", "#"])
    assert.match(
      run("", { home: filled.replace("</body>", `<a class="b" href="${nowhere}">x</a></body>`) }).stdout,
      /ERROR\s+page \/ has a link that goes nowhere/,
      `"${nowhere}"`,
    );
  assert.equal(run("", { home: filled.replace("</body>", '<a href="#content">x</a></body>') }).status, 0);
});

test("a page that is heavy to load fails, although no single picture is too big", () => {
  const pictures = [1, 2].map((n) => `<img alt="" src="/images/big-${n}.webp"/>`).join("");
  const r = run("", { home: filled.replace("</body>", `${pictures}</body>`), big: 450 * 1024 });
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.match(r.stdout, /ERROR\s+page \/ is 90\d KB to load/);
});

test("a photo in two cuts weighs as much as the heavier one", () => {
  const cuts =
    '<picture><source media="(min-width: 48rem)" srcSet="/images/big-1.webp"/><img alt="" src="/images/small.webp"/></picture>';
  const pictures = `${cuts}<img alt="" src="/images/big-2.webp"/>`;
  assert.match(
    run("", { home: filled.replace("</body>", `${pictures}</body>`), big: 450 * 1024 }).stdout,
    /ERROR\s+page \/ is 90\d KB to load/,
  );
});

test("a photo that says where it was taken fails, also in another format, and one without passes", async () => {
  const plain = () => sharp({ create: { width: 8, height: 8, channels: 3, background: "white" } });
  const gps = { IFD0: { Make: "Phone" }, IFD3: { GPSLatitudeRef: "N", GPSLatitude: "1/1 2/1 3/1" } };
  for (const format of ["jpeg", "webp"]) {
    const { stdout, status } = run("", { photo: await plain()[format]().withExif(gps).toBuffer() });
    assert.equal(status, 1, stdout);
    assert.match(stdout, /ERROR\s+public\/images\/photo\.webp says where it was taken \(KD-P05/);
  }
  assert.equal(
    run("", {
      photo: await plain()
        .jpeg()
        .withExif({ IFD0: { Make: "Phone" } })
        .toBuffer(),
    }).status,
    0,
  );
});

test("the list for search engines names every page, and nothing else", () => {
  assert.equal(run("", { sitemap: ["/", "/events/mooncircles/"] }).status, 0);
  assert.match(
    run("", { sitemap: ["/"] }).stdout,
    /ERROR\s+the list for search engines .* leaves out \/events\/mooncircles/,
  );
  assert.match(
    run("", { sitemap: ["/", "/events/mooncircles/", "/readings/[slug]/"] }).stdout,
    /ERROR\s+the list for search engines .* names \/readings\/\[slug\]/,
  );
});
