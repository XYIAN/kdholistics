// Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import { CODES, explain, findReasons, isRelease, ruleUrl } from "./rules.mjs";

const root = new URL("..", import.meta.url).pathname;
const file = (filename, added = "", extra = {}) => ({
  filename,
  status: "modified",
  changes: 1,
  patch: `@@ -1 +1 @@\n+${added}`,
  ...extra,
});
const codes = (...files) => findReasons(files).map(({ code }) => code);
const key = "ghp_" + "a".repeat(36);

test("a normal change passes", () => {
  assert.deepEqual(
    codes(
      file("src/content/home.ts", 'title: "Fetch some calm (from the script of life)",'),
      file("src/content/links.ts", 'link: "https://instagram.com/holistickas",'),
      file("src/content/images.ts", 'logo: "/images/logo.webp", // src: "/images/a.webp"'),
      file("src/styles/a.scss", "background: url(/images/a.webp);"),
      file("src/app/page.tsx", 'import { Button } from "primereact/button";'),
      file("src/app/page.tsx", 'import type { Metadata } from "next";'),
      file("src/content/about.ts", 'text: "Away from \'home\', and from \\"here\\"",'),
    ),
    [],
  );
});

test("no file waits for a person: packages, checks, settings and guides pass like any other", () => {
  for (const name of [
    "package.json",
    "package-lock.json",
    ".github/workflows/ci.yml",
    "scripts/check-site.mjs",
    "netlify.toml",
    "AGENTS.md",
    "src/app/layout.tsx",
    "src/lib/dates.ts",
    "something-new",
  ])
    assert.deepEqual(codes(file(name, "a normal line")), [], name);
});

const lines = {
  "KD-R01": '<script src="/a.js">',
  "KD-R02": 'gtag("x")',
  "KD-R03": '@import url("https://fonts.example/a.css");',
  "KD-R04": "<iframe>",
  "KD-R05": "<form>",
  "KD-R06": "box.innerHTML = x",
  "KD-R07": 'import x from "lodash";',
  "KD-R08": `"${key}"`,
  "KD-R09": "process.env.X",
  "KD-R10": "// eslint-disable-next-line",
  "KD-R11": 'import x from "../../../docs/x";',
};

test("each rule stops its own kind of line, everywhere in what visitors get", () => {
  assert.deepEqual(
    Object.keys(lines),
    CODES.filter((code) => code.startsWith("KD-R")),
  );
  for (const [code, line] of Object.entries(lines))
    for (const name of ["src/app/page.tsx", "src/app/layout.tsx", "src/lib/new.ts", "public/new.html"])
      assert.deepEqual(codes(file(name, line)), [code], `${name}: ${line}`);
});

test("code beside src/ is read like code in it, wherever it is put", () => {
  for (const name of [
    "components/Evil.tsx",
    "app/page.tsx",
    "pages/index.js",
    "lib/deep/x.mjs",
    "Evil.tsx",
    "new/index.html",
  ])
    for (const [code, line] of Object.entries(lines))
      assert.ok(codes(file(name, line)).includes(code), `${name}: ${line}`);
});

test("a page uses nothing from outside src/, where nobody has read it", () => {
  const stopped = (name, line) => assert.deepEqual(codes(file(name, line)), ["KD-R11"], `${name}: ${line}`);
  for (const line of [
    'import Evil from "../../components/Evil";',
    '} from "../../docs/evil";',
    'export * from "../../scripts/evil.mjs";',
    'const x = require("../../x");',
    'const x = await import("../../x");',
    'import x from "@/../docs/evil";',
    "import x from '../..';",
  ])
    stopped("src/app/page.tsx", line);
  stopped("src/styles/components/_card.scss", '@use "../../../docs/evil";');
  stopped("src/components/Evil.tsx", "../../docs/evil.tsx"); // how a link to another file looks
  for (const [name, line] of [
    ["src/app/services/page.tsx", 'import x from "../../lib/x";'],
    ["src/app/page.tsx", 'import x from "@/lib/x";'],
    ["src/app/page.tsx", 'import x from "../../public/images/x.webp";'],
    ["src/styles/globals.scss", '@use "./base/tokens";'],
    ["src/content/home.ts", 'text: "Well ... and so on",'],
  ])
    assert.deepEqual(codes(file(name, line)), [], `${name}: ${line}`);
});

test("a file that nobody has read does not become part of the site by being moved", () => {
  const moved = (from, to) => codes({ filename: to, previous_filename: from, status: "renamed", changes: 0 });
  assert.deepEqual(moved("docs/evil.tsx", "src/components/Evil.tsx"), ["KD-R11"]);
  assert.deepEqual(moved("scripts/evil.mjs", "public/evil.js"), ["KD-R11"]);
  assert.deepEqual(moved("src/components/A.tsx", "src/features/home/A.tsx"), []);
  assert.deepEqual(moved("docs/kas.webp", "public/images/kas.webp"), []);
  assert.deepEqual(moved("scripts/a.mjs", "scripts/lib/a.mjs"), []);
});

