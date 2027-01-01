// Shows the before/after pictures of a CI run as one comment on the pull request.
// Usage: node scripts/post-pictures.mjs <owner/repo> <CI run id> <commit> <head owner> <head branch>
// Run by .github/workflows/pr-helper.yml from development. The pictures come from a pull request's own code,
// so they are treated as untrusted: only expected file names and real JPEG files are passed on.
// They are stored on a branch of their own (pr-pictures/<number>), which Netlify does not build.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { mergeNote } from "./lib/merge-note.mjs";

const [repo, runId, sha, headOwner, headBranch] = process.argv.slice(2);
const MARK = "<!-- page-pictures -->";
const gh = (args, input) => execFileSync("gh", args, { encoding: "utf8", input, maxBuffer: 256 * 1024 * 1024 });
const api = (method, route, body) =>
  JSON.parse(gh(["api", "-X", method, `repos/${repo}/${route}`, "--input", "-"], JSON.stringify(body)));
const get = (route) => JSON.parse(gh(["api", `repos/${repo}/${route}`]));

const pr = get(`pulls?state=open&per_page=100&head=${encodeURIComponent(`${headOwner}:${headBranch}`)}`).find(
  (p) => p.head.sha === sha,
);
if (!pr) {
  console.log("The pull request has moved on or is closed; nothing to show.");
  process.exit(0);
}

const { artifacts } = get(`actions/runs/${runId}/artifacts?per_page=100`);
const hasPictures = artifacts.some((a) => a.name === "changed-pictures" && !a.expired);
const ci = `https://github.com/${repo}/actions/runs/${runId}`;
let body;

if (!hasPictures) {
  body = `### Pictures of this change\n\nThere are no pictures, because a check failed before they could be taken. [See which one](${ci}).`;
} else {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "pictures-"));
  gh(["run", "download", runId, "--repo", repo, "--name", "changed-pictures", "--dir", dir]);
  const { compared, changes } = JSON.parse(fs.readFileSync(path.join(dir, "changes.json"), "utf8"));
  const safe = changes
    .filter(
      (c) =>
        /^[\w-]{1,100}$/.test(c.page) &&
        ["desktop", "tablet", "phone"].includes(c.view) &&
        ["new", "removed", "changed"].includes(c.kind),
    )
    .slice(0, 90);

  const tree = [];
  const has = new Set();
  for (const c of safe)
    for (const side of ["before", "after"]) {
      const name = `${c.page}__${c.view}__${side}.jpg`;
      const file = path.join(dir, name);
      if (!fs.existsSync(file) || !fs.lstatSync(file).isFile()) continue;
      const bytes = fs.readFileSync(file);
      if (bytes.length > 3_000_000 || bytes[0] !== 0xff || bytes[1] !== 0xd8) continue;
      tree.push({
        path: name,
        mode: "100644",
        type: "blob",
        sha: api("POST", "git/blobs", { content: bytes.toString("base64"), encoding: "base64" }).sha,
      });
      has.add(name);
    }

  let base = "";
  if (tree.length) {
    const commit = api("POST", "git/commits", {
      message: `Pictures for pull request ${pr.number}`,
      tree: api("POST", "git/trees", { tree }).sha,
      parents: [],
    }).sha;
    const ref = `heads/pr-pictures/${pr.number}`;
    const exists = JSON.parse(gh(["api", `repos/${repo}/git/matching-refs/${ref}`])).some(
      (r) => r.ref === `refs/${ref}`,
    );
    if (exists) api("PATCH", `git/refs/${ref}`, { sha: commit, force: true });
    else api("POST", "git/refs", { ref: `refs/${ref}`, sha: commit });
    base = `https://raw.githubusercontent.com/${repo}/${commit}/`;
  }

  const show = (c, side) => {
    const name = `${c.page}__${c.view}__${side}.jpg`;
    return has.has(name)
      ? `<img src="${base}${name}" width="${c.view === "phone" ? 260 : 420}" alt="${c.page}, ${c.view}, ${side}">`
      : side === "before"
        ? "(new page)"
        : "(page removed)";
  };
  const label = (c) =>
    `${c.page
      .replace(/_/g, " / ")
      .replace(/-/g, " ")
      .replace(/^./, (l) => l.toUpperCase())}, on a ${c.view === "desktop" ? "computer" : c.view}`;
  body = safe.length
    ? `### Pictures of this change\n\n${safe.length} of ${compared} pictures look different. Pages not shown here look the same as before. ${mergeNote(pr.base.ref)}\n\n` +
      safe
        .map(
          (c, i) =>
            `<details${i < 6 ? " open" : ""}><summary><b>${label(c)}</b></summary>\n\n| Now | With this change |\n|---|---|\n| ${show(c, "before")} | ${show(c, "after")} |\n\n</details>`,
        )
        .join("\n")
    : `### Pictures of this change\n\nAll ${compared} pictures look the same as before. If you expected to see a difference, tell your assistant.`;
}

body = `${MARK}\n${body}\n\n<sub>For ${sha.slice(0, 7)}. Updated each time the change is updated. [All checks](${ci})</sub>`;
const mine = JSON.parse(gh(["api", "--paginate", "--slurp", `repos/${repo}/issues/${pr.number}/comments?per_page=100`]))
  .flat()
  .find((c) => c.body.startsWith(MARK));
if (mine) api("PATCH", `issues/comments/${mine.id}`, { body });
else api("POST", `issues/${pr.number}/comments`, { body });
console.log(`Posted to pull request ${pr.number}.`);
