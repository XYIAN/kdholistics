// Run with: npm test. Keeps the guides from saying different things, or leading nowhere.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { execFileSync } from "node:child_process";
import { mergeNote } from "./lib/merge-note.mjs";

const root = new URL("..", import.meta.url).pathname;
const read = (file) => readFileSync(path.join(root, file), "utf8");
const guides = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard", "*.md"], {
  cwd: root,
  encoding: "utf8",
})
  .trim()
  .split("\n")
  .filter((file) => existsSync(root + file));
const forms = readdirSync(`${root}.github/ISSUE_TEMPLATE`);

/** A part of a guide, from its heading to the next one of the same size. */
const part = (text, heading) => text.split(/^## /m).find((p) => p.startsWith(`${heading}\n`)) ?? "";
/** The bold words that begin the rows of a table. */
const rows = (text) => [...text.matchAll(/^\| \*\*(.+?)\*\* \|/gm)].map((m) => m[1]);
/** How GitHub makes the address of a heading. */
const anchor = (heading) =>
  heading
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/\s/g, "-");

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
    for (const [, inline, html, reference] of text.matchAll(
      /\]\(([^)\s]+)(?: "[^"]*")?\)|href="([^"]+)"|^\[[^\]]+\]: (\S+)/gm,
    )) {
      const target = inline ?? html ?? reference;
      const form = target.match(/issues\/new\?template=([\w.-]+)/)?.[1];
      if (form && !forms.includes(form)) dead.push(`${guide}: there is no form ${form}`);
      if (/^(https?:|mailto:)/.test(target)) continue;
      const [file, heading] = target.split("#");
      const full = !file ? guide : file.startsWith("/") ? file.slice(1) : path.join(path.dirname(guide), file);
      if (!existsSync(path.join(root, full))) dead.push(`${guide}: ${target} has no file`);
      else if (heading && ![...read(full).matchAll(/^#+ (.+)$/gm)].some((m) => anchor(m[1]) === heading))
        dead.push(`${guide}: ${target} has no such heading`);
    }
  }
  assert.ok(guides.length > 5);
  assert.deepEqual(dead, []);
});

test("guides, forms and workflows know the two branches, and none speaks of main any more", () => {
  const files = [
    ...guides,
    ...execFileSync("git", ["ls-files", ".github"], { cwd: root, encoding: "utf8" }).trim().split("\n"),
  ].filter((file) => existsSync(root + file));
  assert.deepEqual(
    [...new Set(files)].filter((file) =>
      /`main`|\bon main\b|\bmain branch\b|branches: \[main\]|origin\/main\b|blob\/main\//.test(read(file)),
    ),
    [],
  );
  assert.match(read(".github/workflows/ci.yml"), /branches: \[development, production\]/);
  for (const file of ["AGENTS.md", "docs/publishing.md", ".claude/skills/publish/SKILL.md"])
    assert.match(read(file), /never push to `development` or `production`/i, file);
});

test("no guide sends anyone to wait for an approval", () => {
  assert.deepEqual(
    guides.filter((file) =>
      /kyle-approved|CODEOWNERS|code owner|protected file\b|off limits|needs Kyle/i.test(
        read(file).split("## Retired")[0],
      ),
    ),
    [],
  );
});

test("the copy of the branch rules asks for checks and for no person", () => {
  const { conditions, rules } = JSON.parse(read(".github/rulesets/branches.json"));
  const rule = (type) => rules.find((one) => one.type === type)?.parameters;
  assert.deepEqual(conditions.ref_name.include, ["~DEFAULT_BRANCH", "refs/heads/production"]);
  assert.deepEqual(
    rule("required_status_checks").required_status_checks.map(({ context }) => context),
    ["verify", "accessibility", "protected-files"],
  );
  assert.equal(rule("pull_request").required_approving_review_count, 0);
  assert.equal(rule("pull_request").require_code_owner_review, false);
  assert.equal(
    existsSync(`${root}.github/CODEOWNERS`),
    false,
    "GitHub would ask Kyle for a review of every file in it",
  );
});

