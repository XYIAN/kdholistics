// Run after `npm run build`: node scripts/check-site.mjs
// Catches the breakage a content edit can cause that lint, typecheck and build do not:
//   1. an internal link that goes nowhere
//   2. an image path in the code that has no file
//   3. a new oversized image
//   4. a page that disappeared from the build
//   5. a page whose HTML has no title, description or heading, so search engines find it empty,
//      or that names another page as its own address, as a copied page file does
//   6. a link in the built pages that goes nowhere, however its address was put together
//   7. a page that has become slow to load on a phone, because of its pictures, scripts, styles and fonts together
//   8. a picture that says where it was taken
//   9. the list of pages for search engines naming a page that is not there, or leaving one out
//   10. a link to another website that does not say so: it opens in a new tab, shows a mark, and a screen reader hears it;
//       a button that leads to where people pay says that it opens the shop
// Known problems that already existed are listed in scripts/known-issues.json so the check
// passes today but fails on anything new. Remove an entry when the problem is fixed.
import fs from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";
import sharp from "sharp"; // comes with Next
import { PLACE_IN_PICTURE } from "./rules.mjs";
import { siteName } from "../src/content/every-page.ts";
import { readings, readingsCopy } from "../src/content/readings.ts";

const root = process.cwd();
const known = JSON.parse(fs.readFileSync(path.join(root, "scripts/known-issues.json"), "utf8"));
const MAX_IMAGE_BYTES = 500 * 1024;
const MAX_PAGE_BYTES = 800 * 1024; // as sent: the host compresses pages, scripts and styles, pictures and fonts already are
const problems = [];

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
const rel = (p) => path.relative(root, p).split(path.sep).join("/");

