// Sets the "protected-files" check on a commit, and explains in a comment in each pull request which rule stopped it.
// Usage: node scripts/guard-pr.mjs <owner/repo> <commit> [--dry-run]
// .github/workflows/pr-helper.yml runs the copy of this file that is on development, never the pull request's
// copy, so a pull request cannot loosen its own check. It reads through the API and runs no PR code.
import { execFileSync } from "node:child_process";
import { INCOMPLETE, NEEDS_LICENCE, WEAKER_CHECK, explain, findReasons, isRelease, ruleUrl } from "./rules.mjs";
import { isCheck, needsLicence, weaker } from "./weaker-checks.mjs";

const [repo, sha] = process.argv.slice(2);
const dryRun = process.argv.includes("--dry-run");
const gh = (...args) =>
  execFileSync("gh", ["api", ...args], {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  });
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
/** Both names of a file that was moved. */
const namesOf = ({ filename, previous_filename }) => [filename, previous_filename].filter(Boolean);
/** The text of a file at a commit, only ever read as text. */
const textAt = (file, commit) =>
  ifThere(
    "-H",
    "Accept: application/vnd.github.raw+json",
    `repos/${repo}/contents/${file.split("/").map(encodeURIComponent).join("/")}?ref=${commit}`,
  );

/**
 * What the pull request that this one undoes did to the checks. GitHub's button names the branch revert-<number>-<branch>.
 * The name alone proves nothing: that pull request has to have been merged into the same branch.
 */
function findUndone({ head, base }) {
  const number = /^revert-(\d+)-/.exec(head.ref)?.[1];
  const undone = number && JSON.parse(ifThere(`repos/${repo}/pulls/${number}`));
  if (!undone?.merged || undone.base.ref !== base.ref) return undefined;
  const { merge_commit_sha: merged } = undone;
  const changed = all(`repos/${repo}/pulls/${number}/files?per_page=100`).flatMap(namesOf);
  return { changed, merged, before: JSON.parse(gh(`repos/${repo}/commits/${merged}`)).parents[0].sha };
}

/** Checks that would be weaker with this pull request than where it started. */
function findWeakerChecks(files, detail) {
  const touched = files.flatMap(namesOf).filter(isCheck);
  if (!touched.length) return [];
  const start = JSON.parse(gh(`repos/${repo}/compare/${detail.base.sha}...${sha}?per_page=1`)).merge_base_commit.sha;
  const undone = findUndone(detail);
  /** Exactly what the undone pull request did to this file is taken back, and nobody has changed the file since. */
  const isUndo = (file, after) =>
    undone?.changed.includes(file) &&
    textAt(file, undone.before) === after &&
    textAt(file, undone.merged) === textAt(file, detail.base.sha);
  return [...new Set(touched)].flatMap((file) => {
    const after = textAt(file, sha);
    // An undo brings back what was there before, which may well have had fewer checks. Anything else is compared.
    const what = isUndo(file, after) ? [] : weaker(file, textAt(file, start), after);
    return [
      ...what.map((words) => ({ code: WEAKER_CHECK, file, what: words })),
      ...(file === "package.json" && after && needsLicence(after) ? [NEEDS_LICENCE] : []),
    ];
  });
}

/** Every reason to stop one pull request. */
function judge(number) {
  const detail = JSON.parse(gh(`repos/${repo}/pulls/${number}`));
  if (isRelease(detail))
    return {
      detail,
      reasons: [],
      description: "Between development and production: everything in it has passed the rules before.",
    };
  const files = all(`repos/${repo}/pulls/${number}/files?per_page=100`);
  const reasons = [
    ...findReasons(files),
    ...findWeakerChecks(files, detail),
    ...(files.length === detail.changed_files ? [] : [INCOMPLETE]),
  ];
  if (!reasons.length) return { detail, reasons, description: "No rule stops this change." };
  const [{ code, file, what }] = reasons;
  const others = reasons.length > 1 ? ` (+${reasons.length - 1} more)` : "";
  return {
    detail,
    reasons,
    description:
      `${code}${others}: ${file.split("/").at(-1).slice(0, 50)} ${what}. "Details" says how to fix it.`.slice(0, 140),
  };
}

const MARK = "<!-- protected-files -->";
/** One comment in each pull request, kept up to date. One that never broke a rule gets none. */
function comment({ detail, reasons, description }) {
  const mine = all(`repos/${repo}/issues/${detail.number}/comments?per_page=100`).find(
    (c) => c.user?.login === "github-actions[bot]" && c.body.startsWith(MARK),
  );
  const text = reasons.length ? explain(repo, reasons) : `### No rule stops this change any more\n\n${description}`;
  const body = `${MARK}\n${text}\n\n<sub>For ${sha.slice(0, 7)}.</sub>`;
  if (dryRun) console.log(body);
  else if (mine) gh("-X", "PATCH", `repos/${repo}/issues/comments/${mine.id}`, "-f", `body=${body}`);
  else if (reasons.length) gh("-X", "POST", `repos/${repo}/issues/${detail.number}/comments`, "-f", `body=${body}`);
}

// A status belongs to a commit, and one commit can be open into several branches, under several names.
const judged = all(`repos/${repo}/pulls?state=open&per_page=100`)
  .filter(({ head }) => head.sha === sha)
  .map(({ number }) => judge(number));
if (!judged.length) {
  console.log("No open pull request has this commit as its latest; nothing to check.");
  process.exit(0);
}

const worst = judged.find(({ reasons }) => reasons.length) ?? judged[0];
const state = worst.reasons.length ? "failure" : "success";
const target = worst.reasons.length ? ruleUrl(repo, worst.reasons[0].code) : `${worst.detail.html_url}/files`;
for (const { detail, reasons, description } of judged) {
  console.log(`PR ${detail.number}: ${reasons.length ? "failure" : "success"}. ${description}`);
  for (const { code, file, what } of reasons) console.log(`  - ${code} ${file} ${what}`);
}
if (!dryRun)
  gh(
    "-X",
    "POST",
    `repos/${repo}/statuses/${sha}`,
    "-f",
    `state=${state}`,
    "-f",
    "context=protected-files",
    "-f",
    `description=${worst.description}`,
    "-f",
    `target_url=${target}`,
  );
judged.forEach(comment);
