// Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { APPROVAL_LABEL, findProtectedChanges, isApproved, isProtected } from "./protected-paths.mjs";

const file = (filename, added = "", extra = {}) => ({ filename, changes: 1, patch: `@@ -1 +1 @@\n+${added}`, ...extra });

test("words, pictures, styles and pages are open", () => {
  for (const f of ["src/content/home.ts", "src/constants/events.ts", "public/images/new.webp", "src/styles/themes/palettes/_moonlit-dark.scss", "src/app/page.tsx", "src/app/services/sound-baths/page.tsx"]) assert.equal(isProtected(f), false, f);
});

test("packages, checks, settings, rules and unknown files are protected", () => {
  for (const f of ["package.json", "package-lock.json", ".github/workflows/ci.yml", ".github/CODEOWNERS", "scripts/known-a11y.json", "netlify.toml", "next.config.js", "AGENTS.md", "docs/for-kas.md", "src/app/layout.tsx", "src/app/api/route.ts", "src/features/home/EmailSignup.tsx", ".env", "public/images/evil.svg", "public/images/IMG_1.JPG", "public/_headers", "something-new"]) assert.equal(isProtected(f), true, f);
});

test("renaming a protected file into an open folder is still caught", () => {
  assert.equal(findProtectedChanges([file("src/content/x.ts", "", { previous_filename: "netlify.toml" })]).length, 1);
});

test("a palette is open, the choice of the first theme is not", () => {
  assert.equal(findProtectedChanges([file("src/styles/themes/palettes/_sage-light.scss", "x")]).length, 0);
  assert.equal(findProtectedChanges([file("src/styles/themes/_index.scss", "x")]).length, 1);
});

test("CODEOWNERS asks for Kyle on exactly the protected files", () => {
  const root = new URL("..", import.meta.url).pathname;
  const lines = readFileSync(`${root}.github/CODEOWNERS`, "utf8").split("\n").filter((l) => l && !l.startsWith("#")).map((l) => l.split(/\s+/));
  // Not Node's own matchesGlob: on a Mac it ignores capital letters, and GitHub does not.
  const glob = (pattern) => new RegExp(`^${pattern.replace(/\./g, "\\.").replace(/\*\*\/|\*/g, (star) => (star === "*" ? "[^/]*" : "(.+/)?"))}$`);
  const matches = (pattern, file) => pattern === "*" || (pattern.endsWith("/") ? file.startsWith(pattern.slice(1)) : glob(pattern.slice(1)).test(file));
  const hasOwner = (file) => Boolean(lines.filter(([pattern]) => matches(pattern, file)).at(-1)?.[1]);
  const files = execFileSync("git", ["ls-files"], { cwd: root, encoding: "utf8" }).trim().split("\n");
  assert.ok(files.length > 50);
  for (const file of [...files, "public/images/new.webp", "public/other.webp", "public/images/deep/new.webp", "public/images/IMG_1.JPG", "src/app/new/page.tsx", "src/app/new/layout.tsx", "src/lib/new.ts", "new.config.js", ".github/workflows/new.yml"])
    assert.equal(hasOwner(file), isProtected(file), file);
});

test("a normal change passes", () => {
  assert.deepEqual(findProtectedChanges([file("src/content/home.ts", 'title: "Fetch some calm (from the script of life)",'), file("src/content/links.ts", 'link: "https://instagram.com/holistickas",'), file("src/content/images.ts", 'logo: "/images/logo.webp", // src: "/images/a.webp"'), file("src/styles/a.scss", "background: url(/images/a.webp);"), file("src/app/page.tsx", 'import { Button } from "primereact/button";')]), []);
});

test("scripts, tracking, forms, embeds, keys and new packages are caught in open files", () => {
  for (const line of ['<script src="https://x.example/a.js">', 'import Script from "next/script";', 'gtag("config")', "process.env.SECRET", '<iframe src="https://x.example">', 'await fetch("https://x.example")', "<form>", `const k = "${"ghp_" + "a".repeat(36)}"`, 'import x from "lodash";',
    '@import url("https://fonts.example/css2?family=Lora");', "@import '//x.example/a.css';", "background: url(https://x.example/a.png);", '<img src="https://x.example/pixel.gif">', '<Image src={"https://x.example/a.png"} />', 'document.createElement("script")', 'document.createElement("iframe")', '<object data="https://x.example">', "box.innerHTML = words;"])
    assert.equal(findProtectedChanges([file("src/app/page.tsx", line)]).length > 0, true, line);
});

test("removing a risky line is fine, and a change too large to read is not", () => {
  assert.deepEqual(findProtectedChanges([{ filename: "src/app/page.tsx", changes: 1, patch: "@@ -1 +0 @@\n-<iframe>" }]), []);
  assert.equal(findProtectedChanges([{ filename: "src/content/home.ts", changes: 9000 }]).length, 1);
});

test("a new picture has no text to check and passes", () => {
  assert.deepEqual(findProtectedChanges([{ filename: "public/images/a.webp", changes: 0 }]), []);
});

const labelled = (actor, at) => ({ event: "labeled", label: APPROVAL_LABEL, actor, at });
const approved = (over) => isApproved({ labels: [APPROVAL_LABEL], owner: "XYIAN", pushedAt: "2026-01-01T10:00:00Z", events: [labelled("XYIAN", "2026-01-01T11:00:00Z")], ...over });

test("the label counts only from the maintainer, after the latest push, and while it is on", () => {
  assert.equal(approved({}), true);
  assert.equal(approved({ events: [labelled("someone-else", "2026-01-01T11:00:00Z")] }), false);
  assert.equal(approved({ events: [labelled("XYIAN", "2026-01-01T09:00:00Z")] }), false);
  assert.equal(approved({ events: [labelled("XYIAN", "2026-01-01T11:00:00Z"), labelled("someone-else", "2026-01-01T12:00:00Z")] }), false);
  assert.equal(approved({ labels: [] }), false);
  assert.equal(approved({ pushedAt: undefined }), false);
});