const sourceFiles = walk(path.join(root, "src")).filter((f) => /\.(tsx?|s?css)$/.test(f));
// True only if every path segment matches the real directory listing letter for letter, so a wrong-case
// path fails on a Mac or Windows disk (which ignore case) exactly as it does on Linux hosting.
const isFileExact = (base, segments) => {
  let current = base;
  for (const segment of segments) {
    let names;
    try {
      names = fs.readdirSync(current);
    } catch {
      return false;
    }
    if (!names.includes(segment)) return false;
    current = path.join(current, segment);
  }
  return fs.existsSync(current) && fs.statSync(current).isFile();
};
const exists = (urlPath) => {
  const parts = urlPath
    .replace(/[?#].*$/, "")
    .split("/")
    .filter(Boolean);
  return (
    isFileExact(path.join(root, "public"), parts) ||
    isFileExact(path.join(root, "out"), [...parts, "index.html"]) ||
    (parts.length > 0 && isFileExact(path.join(root, "out"), [...parts.slice(0, -1), parts.at(-1) + ".html"])) ||
    (parts.length > 0 && isFileExact(path.join(root, "out"), parts))
  );
};

const imageRefs = new Map(); // url -> first file
const linkRefs = new Map();
for (const file of sourceFiles) {
  const text = fs.readFileSync(file, "utf8").replace(/^\s*\/\/.*$/gm, ""); // ignore commented-out lines
  for (const m of text.matchAll(/["'`(](\/(?:images|vectors)\/[^"'`)\s]+)["'`)]/g))
    imageRefs.set(m[1], imageRefs.get(m[1]) ?? rel(file));
  for (const m of text.matchAll(/(?:href|link|url)\s*[=:]\s*\{?["'`](\/[^"'`#?\s$]*)["'`]/g))
    if (!/^\/(images|vectors)\//.test(m[1])) linkRefs.set(m[1], linkRefs.get(m[1]) ?? rel(file));
  for (const m of text.matchAll(/router\.push\(\s*["'`](\/[^"'`#?\s$]*)["'`]/g))
    linkRefs.set(m[1], linkRefs.get(m[1]) ?? rel(file));
}
// The service cards need no look here: rule 6 follows every link in the built pages.
const menuFile = path.join(root, "src/content/menu.ts");
if (fs.existsSync(menuFile))
  for (const m of fs
    .readFileSync(menuFile, "utf8")
    .replace(/^\s*\/\/.*$/gm, "")
    .matchAll(/\bpath:\s*["']([^"']*)["']/g))
    linkRefs.set(m[1], "src/content/menu.ts");

if (!fs.existsSync(path.join(root, "out"))) {
  console.error("out/ not found: run `npm run build` first.");
  process.exit(2);
}

for (const [url, file] of linkRefs)
  if (!exists(url)) problems.push({ kind: "missing-link", key: url, msg: `link ${url} (in ${file}) has no page` });
for (const [url, file] of imageRefs)
  if (!exists(url))
    problems.push({ kind: "missing-image", key: url, msg: `image ${url} (in ${file}) has no file in public/` });
for (const f of walk(path.join(root, "public"))) {
  if (/\.(png|jpe?g|webp|gif|avif|eps|tiff?)$/i.test(f) && fs.statSync(f).size > MAX_IMAGE_BYTES)
    problems.push({
      kind: "big-image",
      key: "/" + rel(f).replace(/^public\//, ""),
      msg: `${rel(f)} is ${(fs.statSync(f).size / 1024).toFixed(0)} KB (limit ${MAX_IMAGE_BYTES / 1024} KB)`,
    });
}
/** Whether a photo says where it was taken: the link to the GPS part in its EXIF data, in either byte order, or the same in XMP. */
const saysWhere = async (file) => {
  const { exif, xmp } = await sharp(file)
    .metadata()
    .catch(() => ({}));
  return (
    Boolean(exif && ["88250004", "25880400"].some((mark) => exif.includes(Buffer.from(mark, "hex")))) ||
    Boolean(xmp?.includes("GPSLatitude"))
  );
};
for (const f of walk(path.join(root, "public")).filter((f) => /\.(png|jpe?g|webp|avif|tiff?)$/i.test(f)))
  if (await saysWhere(f))
    problems.push({
      kind: "place-in-picture",
      key: "/" + rel(f).replace(/^public\//, ""),
      msg: `${rel(f)} says where it was taken (${PLACE_IN_PICTURE}: https://github.com/XYIAN/kdholistics/blob/development/docs/rules.md#${PLACE_IN_PICTURE.toLowerCase()})`,
    });
for (const route of known.requiredPages)
  if (!exists(route)) problems.push({ kind: "missing-page", key: route, msg: `page ${route} is not in the build` });

const pages = walk(path.join(root, "out")).filter(
  (f) => path.basename(f) === "index.html" && !/\/(404|_not-found)\//.test(rel(f)),
);
const routeOf = (file) => rel(path.dirname(file)).replace(/^out/, "") || "/";
const checked = new Set(linkRefs.keys());
for (const file of pages) {
  const html = fs.readFileSync(file, "utf8").replace(/<script[\s\S]*?<\/script>/g, "");
  const route = routeOf(file);
  for (const [what, pattern] of [
    ["title", /<title>[^<]+<\/title>/],
    ["description", /<meta name="description" content="[^"]+"/],
    ["heading", /<h1[^>]*>\s*[^<\s]/],
  ])
    if (!pattern.test(html))
      problems.push({ kind: "empty-page", key: `${route} ${what}`, msg: `page ${route} has no ${what} in its HTML` });
  // Without a title of its own a page gets the site's name, which only the Links page is called.
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  if (title === siteName && route !== "/links")
    problems.push({ kind: "empty-page", key: `${route} own title`, msg: `page ${route} has no title of its own` });
  // The host serves addresses in lower case, so a difference in capitals is right.
  const own = html.match(/<link rel="canonical" href="https?:\/\/[^/"]+([^"]*)"/)?.[1];
  if (own !== undefined && own.toLowerCase().replace(/\/$/, "") !== route.toLowerCase().replace(/\/$/, ""))
    problems.push({
      kind: "wrong-address",
      key: route,
      msg: `page ${route} says its address is ${own}: change the address in its page.tsx`,
    });
  if (/<a\b[^>]*?\shref="#?"/.test(html))
    problems.push({
      kind: "empty-link",
      key: route,
      msg: `page ${route} has a link that goes nowhere: its address is empty`,
    });
  for (const [link, href] of html.matchAll(/<a\b[^>]*?\shref="(https?:[^"]*)"[\s\S]*?<\/a>/g)) {
    const says = readings.some(({ shop }) => shop === href) ? readingsCopy.shopOpens : "in a new tab";
    const words = link.replace(/<[^>]*>/g, "").replace(/&#x27;/g, "'");
    if (
      !/\starget="_blank"/.test(link) ||
      !/\srel="[^"]*noopener/.test(link) ||
      !/class="[^"]*pi-external-link/.test(link) ||
      !says ||
      !words.includes(says)
    )
      problems.push({
        kind: "leaves-unsaid",
        key: `${route} ${href}`,
        msg: `page ${route}: the link to ${href} does not say that it opens another website: use SiteLink or ButtonLink`,
      });
  }
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="(\/[^"#?]*)/g)) {
    if (checked.has(href) || checked.has(href.replace(/\/$/, ""))) continue;
    checked.add(href);
    if (!exists(href))
      problems.push({
        kind: "missing-link",
        key: href.replace(/\/$/, ""),
        msg: `link ${href} (on page ${route}) has no page`,
      });
  }
}

const sitemapFile = path.join(root, "out/sitemap.xml");
if (fs.existsSync(sitemapFile)) {
  const tidy = (route) => route.toLowerCase().replace(/\/$/, "") || "/";
  const listed = new Set(
    [...fs.readFileSync(sitemapFile, "utf8").matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => tidy(m[1])),
  );
  const built = new Set(pages.map((file) => tidy(routeOf(file))));
  for (const route of listed)
    if (!built.has(route))
      problems.push({
        kind: "sitemap",
        key: route,
        msg: `the list for search engines (src/app/sitemap.ts) names ${route}, which is no page`,
      });
  for (const route of built)
    if (!listed.has(route))
      problems.push({
        kind: "sitemap",
        key: route,
        msg: `the list for search engines (src/app/sitemap.ts) leaves out ${route}`,
      });
}

let heaviest = { total: 0 };
const sent = new Map(); // file -> bytes
const bytesSent = (file) => {
  if (!sent.has(file))
    sent.set(file, /\.(html|js|css|svg)$/.test(file) ? gzipSync(fs.readFileSync(file)).length : fs.statSync(file).size);
  return sent.get(file);
};
for (const file of pages) {
  // Everything the page itself asks for. noModule scripts are for browsers from before 2018.
  const html = fs.readFileSync(file, "utf8").replace(/<script[^>]*\snoModule[^>]*>/gi, "");
  // Of a photo in several cuts, a visitor gets one. The heaviest counts.
  const cuts = [...html.matchAll(/<picture>[\s\S]*?<\/picture>/g)].map(
    ([photo]) =>
      [...photo.matchAll(/\/images\/[^"'\s,?]+/g)]
        .map(([file]) => path.join(root, "out", file))
        .filter((f) => fs.existsSync(f))
        .sort((a, b) => bytesSent(b) - bytesSent(a))[0],
  );
  const parts = new Set(
    [
      ...html
        .replace(/<picture>[\s\S]*?<\/picture>/g, "")
        .matchAll(/<(?:img|script|link)\b[^>]*?\s(?:src|href)="(\/(?:_next|images)\/[^"?]+)/g),
    ]
      .map((m) => path.join(root, "out", m[1]))
      .filter((f) => fs.existsSync(f)),
  );
  const total = [file, ...parts, ...cuts.filter(Boolean)].reduce((sum, f) => sum + bytesSent(f), 0);
  const route = routeOf(file);
  heaviest = total > heaviest.total ? { route, total } : heaviest;
  if (total > MAX_PAGE_BYTES)
    problems.push({
      kind: "heavy-page",
      key: route,
      msg: `page ${route} is ${(total / 1024).toFixed(0)} KB to load (limit ${MAX_PAGE_BYTES / 1024} KB): a new picture is the likely cause`,
    });
}

const isKnown = (p) => (known[p.kind] ?? []).includes(p.key);
const fresh = problems.filter((p) => !isKnown(p));
const stillKnown = problems.filter(isKnown);
const stale = Object.entries(known)
  .filter(([k]) => k !== "requiredPages")
  .flatMap(([k, list]) =>
    list.filter((key) => !problems.some((p) => p.kind === k && p.key === key)).map((key) => `${k}: ${key}`),
  );

console.log(
  `Checked ${checked.size} links, ${imageRefs.size} image references. The heaviest page is ${heaviest.route}, ${(heaviest.total / 1024).toFixed(0)} KB.`,
);
for (const p of stillKnown) console.log(`known   ${p.msg}`);
for (const s of stale) console.log(`fixed?  ${s} is in scripts/known-issues.json but no longer a problem; remove it`);
for (const p of fresh) console.log(`ERROR   ${p.msg}`);
if (fresh.length) {
  console.error(`\n${fresh.length} new problem(s).`);
  process.exit(1);
}
console.log("OK");
