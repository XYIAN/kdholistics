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

// Lines that must not be added even in an open file: outside scripts, tracking, forms that send data, keys.
const RISKY = [
  [/<script\b|next\/script|dangerouslySetInnerHTML|\beval\(/i, "adds a script to the page"],
  [/googletagmanager|google-analytics|\bgtag\(|\bfbq\(|hotjar|clarity\.ms|plausible\.io|posthog/i, "adds visitor tracking"],
  [/process\.env/, "reads a private setting"],
  [/createElement\(\s*["'`](script|iframe|form|object|embed)|innerHTML|insertAdjacentHTML|document\.write/i, "builds a part of the page by script"],
  [/<(iframe|object|embed)\b|srcdoc/i, "embeds another website"],
  [/@import\s+(url\()?\s*["']?(https?:)?\/\/|url\(\s*["']?(https?:)?\/\/|\bsrc(set)?\s*[=:]\s*\{?\s*["'`](https?:)?\/\//i, "loads something from another website"],
  [/\bfetch\(|XMLHttpRequest|sendBeacon|<form\b/i, "sends or collects data"],
  [/\bsk[-_](live|test|ant|proj)[-_]?\w{8,}|\bAKIA[0-9A-Z]{16}\b|\bgh[pousr]_\w{20,}|\bAIza[\w-]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY/, "looks like a secret key"],
  [/from\s+["'](?!\.|@\/|react["']|next\/(image|link|navigation|font\/google)["']|prime(react|icons)\b)[^"']+["']/, "uses a package the site does not already use"],
];

/** @param files entries of GitHub's "list pull request files" answer */
export function findProtectedChanges(files) {
  const reasons = [];
  for (const f of files) {
    const paths = [f.filename, f.previous_filename].filter(Boolean);
    const hit = paths.find(isProtected);
    if (hit) {
      reasons.push(`${hit} is a protected file`);
      continue;
    }
    // GitHub leaves out the text of a very large change; that cannot be checked, so it needs a person.
    if (f.patch === undefined && f.changes > 0) reasons.push(`${f.filename} is too large a change to check`);
    for (const line of (f.patch ?? "").split("\n").filter((l) => l.startsWith("+")))
      for (const [pattern, why] of RISKY) if (pattern.test(line)) reasons.push(`${f.filename} ${why}`);
  }
  return [...new Set(reasons)];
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
