// Notices when a pull request removes a check or makes it easier to pass (KD-P06 in docs/rules.md).
// It compares the texts of a file and runs nothing from the pull request. What it cannot see is in docs/rules.md,
// "What this check does not see": above all a check whose own code says less than before.

/** The checks, and the settings that decide what is checked, built and sent to visitors. ESLint takes the config that is nearest to a file, in any folder. */
export const isCheck = (file) =>
  /^(\.github\/(workflows|actions)|scripts|netlify)\/|^public\/_(headers|redirects)$|(^|\/)eslint\.config\.\w+$|^next\.config\.\w+$|^(package|tsconfig)\.json$|^netlify\.toml$/.test(
    file,
  );

const all = (text, pattern) => [...text.matchAll(pattern)].map((m) => m[1] ?? m[0]);
const gone = (before, after) => before.filter((one) => !after.includes(one));
const more = (before, after, pattern) => all(after, pattern).length > all(before, pattern).length;
/** Without the lines that are only a note. */
const withoutNotes = (text) => text.replace(/^\s*(#|\/\/).*$/gm, "");
const lines = (text) =>
  withoutNotes(text)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
const parsed = (text) => {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
};

const jobs = (text) => all(text.slice(text.indexOf("\njobs:")), /^ {2}([\w-]+):\s*$/gm);
const commands = (text) =>
  all(text, /^\s*(?:- )?run: (.+)$/gm).flatMap((line) => all(line, /node scripts\/\S+|npm (?:run \w+|test)/g));

/** What the ruleset asks for. A job of the same name in another workflow could answer in its place. */
const REQUIRED = /^\s*(?:- )?(?:name:\s*["']?)?(verify|accessibility|protected-files)["']?(?::\s*)?$/gm;
const rights = (text) => all(text, /([\w-]+)["']?:\s*["']?write(?:-all)?(?![\w-])/g);
/** What `after` has and `before` has not, counting things that are there twice. */
const added = (before, after) =>
  before.reduce((rest, one) => (rest.includes(one) ? rest.toSpliced(rest.indexOf(one), 1) : rest), after);
const power = (file, before, after) => [
  ...(more(before, after, /pull_request_target/g)
    ? ["starts with pull_request_target, which gives strangers' changes the rights of this repository"]
    : []),
  ...(added(rights(before), rights(after)).length ? ["asks for more rights to write"] : []),
  ...(file.includes("/workflows/") &&
  all(after, /^\s*permissions:/gm).length < Math.max(1, all(before, /^\s*permissions:/gm).length)
    ? ["does not say what it may do (permissions:)"]
    : []),
  ...(more(before, after, /\bsecrets\b/gi) ? ["uses a secret it did not use before"] : []),
  ...(more(before, after, REQUIRED) ? ["has a job with the name of a required check"] : []),
];

const workflow = (before, after) => [
  ...gone(jobs(before), jobs(after)).map((job) => `has no job "${job}" any more`),
  ...gone(commands(before), commands(after)).map((command) => `does not run "${command}" any more`),
  ...(more(before, after, /continue-on-error|\|\| *(?:true|:|exit 0)|^\s*(?:- )?if:/gm)
    ? ["lets a check be skipped or fail unnoticed"]
    : []),
];

const packages = (before, after) => {
  const scripts = parsed(after)?.scripts;
  if (!scripts) return ["cannot be read"];
  const names = ["lint", "typecheck", "test", "build"];
  const beside = [...names, "install", "prepare"].flatMap((name) => [`pre${name}`, `post${name}`]); // npm runs these by itself
  return [...names, "install", "prepare", ...beside]
    .filter((name) => scripts[name] !== parsed(before).scripts[name])
    .map((name) => `changes what "npm run ${name}" does`);
};

/** Every known problem in a list. Which pages there have to be is not one: Kas decides that. */
const problems = (list) =>
  Object.entries(list)
    .filter(([name]) => name !== "requiredPages")
    .flatMap(([, value]) => value)
    .map(String);
const knownProblems = (before, after) => {
  const list = parsed(after);
  if (!list) return ["cannot be read"];
  return gone(problems(list), problems(parsed(before))).length ? ["calls a new problem a known one"] : [];
};

const limits = (text) =>
  Object.fromEntries(
    [...text.matchAll(/^const (MAX_\w+) = ([\d *]+)/gm)].map(([, name, sum]) => [
      name,
      sum.split("*").reduce((product, n) => product * Number(n), 1),
    ]),
  );
const ruleLines = (text) => all(text, /^.*"KD-[PR]\d\d".*$/gm).map((line) => line.trim());
const script = (before, after) => [
  ...gone(ruleLines(before), ruleLines(after)).map(
    (line) => `drops or changes the rule ${line.match(/KD-[PR]\d\d/)[0]}`,
  ),
  ...Object.entries(limits(before))
    .filter(([name, max]) => !(limits(after)[name] <= max))
    .map(([name]) => `raises the limit ${name}, or drops it`),
  ...(all(after, /^test\(/gm).length < all(before, /^test\(/gm).length ||
  more(before, after, /\{ *(?:skip|todo|only):/g)
    ? ["has fewer tests than before, or skips one"]
    : []),
];

/** Settings of TypeScript that find more when they are on. "noCheck" and "noResolve" are the other way round. */
const STRICT = /^(strict|always|exact|useUnknown|no(?!Check|Resolve|Emit)[A-Z])/;
const types = (before, after) => {
  const [old, now] = [parsed(before), parsed(after)];
  if (!now) return ["cannot be read"];
  const [was, is] = [old.compilerOptions ?? {}, now.compilerOptions ?? {}];
  const looser = Object.keys({ ...was, ...is }).some((name) =>
    STRICT.test(name)
      ? (was[name] === true && is[name] !== true) || (is[name] === false && was[name] !== false)
      : /^no(Check|Resolve)$/.test(name) && is[name] && !was[name],
  );
  const fewer =
    gone(old.include ?? [], now.include ?? []).length ||
    gone(now.exclude ?? [], old.exclude ?? []).length ||
    ["extends", "files", "references"].some((name) => JSON.stringify(old[name]) !== JSON.stringify(now[name]));
  const elsewhere = ["paths", "baseUrl", "rootDirs"].some(
    (name) => JSON.stringify(was[name]) !== JSON.stringify(is[name]),
  );
  return [
    ...(elsewhere ? ['lets an import such as "@/lib/log" lead somewhere else'] : []),
    ...(looser ? ["checks types less strictly"] : []),
    ...(fewer ? ["checks the types of fewer files, or takes settings from another one"] : []),
  ];
};

const KEPT = [/output: "export"/, /reactStrictMode: true/];
const building = (before, after) => [
  ...(more(before, after, /ignoreBuildErrors|ignoreDuringBuilds|tsconfigPath|alias/gi)
    ? ["lets the build pass with errors, or lets an import lead somewhere else"]
    : []),
  ...(KEPT.some((line) => line.test(before) && !line.test(after)) ? ["drops a setting the site is built on"] : []),
];

const REDIRECT = /^(\[\[redirects\]\]|(from|to|status|force) *=)/;
const NODE = /^NODE_VERSION *=/;
/** What may be new in netlify.toml: another Node, a header, a redirect. Everything else decides what is run. */
const HARMLESS = /^(\[build(\.environment)?\]|\[\[headers\]\]|\[headers\.values\]|for *=|(X|[A-Z][a-z]+)(-[\w-]+)? *=)/;
const hosting = (file, before, after) => {
  const [was, is] = [lines(before), lines(after)];
  // Her own address, written out, is this website: https://holistickas.com/...
  const away = is.filter(
    (line) =>
      /^(to *= *["']|\/\S*\s+)(?!https:\/\/holistickas\.com(\/|["'\s]|$))(https?:)?\/\//.test(line) &&
      !was.includes(line),
  );
  const dropped = gone(was, is).filter((line) => !REDIRECT.test(line) && !NODE.test(line));
  const strange = gone(is, was).filter((line) => !REDIRECT.test(line) && !NODE.test(line) && !HARMLESS.test(line));
  return [
    ...(away.length ? ["sends visitors on to another website"] : []),
    ...((file !== "public/_redirects" && dropped.length) || (file === "netlify.toml" && strange.length)
      ? ["changes how the website is built or sent"]
      : []),
  ];
};

/**
 * @param before the text of the file where the pull request started, null when it is new
 * @param after the text it would have, null when it is gone
 * @returns {string[]} what became weaker, in words that go after the name of the file
 */
export function weaker(file, before, after) {
  if (file.startsWith("netlify/"))
    return after === null ? [] : ["is a program on the server, where this site has none"];
  if (file.startsWith("public/_")) return hosting(file, before ?? "", after ?? "");
  if (file.startsWith(".github/")) {
    const [was, is] = [before ?? "", after ?? ""].map(withoutNotes);
    if (after === null) return commands(was).length || all(was, REQUIRED).length ? ["is a check, and is removed"] : [];
    return [...workflow(was, is), ...power(file, was, is)];
  }
  if (before === null) return /\.config\./.test(file) ? ["takes the place of the settings there are"] : [];
  if (after === null) return ["is a check, and is removed"];
  if (file === "netlify.toml") return hosting(file, before, after);
  if (file === "tsconfig.json") return types(before, after);
  if (file.startsWith("next.config.")) return building(...[before, after].map(withoutNotes));
  if (file === "package.json") return packages(before, after);
  if (file.endsWith(".json")) return knownProblems(before, after);
  if (file.startsWith("eslint.config.")) {
    const off = /["'`](?:off|warn)["'`]|:\s*\[?\s*[01]\b|ignores|noInlineConfig: (?!true)/gi;
    const on = /"error"|noInlineConfig: true|\.\.\.\w+/g;
    return more(before, after, off) || more(...[after, before].map(withoutNotes), on)
      ? ["switches a lint rule off"]
      : [];
  }
  return script(before, after);
}

const FREE = { primereact: 10, primeicons: 7 };
/** Whether a package file asks for a version of PrimeReact or PrimeIcons that has to be paid for. */
export function needsLicence(text) {
  const { dependencies = {}, devDependencies = {} } = parsed(text) ?? {};
  return Object.entries({ ...devDependencies, ...dependencies }).some(
    ([name, version]) => name in FREE && !(Number(/^[\^~]?(\d+)\./.exec(version)?.[1]) <= FREE[name]),
  );
}
