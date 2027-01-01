// What stops a pull request. No file waits for a person: a machine reads what was added, and says which rule it breaks.
// Explained in docs/rules.md, and in docs/collaboration.md for how it runs.

import path from "node:path/posix";

// Every reason to stop a change has a code. docs/rules.md has a section for each: what it is about, and the proper
// way to do it. A test keeps the two alike. A code never changes its meaning, and KD-P01 is not used again.
const PICTURE_NAME = ["KD-P02", "has a name a picture here cannot have"];
const TOO_LARGE = ["KD-P03", "is too large a change to check"];
export const PLACE_IN_PICTURE = "KD-P05"; // found by check-site.mjs
export const INCOMPLETE = { code: "KD-P04", file: "", what: "the list of changed files is incomplete" };
export const WEAKER_CHECK = "KD-P06"; // found by weaker-checks.mjs
// prettier-ignore
export const NEEDS_LICENCE = { code: "KD-P07", file: "package.json", what: "asks for a version of PrimeReact or PrimeIcons that needs a paid licence" };

// Lines that must not be added to what visitors get: outside scripts, tracking, forms that send data, keys.
// One rule stays one line, however long: the guard compares the lines (weaker-checks.mjs).
// prettier-ignore
const RISKY = [
  ["KD-R01", "adds a script to the page", /<script\b|next\/script|dangerouslySetInnerHTML|\beval\(/i],
  ["KD-R02", "adds visitor tracking", /googletagmanager|google-analytics|\bgtag\(|\bfbq\(|hotjar|clarity\.ms|plausible\.io|posthog/i],
  ["KD-R03", "loads something from another website", /@import\s+(url\()?\s*["']?(https?:)?\/\/|url\(\s*["']?(https?:)?\/\/|\bsrc(set)?\s*[=:]\s*\{?\s*["'`](https?:)?\/\//i],
  ["KD-R04", "shows another website inside a page", /<(iframe|object|embed)\b|srcdoc/i],
  ["KD-R05", "sends or collects data", /\bfetch\(|XMLHttpRequest|sendBeacon|<form\b/i],
  ["KD-R06", "builds a part of the page by script", /createElement\(\s*["'`](script|iframe|form|object|embed)|(?<!dangerouslySet)innerHTML|insertAdjacentHTML|document\.write/i],
  ["KD-R07", "uses a package the site does not already use", /^\+\s*(?:import\b|export\b[^"']*\bfrom\b|\}\s*from\b)[^"']*["'](?!\.|@\/|node:|react["']|next(?:\/(?:image|link|navigation|font\/google))?["']|prime(?:react|icons)\b)[^"']+["']/],
  ["KD-R08", "has something that looks like a secret key", /\bsk[-_](live|test|ant|proj)[-_]?\w{8,}|\bAKIA[0-9A-Z]{16}\b|\bgh[pousr]_\w{20,}|\bAIza[\w-]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY/],
  ["KD-R09", "reads a private setting", /process\.env/],
  ["KD-R10", "switches a check off for one line", /eslint-disable|@ts-(ignore|nocheck|expect-error)/],
];

/** Found by leavesSite and in moved files, not by a pattern alone: it depends on where the file is. */
const OUTSIDE = ["KD-R11", "uses code from outside src/"];

const KEY = RISKY.find(([code]) => code === "KD-R08");

export const CODES = [
  PICTURE_NAME[0],
  TOO_LARGE[0],
  INCOMPLETE.code,
  PLACE_IN_PICTURE,
  WEAKER_CHECK,
  NEEDS_LICENCE.code,
  ...RISKY.map(([code]) => code),
  OUTSIDE[0],
];

/** Where the rule is explained, on the branch that everything starts from. */
export const ruleUrl = (repo, code) =>
  `https://github.com/${repo}/blob/development/docs/rules.md#${code.toLowerCase()}`;

/**
 * Guides, checks and settings: they may name what is not allowed in a page. Everything else can end up at the visitor,
 * also from a folder that is new.
 */
const isShipped = (file) =>
  !/^(docs|scripts|\.github|\.claude)\/|^[^/]+\.(md|json|toml)$|^\.[^/]+$|^(eslint\.config\.mjs|next\.config\.js|LICENSE)$/.test(
    file,
  );
/** Whether an added line names a file that is not in src/ or public/: "../../docs/x", "@/../x", or a link file, which holds nothing but the way. */
const leavesSite = (file, line) =>
  [...line.matchAll(/["'`]((?:\.\.?|@)(?:\/[^"'`]*)?)["'`]/g), ...line.matchAll(/^\+(\.\.?\/\S+)$/g)]
    .map(([, way]) => (way.startsWith("@") ? path.join("src", way.slice(1)) : path.join(path.dirname(file), way)))
    .some((place) => !/^(src|public)(\/|$)/.test(place));
const isPicture = (file) => /^public\/.*\.(jpe?g|png|webp|avif|gif|svg|hei[cf]|tiff?)$/i.test(file);
/** Small letters in the ending, and straight in the folder where the site looks for them. */
const isGoodPicture = (file) => /^public\/images\/[^/]+\.(jpe?g|png|webp|avif)$/.test(file);

/**
 * From development to production, or back after an undo on the website: all of it has passed these rules
 * on its way into the one or the other.
 * @param pull GitHub's answer for one pull request
 */
export const isRelease = ({ head, base }) =>
  head.repo?.full_name === base.repo.full_name &&
  head.ref !== base.ref &&
  [head.ref, base.ref].every((ref) => [base.repo.default_branch, "production"].includes(ref));

/**
 * @param files entries of GitHub's "list pull request files" answer
 * @returns {{ code: string, file: string, what: string }[]} one for each rule and file, never the line itself: it may hold a key
 */
export function findReasons(files) {
  const found = new Map();
  const stop = ([code, what], file) => found.set(`${code} ${file}`, { code, file, what });
  for (const { filename, previous_filename, status, changes, patch } of files) {
    if (status === "removed") continue;
    if (isPicture(filename) && !isGoodPicture(filename)) stop(PICTURE_NAME, filename);
    // GitHub leaves out the text of a very large change. The lock file is written by npm, and always long.
    if (patch === undefined && changes > 0 && filename !== "package-lock.json") stop(TOO_LARGE, filename);
    // GitHub shows only what changed on the way, and nobody has read the rest.
    if (previous_filename && isShipped(filename) && !isShipped(previous_filename) && !isPicture(filename))
      stop(OUTSIDE, filename);
    const rules = isShipped(filename) ? RISKY : [KEY];
    for (const line of (patch ?? "").split("\n").filter((l) => l.startsWith("+"))) {
      for (const rule of rules) if (rule[2].test(line)) stop(rule, filename);
      if (isShipped(filename) && leavesSite(filename, line)) stop(OUTSIDE, filename);
    }
  }
  return [...found.values()];
}

/** The comment in the pull request. File names come from the pull request, so they are shown as plain text only. */
export function explain(repo, reasons) {
  const rows = reasons
    .slice(0, 30)
    .map(
      ({ code, file, what }) =>
        `| [**${code}**](${ruleUrl(repo, code)}) | ${file ? `\`${file.replace(/[`|\r\n]/g, "?")}\` ` : ""}${what} |`,
    );
  const more = reasons.length > rows.length ? `\n\nAnd ${reasons.length - rows.length} more.` : "";
  return `### This change was stopped by a rule\n\nNothing is broken, and nothing is live. Each code leads to what the rule is for and the proper way to do it.\n\n| Rule | What was found |\n|---|---|\n${rows.join("\n")}${more}\n\n**Kas:** tell Claude "A rule stopped this change, please read the comment and fix it".`;
}
