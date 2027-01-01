// Run with: npm test. Runs the whole check with a stand-in for GitHub, to see that its parts are wired together.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";

const REPO = "a/b";
const LIMIT = "scripts/check-site.mjs";
const text = (kilobytes) => `const MAX_IMAGE_BYTES = ${kilobytes} * 1024;\n`;
const repo = { full_name: REPO, default_branch: "development" };

/**
 * Pull request 9 changes the limit in a check. `texts` says what every file holds at each commit.
 * Pull request 7 was merged as commit "merge7", and the commit before it was "before7". `sevenFiles` are what it changed.
 * `beside` are more open pull requests with the same latest commit.
 * @returns the status that is posted for the commit
 */
function check({
  branch,
  base = "development",
  texts = {},
  seven = {},
  files = [LIMIT],
  sevenFiles = [LIMIT],
  beside = [],
  line = "x",
}) {
  const dir = mkdtempSync(path.join(os.tmpdir(), "guard-"));
  const pull = (number, ref, into, changed) => ({
    number,
    head: { sha: "head9", ref, repo },
    base: { sha: "base9", ref: into, repo },
    changed_files: changed.length,
    html_url: "https://x",
  });
  const listed = (names, added) => [
    names.map((filename) => ({ filename, status: "modified", changes: 2, patch: `@@ -1 +1 @@\n+${added}` })),
  ];
  const pulls = [
    pull(9, branch, base, files),
    ...beside.map((one) => pull(one.number, one.branch, one.base ?? "development", one.files)),
  ];
  const answers = {
    [`repos/${REPO}/pulls?`]: [pulls],
    [`repos/${REPO}/pulls/9/files`]: listed(files, line),
    ...Object.fromEntries(
      beside.map((one) => [`repos/${REPO}/pulls/${one.number}/files`, listed(one.files, one.line ?? "x")]),
    ),
    [`repos/${REPO}/pulls/7/files`]: listed(sevenFiles, "x"),
    ...Object.fromEntries(pulls.map((one) => [`repos/${REPO}/pulls/${one.number}`, one])),
    [`repos/${REPO}/pulls/7`]: { number: 7, merged: true, merge_commit_sha: "merge7", base: { ref: base }, ...seven },
    [`repos/${REPO}/commits/merge7`]: { sha: "merge7", parents: [{ sha: "before7" }, { sha: "theirs7" }] },
    [`repos/${REPO}/compare/`]: { merge_base_commit: { sha: "start9" } },
    [`repos/${REPO}/issues/`]: [[]],
  };
  writeFileSync(
    path.join(dir, "gh"),
    `#!${process.execPath}
const answers = ${JSON.stringify(answers)}, texts = ${JSON.stringify(texts)};
const wanted = process.argv.find((one) => one.startsWith("repos/"));
if (process.argv.includes("POST")) { if (wanted.includes("/statuses/")) require("node:fs").appendFileSync(${JSON.stringify(path.join(dir, "posted"))}, process.argv.find((one) => one.startsWith("state=")) + "\\n"); process.exit(0); }
const commit = /contents\\/.*\\?ref=(.*)/.exec(wanted)?.[1];
const found = Object.keys(answers).find((one) => wanted.startsWith(one));
const branch = decodeURIComponent(/[?&]head=[^&]*%3A([^&]*)/.exec(wanted)?.[1] ?? "");
const answer = branch ? [answers[found][0].filter((one) => one.head.ref === branch)] : answers[found];
if (commit ? commit in texts : found) process.stdout.write(commit ? texts[commit] : JSON.stringify(answer));
else { process.stderr.write("gh: Not Found (HTTP 404)"); process.exit(1); }`,
    { mode: 0o755 },
  );
  const { stdout, stderr } = spawnSync(
    process.execPath,
    [new URL("./guard-pr.mjs", import.meta.url).pathname, REPO, "head9"],
    { encoding: "utf8", env: { ...process.env, PATH: `${dir}:${process.env.PATH}` } },
  );
  const posted = existsSync(path.join(dir, "posted"))
    ? readFileSync(path.join(dir, "posted"), "utf8").trim().split("\n")
    : [];
  rmSync(dir, { recursive: true, force: true });
  assert.equal(posted.length, 1, `one status for the commit, not ${posted.length}\n${stdout}${stderr}`);
  return posted[0].replace("state=", "");
}

/** The limit goes from 500 to 900. Pull request 7 had left it at 500. */
const higher = { start9: text(500), base9: text(500), merge7: text(500), head9: text(900) };

test("a higher limit is stopped, and a lower one is not", () => {
  assert.equal(check({ branch: "content/x", texts: higher }), "failure");
  assert.equal(check({ branch: "content/x", texts: { start9: text(500), head9: text(300) } }), "success");
});

test("the name of a branch alone does not switch the comparison off", () => {
  for (const branch of ["revert-anything", "revert-7-content/x", "revert-8-content/x"])
    assert.equal(check({ branch, texts: { ...higher, before7: text(700) } }), "failure", branch);
});

test("a real undo passes: the checks are as they were just before the pull request that is undone", () => {
  assert.equal(check({ branch: "revert-7-content/x", texts: { ...higher, before7: text(900) } }), "success");
  assert.equal(
    check({ branch: "revert-7-development", base: "production", texts: { ...higher, before7: text(900) } }),
    "success",
  );
});

test("an undo brings back only what the undone pull request changed", () => {
  // Before pull request 7 this check did not exist. 7 came from somewhere else in the repository.
  const removed = { start9: text(500), base9: text(500), merge7: text(500) };
  assert.equal(check({ branch: "revert-7-x", texts: removed, sevenFiles: ["src/content/home.ts"] }), "failure");
  assert.equal(
    check({ branch: "revert-7-x", texts: removed }),
    "success",
    "7 brought the check itself, so it may go with 7",
  );
  assert.equal(
    check({ branch: "revert-7-x", texts: { ...higher, before7: text(900) }, sevenFiles: ["src/content/home.ts"] }),
    "failure",
  );
});

test("an undo does not take away what has made a check stricter since", () => {
  assert.equal(
    check({ branch: "revert-7-x", texts: { ...higher, start9: text(400), base9: text(400), before7: text(900) } }),
    "failure",
  );
  assert.equal(
    check({ branch: "revert-7-x", texts: { ...higher, base9: text(400), before7: text(900) } }),
    "failure",
    "also when the branch started before that",
  );
});

test("one commit in several pull requests is judged in each, and the worst counts", () => {
  const fine = { files: ["src/content/home.ts"] };
  const bad = { number: 10, files: ["src/app/page.tsx"], line: "<iframe>" };
  assert.equal(
    check({
      branch: "content/x",
      ...fine,
      beside: [{ ...bad, files: ["src/content/home.ts"], line: "x", branch: "content/x", base: "production" }],
    }),
    "success",
  );
  assert.equal(
    check({ branch: "content/x", ...fine, beside: [{ ...bad, branch: "content/x", base: "production" }] }),
    "failure",
  );
  assert.equal(
    check({ branch: "content/x", ...fine, beside: [{ ...bad, branch: "another-name" }] }),
    "failure",
    "also under another branch name",
  );
});

test("only a pull request that went into the same branch can be undone", () => {
  const texts = { ...higher, before7: text(900) };
  assert.equal(check({ branch: "revert-7-x", texts, seven: { merged: false } }), "failure");
  assert.equal(check({ branch: "revert-7-x", texts, seven: { base: { ref: "feat/mine" } } }), "failure");
});

test("an undo on the website finds its way back into development", () => {
  assert.equal(check({ branch: "production", texts: higher }), "success");
});
