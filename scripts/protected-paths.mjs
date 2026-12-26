// What a site-owner change may touch without the maintainer's approval label.
// Anything NOT listed in OPEN is protected, so a new kind of file is protected by default.
// Explained in docs/collaboration.md; AGENTS.md carries the same list in words, and .github/CODEOWNERS
// carries it for GitHub itself, which asks for Kyle's approval on everything that is not open.

export const APPROVAL_LABEL = "kyle-approved";

const OPEN = [
  /^src\/content\//, // the words, events, menu and social links
  /^src\/constants\//,
  /^src\/styles\//, // theme and page styles
  /^src\/app\/(.+\/)?page\.tsx$/, // pages, including new ones
  /^src\/app\/(.+\/)?page\.module\.css$/,
  /^src\/features\//,
  /^src\/components\//,
  /^public\/images\/[^/]+\.(jpe?g|png|webp|avif)$/, // small letters only: GitHub reads CODEOWNERS that way
];

const PROTECTED_INSIDE_OPEN = [
  /^src\/styles\/themes\/_index\.scss$/, // which themes there are, and which one visitors see first
  /^src\/features\/home\/EmailSignup\.tsx$/, // switched off on purpose, collects email addresses
];

export const isProtected = (file) => !OPEN.some((r) => r.test(file)) || PROTECTED_INSIDE_OPEN.some((r) => r.test(file));

// Every reason to stop a change has a code. docs/rules.md has a section for each: what it is about, the proper
// way to do it, and whether it needs Kyle. A test keeps the two alike. A code never changes its meaning.
const PROTECTED_FILE = ["KD-P01", "is a protected file"];
const PICTURE_NAME = ["KD-P02", "has a name a picture here cannot have"];
const TOO_LARGE = ["KD-P03", "is too large a change to check"];
export const PLACE_IN_PICTURE = "KD-P05"; // found by check-site.mjs
export const INCOMPLETE = { code: "KD-P04", file: "", what: "the list of changed files is incomplete" };

// Lines that must not be added even in an open file: outside scripts, tracking, forms that send data, keys.
const RISKY = [
  ["KD-R01", "adds a script to the page", /<script\b|next\/script|dangerouslySetInnerHTML|\beval\(/i],
  ["KD-R02", "adds visitor tracking", /googletagmanager|google-analytics|\bgtag\(|\bfbq\(|hotjar|clarity\.ms|plausible\.io|posthog/i],
  ["KD-R03", "loads something from another website", /@import\s+(url\()?\s*["']?(https?:)?\/\/|url\(\s*["']?(https?:)?\/\/|\bsrc(set)?\s*[=:]\s*\{?\s*["'`](https?:)?\/\//i],
  ["KD-R04", "shows another website inside a page", /<(iframe|object|embed)\b|srcdoc/i],
  ["KD-R05", "sends or collects data", /\bfetch\(|XMLHttpRequest|sendBeacon|<form\b/i],
  ["KD-R06", "builds a part of the page by script", /createElement\(\s*["'`](script|iframe|form|object|embed)|(?<!dangerouslySet)innerHTML|insertAdjacentHTML|document\.write/i],
  ["KD-R07", "uses a package the site does not already use", /from\s+["'](?!\.|@\/|react["']|next\/(image|link|navigation|font\/google)["']|prime(react|icons)\b)[^"']+["']/],
  ["KD-R08", "has something that looks like a secret key", /\bsk[-_](live|test|ant|proj)[-_]?\w{8,}|\bAKIA[0-9A-Z]{16}\b|\bgh[pousr]_\w{20,}|\bAIza[\w-]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY/],
  ["KD-R09", "reads a private setting", /process\.env/],
];

export const CODES = [PROTECTED_FILE[0], PICTURE_NAME[0], TOO_LARGE[0], INCOMPLETE.code, PLACE_IN_PICTURE, ...RISKY.map(([code]) => code)];

/** Where the rule is explained, on main. */
export const ruleUrl = (repo, code) => `https://github.com/${repo}/blob/main/docs/rules.md#${code.toLowerCase()}`;

/**
 * @param files entries of GitHub's "list pull request files" answer
 * @returns {{ code: string, file: string, what: string }[]} one for each rule and file, never the line itself: it may hold a key
 */
export function findProtectedChanges(files) {
  const found = new Map();
  const stop = ([code, what], file) => found.set(`${code} ${file}`, { code, file, what });
  for (const f of files) {
    const hit = [f.filename, f.previous_filename].filter(Boolean).find(isProtected);
    // A key is a key in any file, also in one that Kyle has to approve anyway.
    const keys = RISKY.find(([code]) => code === "KD-R08");
    if ((f.patch ?? "").split("\n").some((l) => l.startsWith("+") && keys[2].test(l))) stop(keys, f.filename);
    if (hit) {
      stop(/^public\/images\/[^/]+\.(jpe?g|png|webp|avif)$/i.test(hit) ? PICTURE_NAME : PROTECTED_FILE, hit);
      continue;
    }
    // GitHub leaves out the text of a very large change; that cannot be checked, so it needs a person.
    if (f.patch === undefined && f.changes > 0) stop(TOO_LARGE, f.filename);
    for (const line of (f.patch ?? "").split("\n").filter((l) => l.startsWith("+")))
      for (const [code, what, pattern] of RISKY) if (pattern.test(line)) stop([code, what], f.filename);
  }
  return [...found.values()];
}

/** The comment in the pull request. File names come from the pull request, so they are shown as plain text only. */
export function explain(repo, reasons) {
  const rows = reasons.slice(0, 30).map(({ code, file, what }) => `| [**${code}**](${ruleUrl(repo, code)}) | ${file ? `\`${file.replace(/[`|\r\n]/g, "?")}\` ` : ""}${what} |`);
  const more = reasons.length > rows.length ? `\n\nAnd ${reasons.length - rows.length} more.` : "";
  return `### This change was stopped by a rule\n\nNothing is broken, and nothing is live. Each code leads to what the rule is for and the proper way to do it. Often no help from Kyle is needed.\n\n| Rule | What was found |\n|---|---|\n${rows.join("\n")}${more}\n\n**Kas:** tell Claude "A rule stopped this change, please read the comment and fix it".`;
}

/**
 * The label counts only if the maintainer put it on, and only for what was in the pull request at that
 * moment: anything pushed afterwards needs it again.
 * @param events the pull request's label events, oldest first
 * @param pushedAt when GitHub first ran the checks for the current commit
 */
export function isApproved({ labels, events, owner, pushedAt }) {
  if (!labels.includes(APPROVAL_LABEL)) return false;
  const last = events.filter((e) => e.event === "labeled" && e.label === APPROVAL_LABEL).at(-1);
  return Boolean(last && pushedAt && last.actor === owner && Date.parse(last.at) >= Date.parse(pushedAt));
}
