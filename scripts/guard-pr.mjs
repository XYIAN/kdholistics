// Sets the "protected-files" check on a pull request, and explains in a comment which rule stopped it.
// Usage: node scripts/guard-pr.mjs <owner/repo> <commit> <head owner> <head branch> [--dry-run]
// .github/workflows/pr-helper.yml runs the copy of this file that is on main, never the pull request's
// copy, so a pull request cannot loosen its own check. It reads through the API and runs no PR code.
import { execFileSync } from "node:child_process";
import { APPROVAL_LABEL, INCOMPLETE, explain, findProtectedChanges, isApproved, ruleUrl } from "./protected-paths.mjs";

const [repo, sha, headOwner, headBranch] = process.argv.slice(2);
const dryRun = process.argv.includes("--dry-run");
const gh = (...args) => execFileSync("gh", ["api", ...args], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
const all = (path) => JSON.parse(gh("--paginate", "--slurp", path)).flat();

const pulls = all(`repos/${repo}/pulls?state=open&per_page=100&head=${encodeURIComponent(`${headOwner}:${headBranch}`)}`);
const pr = pulls.find((p) => p.head.sha === sha);
if (!pr) {
  console.log("No open pull request has this commit as its latest; nothing to check.");
  process.exit(0);
}

const detail = JSON.parse(gh(`repos/${repo}/pulls/${pr.number}`));
const files = all(`repos/${repo}/pulls/${pr.number}/files?per_page=100`);
const reasons = findProtectedChanges(files);
if (files.length !== detail.changed_files) reasons.push(INCOMPLETE);

let state = "success";
let description = "Only content, pictures and design files changed.";
let target = `${detail.html_url}/files`;
if (reasons.length) {
  const runs = JSON.parse(gh(`repos/${repo}/actions/runs?head_sha=${sha}&event=pull_request&per_page=100`)).workflow_runs;
  // Every push starts the CI workflow; label changes start a different one and must not move this time.
  const pushedAt = runs.filter((r) => r.path.startsWith(".github/workflows/ci.yml")).map((r) => r.created_at).sort()[0];
  const events = all(`repos/${repo}/issues/${pr.number}/events?per_page=100`).map((e) => ({ event: e.event, label: e.label?.name, actor: e.actor?.login, at: e.created_at }));
  if (isApproved({ labels: detail.labels.map((l) => l.name), events, owner: repo.split("/")[0], pushedAt })) description = "Protected files changed, approved by the maintainer.";
  else {
    state = "failure";
    const [{ code, file, what }] = reasons;
    const more = reasons.length > 1 ? ` (+${reasons.length - 1} more)` : "";
    description = `${code}${more}: ${file.split("/").at(-1).slice(0, 50)} ${what}. "Details" says how to fix it.`.slice(0, 140);
    target = ruleUrl(repo, code);
  }
}

console.log(`PR ${pr.number}: ${state}. ${description}`);
for (const { code, file, what } of reasons) console.log(`  - ${code} ${file} ${what}`);
if (!dryRun) gh("-X", "POST", `repos/${repo}/statuses/${sha}`, "-f", `state=${state}`, "-f", "context=protected-files", "-f", `description=${description}`, "-f", `target_url=${target}`);

// One comment, kept up to date. A pull request that never broke a rule gets none.
const MARK = "<!-- protected-files -->";
const mine = all(`repos/${repo}/issues/${pr.number}/comments?per_page=100`).find((c) => c.user?.login === "github-actions[bot]" && c.body.startsWith(MARK));
const text = state === "failure" ? explain(repo, reasons) : `### No rule stops this change any more\n\n${description}`;
const body = `${MARK}\n${text}\n\n<sub>For ${sha.slice(0, 7)}. Kyle can let a change through with the \`${APPROVAL_LABEL}\` label.</sub>`;
if (dryRun) console.log(body);
else if (mine) gh("-X", "PATCH", `repos/${repo}/issues/comments/${mine.id}`, "-f", `body=${body}`);
else if (state === "failure") gh("-X", "POST", `repos/${repo}/issues/${pr.number}/comments`, "-f", `body=${body}`);