test("no guide, and no comment under a pull request, says that a merge into development goes live", () => {
  const live =
    /(press(es|ing)?|click(s|ing)?) \*{0,2}(confirm )?merge[^.\n]{0,60}\b(is|goes|be|it) (then )?(live|published)|once (it is )?merged,?[^.\n]{0,40}\blive\b|merg(e|es|ed|ing) (it )?into `?development`?[^.\n]{0,40}\b(goes live|is live|publishes)\b|live until (this|it) is merged|merge( pull request)?\*{0,2} to put it live/i;
  for (const old of [
    "Press **Merge** and it is live.",
    "Once merged, the change is live.",
    "Merging into `development` publishes the site.",
    "Nothing is live until this is merged.",
    "Press **Merge pull request** to put it live.",
  ])
    assert.match(old, live);
  assert.deepEqual(
    [...guides, "scripts/post-pictures.mjs", "scripts/lib/merge-note.mjs", "scripts/rules.mjs"].filter((file) =>
      live.test(read(file)),
    ),
    [],
  );
});

/** What is wrong with a changelog, in plain words. */
const changelogFaults = (text) => {
  const [first, ...dated] = [...text.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
  const isDay = (day) => /^\d{4}-\d\d-\d\d$/.test(day) && new Date(`${day}T00:00:00Z`).toJSON()?.startsWith(day);
  return [
    ...(first === "Unreleased" ? [] : ['the first heading has to be "Unreleased"']),
    ...dated.filter((day) => !isDay(day)).map((day) => `"${day}" is not a date such as 2027-01-03`),
    ...dated
      .filter((day, i) => i > 0 && day >= dated[i - 1])
      .map((day) => `"${day}" is not older than the date above it`),
    ...[...text.matchAll(/^### (.+)$/gm)]
      .filter(([, kind]) => !["Added", "Changed", "Fixed", "Removed"].includes(kind))
      .map(([, kind]) => `"${kind}" is not Added, Changed, Fixed or Removed`),
  ];
};

test("the changelog begins with what is not live yet, then goes back day by day", () => {
  const good = "## Unreleased\n\n## 2027-01-03\n\n### Added\n\n- A page.\n\n## 2026-12-31\n";
  assert.deepEqual(changelogFaults(good), []);
  for (const bad of [
    good.replace("## Unreleased\n", ""),
    good.replace("2027-01-03", "2027-02-30"),
    good.replace("2027-01-03", "2026-12-30"),
    good.replace("2027-01-03", "2026-12-31"),
    good.replace("Added", "New"),
  ])
    assert.notDeepEqual(changelogFaults(bad), [], bad);
  assert.ok(existsSync(`${root}CHANGELOG.md`), "there is no CHANGELOG.md");
  assert.deepEqual(changelogFaults(read("CHANGELOG.md")), []);
  for (const guide of ["AGENTS.md", "docs/publishing.md", ".github/pull_request_template.md"])
    assert.match(read(guide), /CHANGELOG\.md/, guide);
});

test("the note under the pictures says what the merge of this pull request does", () => {
  assert.match(mergeNote("development"), /next version of the site.*Nothing is live/);
  assert.match(mergeNote("production"), /on the website/);
  assert.doesNotMatch(mergeNote("production"), /next version|Nothing is live/);
  assert.match(read("scripts/post-pictures.mjs"), /mergeNote\(pr\.base\.ref\)/);
});

test("two pictures of the same page are the same", () => {
  // The butterfly takes one of the free places by chance. In the pictures it has to be the same one, or every page looks changed.
  if (/Math\.random/.test(read("src/components/Butterfly.tsx")))
    assert.match(read("scripts/screenshots.mjs"), /addInitScript\(\(\) => \(?Math\.random = /);
});
