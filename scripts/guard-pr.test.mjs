// Run with: npm test. Runs the whole check with a stand-in for GitHub, to see that its parts are wired together.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";

const REPO = "a/b";
const LIMIT = "scripts/check-site.mjs";
const text = (kilobytes) => `const MAX_IMAGE_BYTES = ${kilobytes} * 1024;\n`;
const repo = { full_name: REPO, default_branch: "development" };

/**
 * Pull request 9 changes the limit in a check. `texts` says what the file holds at each commit.
 * Pull request 7 was merged as commit "merge7", and the commit before it was "before7".
 */
function check({ branch, base = "development", texts = {}, seven = {}, files = [LIMIT] }) {
  const dir = mkdtempSync(path.join(os.tmpdir(), "guard-"));
  const pull = { number: 9, head: { sha: "head9", ref: branch, repo }, base: { sha: "base9", ref: base, repo }, changed_files: files.length, html_url: "https://x" };
  const answers = {
    [`repos/${REPO}/pulls?`]: [[pull]],
    [`repos/${REPO}/pulls/9/files`]: [files.map((filename) => ({ filename, status: "modified", changes: 2, patch: "@@ -1 +1 @@\n+x" }))],
    [`repos/${REPO}/pulls/9`]: pull,
    [`repos/${REPO}/pulls/7`]: { number: 7, merged: true, merge_commit_sha: "merge7", base: { ref: base }, ...seven },
    [`repos/${REPO}/commits/merge7`]: { sha: "merge7", parents: [{ sha: "before7" }, { sha: "theirs7" }] },
    [`repos/${REPO}/compare/`]: { merge_base_commit: { sha: "start9" } },
    [`repos/${REPO}/issues/9/comments`]: [[]],
  };
  writeFileSync(
    path.join(dir, "gh"),
    `#!${process.execPath}
const answers = ${JSON.stringify(answers)}, texts = ${JSON.stringify(texts)};
const wanted = process.argv.find((one) => one.startsWith("repos/"));
const commit = /contents\\/.*\\?ref=(.*)/.exec(wanted)?.[1];
const found = Object.keys(answers).find((one) => wanted.startsWith(one));
if (commit ? commit in texts : found) process.stdout.write(commit ? texts[commit] : JSON.stringify(answers[found]));
else { process.stderr.write("gh: Not Found (HTTP 404)"); process.exit(1); }`,
    { mode: 0o755 },
  );
  const { stdout, stderr } = spawnSync(process.execPath, [new URL("./guard-pr.mjs", import.meta.url).pathname, REPO, "head9", "a", branch, "--dry-run"], { encoding: "utf8", env: { ...process.env, PATH: `${dir}:${process.env.PATH}` } });
  rmSync(dir, { recursive: true, force: true });
  const [, state] = /^PR 9: (\w+)/m.exec(stdout) ?? assert.fail(stdout + stderr);
  return state;
}

const higher = { start9: text(500), head9: text(900) };

test("a higher limit is stopped, and a lower one is not", () => {
  assert.equal(check({ branch: "content/x", texts: higher }), "failure");
  assert.equal(check({ branch: "content/x", texts: { start9: text(500), head9: text(300) } }), "success");
});

test("the name of a branch alone does not switch the comparison off", () => {
  for (const branch of ["revert-anything", "revert-7-content/x", "revert-8-content/x"]) assert.equal(check({ branch, texts: { ...higher, before7: text(700) } }), "failure", branch);
});

test("a real undo passes: the checks are as they were just before the pull request that is undone", () => {
  assert.equal(check({ branch: "revert-7-content/x", texts: { ...higher, before7: text(900) } }), "success");
  assert.equal(check({ branch: "revert-7-development", base: "production", texts: { ...higher, before7: text(900) } }), "success");
});

test("only a pull request that went into the same branch can be undone", () => {
  const texts = { ...higher, before7: text(900) };
  assert.equal(check({ branch: "revert-7-x", texts, seven: { merged: false } }), "failure");
  assert.equal(check({ branch: "revert-7-x", texts, seven: { base: { ref: "feat/mine" } } }), "failure");
});

test("an undo on the website finds its way back into development", () => {
  assert.equal(check({ branch: "production", texts: higher }), "success");
});
