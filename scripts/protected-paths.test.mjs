// Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { APPROVAL_LABEL, CODES, explain, findProtectedChanges, isApproved, isProtected, ruleUrl } from "./protected-paths.mjs";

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

const codes = (files) => findProtectedChanges(files).map(({ code }) => code);

test("every rule has a code and a section in docs/rules.md, and the other way round", () => {
  const guide = readFileSync(new URL("../docs/rules.md", import.meta.url), "utf8");
  const sections = [...guide.matchAll(/^### (.+)$/gm)].map((m) => m[1]);
  assert.deepEqual(sections, CODES);
  assert.equal(new Set(CODES).size, CODES.length);
  for (const part of guide.split(/^### /m).slice(1)) for (const word of ["**Why:**", "**The proper way:**", "**Needs Kyle?**"]) assert.ok(part.includes(word), `${part.slice(0, 6)} has no ${word}`);
  assert.equal(ruleUrl("a/b", "KD-P01"), "https://github.com/a/b/blob/main/docs/rules.md#kd-p01");
});

test("a change that is stopped gets the code of its rule", () => {
  assert.deepEqual(codes([file("package.json")]), ["KD-P01"]);
  assert.deepEqual(codes([file("public/images/IMG_1234.JPG")]), ["KD-P02"]);
  assert.deepEqual(codes([file("docs/notes.md", "ghp_" + "a".repeat(36))]), ["KD-R08", "KD-P01"], "a key counts in a protected file too");
  assert.deepEqual(codes([{ filename: "src/content/home.ts", changes: 9000 }]), ["KD-P03"]);
  const lines = { "KD-R01": '<script src="/a.js">', "KD-R02": 'gtag("x")', "KD-R03": '@import url("https://fonts.example/a.css");', "KD-R04": "<iframe>", "KD-R05": "<form>", "KD-R06": "box.innerHTML = x", "KD-R07": 'import x from "lodash";', "KD-R08": `"${"ghp_" + "a".repeat(36)}"`, "KD-R09": "process.env.X" };
  assert.deepEqual(Object.keys(lines), CODES.filter((code) => code.startsWith("KD-R")));
  for (const [code, line] of Object.entries(lines)) assert.deepEqual(codes([file("src/app/page.tsx", line)]), [code], line);
});

test("the comment links every rule, and never repeats a key or lets a file name write in it", () => {
  const key = "ghp_" + "a".repeat(36);
  const text = explain("a/b", findProtectedChanges([file("src/app/page.tsx", key), file("odd`|\n@someone.md")]));
  assert.ok(text.includes("rules.md#kd-r08") && text.includes("rules.md#kd-p01"));
  assert.ok(!text.includes(key) && !text.includes("odd`") && text.includes("`odd???@someone.md`"));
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