test("other spellings of the same are caught too", () => {
  for (const line of [
    'import Script from "next/script";',
    '<iframe src="https://x.example">',
    'await fetch("https://x.example")',
    "@import '//x.example/a.css';",
    "background: url(https://x.example/a.png);",
    '<img src="https://x.example/pixel.gif">',
    '<Image src={"https://x.example/a.png"} />',
    'document.createElement("script")',
    'document.createElement("iframe")',
    '<object data="https://x.example">',
    "// @ts-ignore",
    'import "lodash/fp";',
    '} from "lodash";',
    'export { x } from "lodash";',
  ])
    assert.equal(codes(file("src/app/page.tsx", line)).length > 0, true, line);
});

test("guides and checks may name what is not allowed, but nothing may hold a key", () => {
  for (const name of [
    "docs/rules.md",
    "scripts/rules.test.mjs",
    ".github/workflows/ci.yml",
    ".claude/skills/publish/SKILL.md",
    "AGENTS.md",
    "README.md",
    "eslint.config.mjs",
    "next.config.js",
  ]) {
    assert.deepEqual(codes(file(name, "<script> <form> process.env.X")), [], name);
    assert.deepEqual(codes(file(name, key)), ["KD-R08"], name);
  }
});

test("what the site has today breaks no rule, but for the two lines that need a script", () => {
  const all = globSync("src/**/*.{ts,tsx,scss}", { cwd: root }).map((name) => ({
    ...file(name),
    patch: readFileSync(root + name, "utf8").replace(/^/gm, "+"),
  }));
  assert.ok(all.length > 60);
  // The theme is set before the page is painted.
  assert.deepEqual(
    findReasons(all).filter(
      ({ file: name }) => name !== "src/app/layout.tsx" && name !== "src/features/contact/BookingCalendar.tsx",
    ),
    [],
  );
});

test("pictures need a name that works everywhere, and to be where the site looks for them", () => {
  // prettier-ignore
  for (const name of ["public/images/IMG_1234.JPG", "public/images/evil.svg", "public/images/deep/new.webp", "public/photo.png", "public/images/kas.heic"]) assert.deepEqual(codes({ filename: name, status: "added", changes: 0 }), ["KD-P02"], name);
  assert.deepEqual(codes({ filename: "public/images/new.webp", status: "added", changes: 0 }), []);
  assert.deepEqual(
    codes({ filename: "public/images/IMG_1234.JPG", status: "removed", changes: 0 }),
    [],
    "taking a bad one away is fine",
  );
});

test("removing a risky line is fine, and a change too large to read is not", () => {
  assert.deepEqual(
    codes({ filename: "src/app/page.tsx", status: "modified", changes: 1, patch: "@@ -1 +0 @@\n-<iframe>" }),
    [],
  );
  assert.deepEqual(codes({ filename: "src/content/home.ts", status: "modified", changes: 9000 }), ["KD-P03"]);
  assert.deepEqual(codes({ filename: "src/content/home.ts", status: "removed", changes: 9000 }), []);
  assert.deepEqual(
    codes({ filename: "package-lock.json", status: "modified", changes: 9000 }),
    [],
    "npm writes it, and it is always long",
  );
});

test("a release is what goes between development and production in this repository, and nothing else", () => {
  const repo = { full_name: "a/b", default_branch: "development" };
  const pull = (head, base, from = repo) => ({ head: { ref: head, repo: from }, base: { ref: base, repo } });
  assert.equal(isRelease(pull("development", "production")), true);
  assert.equal(isRelease(pull("content/new", "production")), false);
  assert.equal(isRelease(pull("development", "feat/x")), false);
  assert.equal(isRelease(pull("development", "production", { full_name: "stranger/b" })), false);
  assert.equal(isRelease(pull("development", "production", null)), false);
  assert.equal(isRelease(pull("production", "development")), true, "the way back, after an undo on the website");
  assert.equal(isRelease(pull("production", "development", { full_name: "stranger/b" })), false);
});

test("every rule has a code and a section in docs/rules.md, and the other way round", () => {
  const guide = readFileSync(`${root}docs/rules.md`, "utf8");
  assert.deepEqual(
    [...guide.matchAll(/^### (KD-.+)$/gm)].map((m) => m[1]),
    CODES,
  );
  assert.equal(new Set(CODES).size, CODES.length);
  for (const part of guide.split(/^### (?=KD-)/m).slice(1))
    for (const word of ["**Why:**", "**The proper way:**"])
      assert.ok(part.includes(word), `${part.slice(0, 6)} has no ${word}`);
  assert.equal(ruleUrl("a/b", "KD-P02"), "https://github.com/a/b/blob/development/docs/rules.md#kd-p02");
});

test("the comment links every rule, and never repeats a key or lets a file name write in it", () => {
  const text = explain("a/b", findReasons([file("src/app/page.tsx", key), file("src/odd`|\n@someone.tsx", "<form>")]));
  assert.ok(text.includes("rules.md#kd-r08") && text.includes("rules.md#kd-r05"));
  assert.ok(!text.includes(key) && !text.includes("odd`") && text.includes("`src/odd???@someone.tsx`"));
});
