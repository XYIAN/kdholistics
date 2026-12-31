// Shared by the picture and accessibility checks: serves a built site and opens its pages.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".json": "application/json",
  ".txt": "text/plain",
};

export const VIEWPORTS = {
  desktop: { width: 1280, height: 900 },
  tablet: { width: 820, height: 1180 },
  phone: { width: 390, height: 844 },
};

/** Every page in the build, found by looking, so a new page is covered without editing a list. */
export function findRoutes(outDir) {
  const found = [];
  const walk = (dir, route) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory() && !["_next", "404", "_not-found"].includes(e.name))
        walk(path.join(dir, e.name), `${route}${e.name}/`);
      else if (e.name === "index.html") found.push(route);
    }
  };
  walk(outDir, "/");
  return found.sort();
}

/** "/services/energy-work/" -> "services_energy-work"; "/" -> "home" */
export const routeName = (route) => route.replace(/^\/|\/$/g, "").replace(/\//g, "_") || "home";

export async function serve(outDir) {
  const root = path.resolve(outDir);
  const server = http.createServer((req, res) => {
    let file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (file !== root && !file.startsWith(root + path.sep)) return void res.writeHead(403).end();
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!fs.existsSync(file)) return void res.writeHead(404).end("not found");
    res
      .writeHead(200, { "content-type": types[path.extname(file).toLowerCase()] ?? "application/octet-stream" })
      .end(fs.readFileSync(file));
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  return { url: `http://127.0.0.1:${server.address().port}`, close: () => server.close() };
}

/**
 * Opens a page and waits until nothing moves any more: the loading screen is gone and the entrance
 * animations, which start as a section scrolls into view, have finished. It measures instead of
 * waiting a fixed time, because a slow machine once caught cards half way through sliding in.
 */
export async function openSettled(context, url) {
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "load" });
  const stopsMoving = () =>
    page.evaluate(async () => {
      const look = () =>
        [...document.querySelectorAll("body *")]
          .map((e) => {
            const r = e.getBoundingClientRect();
            return [r.x, r.y, r.width, r.height].map(Math.round).join() + e.style.opacity + e.style.transform;
          })
          .join("|");
      let last = look();
      for (let i = 0, same = 0; i < 50 && same < 4; i++) {
        await new Promise((r) => setTimeout(r, 200));
        const now = look();
        same = now === last ? same + 1 : 0;
        last = now;
      }
    });
  await stopsMoving();
  // Sections further down fade in when they are scrolled to. Keep visiting the ones that are still
  // invisible: on a slow machine the page's code can start later than the first visit.
  const missing = await page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const hidden = () => [...document.querySelectorAll("main *")].filter((e) => Number(e.style.opacity || 1) < 0.1);
    const giveUp = Date.now() + 25000;
    while (hidden().length && Date.now() < giveUp) {
      for (const e of hidden()) {
        e.scrollIntoView({ block: "center", behavior: "instant" });
        await wait(60);
      }
      await wait(300);
    }
    window.scrollTo(0, 0);
    for (const i of document.images) i.loading = "eager";
    await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
    return hidden().map((e) => e.textContent.slice(0, 60));
  });
  // A picture with a part missing would look like a change, or hide one.
  if (missing.length) throw new Error(`${url}: still invisible after 25 seconds: ${missing.join(" / ")}`);
  await stopsMoving();
  return page;
}

/** Runs `work` over `items`, a few at a time. */
export async function pool(items, size, work) {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: Math.min(size, queue.length) }, async () => {
      while (queue.length) await work(queue.shift());
    }),
  );
}
