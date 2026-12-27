// Sets the "protected-files" check on a pull request, and explains in a comment which rule stopped it.
// Usage: node scripts/guard-pr.mjs <owner/repo> <commit> <head owner> <head branch> [--dry-run]
// .github/workflows/pr-helper.yml runs the copy of this file that is on development, never the pull request's
// copy, so a pull request cannot loosen its own check. It reads through the API and runs no PR code.
import { execFileSync } from "node:child_process";
import { INCOMPLETE, NEEDS_LICENCE, WEAKER_CHECK, explain, findReasons, isRelease, ruleUrl } from "./rules.mjs";
import { isCheck, needsLicence, weaker } from "./weaker-checks.mjs";

const [repo, sha, headOwner, headBranch] = process.argv.slice(2);
const dryRun = process.argv.includes("--dry-run");
const gh = (...args) => execFileSync("gh", ["api", ...args], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
const all = (path) => JSON.parse(gh("--paginate", "--slurp", path)).flat();
/** Null when it is not there. Any other trouble stops the check. */
const ifThere = (...args) => {
  try {
    return gh(...args);
  } catch (error) {
    if (/HTTP 404/.test(error.stderr)) return null;
    throw error;
  }
};
/** The text of a file at a commit, only ever read as text. */
const textAt = (file, commit) => ifThere("-H", "Accept: application/vnd.github.raw+json", `repos/${repo}/contents/${file.split("/").map(encodeURIComponent).join("/")}?ref=${commit}`);

/**
 * The commit just before the pull request that this one undoes. GitHub's button names the branch revert-<number>-<branch>.
 * The name alone proves nothing: the pull request has to have been merged into the same branch.
 */
function stateBeforeUndone(base) {
  const number = /^revert-(\d+)-/.exec(headBranch)?.[1];
  const undone = number && JSON.parse(ifThere(`repos/${repo}/pulls/${number}`));
  return undone?.merged && undone.base.ref === base ? JSON.parse(gh(`repos/${repo}/commits/${undone.merge_commit_sha}`)).parents[0].sha : undefined;
}

/** Checks that would be weaker with this pull request than where it started. */
function findWeakerChecks(files, detail) {
  const touched = files.flatMap(({ filename, previous_filename }) => [filename, previous_filename]).filter((file) => file && isCheck(file));
  if (!touched.length) return [];
  const start = JSON.parse(gh(`repos/${repo}/compare/${detail.base.sha}...${sha}?per_page=1`)).merge_base_commit.sha;
  const older = stateBeforeUndone(detail.base.ref);
  return [...new Set(touched)].flatMap((file) => {
    const after = textAt(file, sha);
    // An undo brings back what was there before, which may well have had fewer checks. Anything else is compared.
    const what = older && textAt(file, older) === after ? [] : weaker(file, textAt(file, start), after);
    return [...what.map((words) => ({ code: WEAKER_CHECK, file, what: words })), ...(file === "package.json" && after && needsLicence(after) ? [NEEDS_LICENCE] : [])];
  });
}

const pulls = all(`repos/${repo}/pulls?state=open&per_page=100&head=${encodeURIComponent(`${headOwner}:${headBranch}`)}`);
const pr = pulls.find((p) => p.head.sha === sha);
if (!pr) {
  console.log("No open pull request has this commit as its latest; nothing to check.");
  process.exit(0);
}

const detail = JSON.parse(gh(`repos/${repo}/pulls/${pr.number}`));
const release = isRelease(detail);
const files = release ? [] : all(`repos/${repo}/pulls/${pr.number}/files?per_page=100`);
const reasons = [...findReasons(files), ...findWeakerChecks(files, detail)];
if (!release && files.length !== detail.changed_files) reasons.push(INCOMPLETE);

let state = "success";
let description = release ? "Between development and production: everything in it has passed the rules before." : "No rule stops this change.";
let target = `${detail.html_url}/files`;
if (reasons.length) {
  state = "failure";
  const [{ code, file, what }] = reasons;
  const others = reasons.length > 1 ? ` (+${reasons.length - 1} more)` : "";
  description = `${code}${others}: ${file.split("/").at(-1).slice(0, 50)} ${what}. "Details" says how to fix it.`.slice(0, 140);
  target = ruleUrl(repo, code);
}

console.log(`PR ${pr.number}: ${state}. ${description}`);
for (const { code, file, what } of reasons) console.log(`  - ${code} ${file} ${what}`);
if (!dryRun) gh("-X", "POST", `repos/${repo}/statuses/${sha}`, "-f", `state=${state}`, "-f", "context=protected-files", "-f", `description=${description}`, "-f", `target_url=${target}`);

// One comment, kept up to date. A pull request that never broke a rule gets none.
const MARK = "<!-- protected-files -->";
const mine = all(`repos/${repo}/issues/${pr.number}/comments?per_page=100`).find((c) => c.user?.login === "github-actions[bot]" && c.body.startsWith(MARK));
const text = state === "failure" ? explain(repo, reasons) : `### No rule stops this change any more\n\n${description}`;
const body = `${MARK}\n${text}\n\n<sub>For ${sha.slice(0, 7)}.</sub>`;
if (dryRun) console.log(body);
else if (mine) gh("-X", "PATCH", `repos/${repo}/issues/comments/${mine.id}`, "-f", `body=${body}`);
else if (state === "failure") gh("-X", "POST", `repos/${repo}/issues/${pr.number}/comments`, "-f", `body=${body}`);
