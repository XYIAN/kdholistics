// Run with: npm test. Keeps the guides from saying different things, or leading nowhere.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { execFileSync } from "node:child_process";

const root = new URL("..", import.meta.url).pathname;
const read = (file) => readFileSync(path.join(root, file), "utf8");
const guides = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard", "*.md"], { cwd: root, encoding: "utf8" }).trim().split("\n").filter((file) => existsSync(root + file));
const forms = readdirSync(`${root}.github/ISSUE_TEMPLATE`);

/** A part of a guide, from its heading to the next one of the same size. */
const part = (text, heading) => text.split(/^## /m).find((p) => p.startsWith(`${heading}\n`)) ?? "";
/** The bold words that begin the rows of a table. */
const rows = (text) => [...text.matchAll(/^\| \*\*(.+?)\*\* \|/gm)].map((m) => m[1]);
/** How GitHub makes the address of a heading. */
const anchor = (heading) => heading.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-");

test("AGENTS.md and the planning guide know the same sizes, in the same order", () => {
  const sizes = rows(part(read("docs/planning.md"), "How much planning"));
  assert.deepEqual(sizes, ["Small", "Medium", "Large"]);
  assert.deepEqual(rows(part(read("AGENTS.md"), "Plan before you build")), sizes);
  for (const size of sizes) assert.match(read("docs/planning.md"), new RegExp(`^### ${size}$`, "m"));
});

test("the form for an idea adds the label that the guides look for", () => {
  const form = forms.find((name) => /idea/.test(name));
  assert.ok(form, "there is no form for an idea in .github/ISSUE_TEMPLATE");
  assert.match(read(`.github/ISSUE_TEMPLATE/${form}`), /^labels: \["idea"\]$/m);
  for (const guide of ["docs/planning.md", "AGENTS.md"]) assert.match(read(guide), /label `idea`/, guide);
});

test("every link from one guide to another leads somewhere", () => {
  const dead = [];
  for (const guide of guides) {
    const text = read(guide).replace(/^(```|~~~)[\s\S]*?^\1|`[^`\n]*`(?!\])/gm, "");
    for (const [, inline, html, reference] of text.matchAll(/\]\(([^)\s]+)(?: "[^"]*")?\)|href="([^"]+)"|^\[[^\]]+\]: (\S+)/gm)) {
      const target = inline ?? html ?? reference;
      const form = target.match(/issues\/new\?template=([\w.-]+)/)?.[1];
      if (form && !forms.includes(form)) dead.push(`${guide}: there is no form ${form}`);
      if (/^(https?:|mailto:)/.test(target)) continue;
      const [file, heading] = target.split("#");
      const full = !file ? guide : file.startsWith("/") ? file.slice(1) : path.join(path.dirname(guide), file);
      if (!existsSync(path.join(root, full))) dead.push(`${guide}: ${target} has no file`);
      else if (heading && ![...read(full).matchAll(/^#+ (.+)$/gm)].some((m) => anchor(m[1]) === heading)) dead.push(`${guide}: ${target} has no such heading`);
    }
  }
  assert.ok(guides.length > 5);
  assert.deepEqual(dead, []);
});
