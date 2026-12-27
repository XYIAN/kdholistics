// Notices when a pull request removes a check or makes it easier to pass (KD-P06 in docs/rules.md).
// It compares the texts of a file and runs nothing from the pull request. What it cannot see is a check whose
// own code says less than before; it is there for an assistant that wanders, not for someone who sets out to cheat.

export const isCheck = (file) => /^\.github\/workflows\/(ci|pr-helper)\.yml$|^scripts\/|^(eslint\.config\.mjs|package\.json)$/.test(file);

const all = (text, pattern) => [...text.matchAll(pattern)].map((m) => m[1] ?? m[0]);
const gone = (before, after) => before.filter((one) => !after.includes(one));
const more = (before, after, pattern) => all(after, pattern).length > all(before, pattern).length;
const parsed = (text) => {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
};

const jobs = (text) => all(text.slice(text.indexOf("\njobs:")), /^ {2}([\w-]+):\s*$/gm);
const commands = (text) => all(text, /^\s*(?:- )?run: (.+)$/gm).flatMap((line) => all(line, /node scripts\/\S+|npm (?:run \w+|test)/g));

const workflow = (before, after) => [
  ...gone(jobs(before), jobs(after)).map((job) => `has no job "${job}" any more`),
  ...gone(commands(before), commands(after)).map((command) => `does not run "${command}" any more`),
  ...(more(before, after, /continue-on-error|\|\| *(?:true|:|exit 0)|^\s*(?:- )?if:/gm) ? ["lets a check be skipped or fail unnoticed"] : []),
];

const packages = (before, after) => {
  const scripts = parsed(after)?.scripts;
  if (!scripts) return ["cannot be read"];
  return ["lint", "typecheck", "test", "build"].filter((name) => scripts[name] !== parsed(before).scripts[name]).map((name) => `changes what "npm run ${name}" does`);
};

/** Every known problem in a list. Which pages there have to be is not one: Kas decides that. */
const problems = (list) => Object.entries(list).filter(([name]) => name !== "requiredPages").flatMap(([, value]) => value).map(String);
const knownProblems = (before, after) => {
  const list = parsed(after);
  if (!list) return ["cannot be read"];
  return gone(problems(list), problems(parsed(before))).length ? ["calls a new problem a known one"] : [];
};

const limits = (text) => Object.fromEntries([...text.matchAll(/^const (MAX_\w+) = ([\d *]+)/gm)].map(([, name, sum]) => [name, sum.split("*").reduce((product, n) => product * Number(n), 1)]));
const ruleLines = (text) => all(text, /^.*"KD-[PR]\d\d".*$/gm).map((line) => line.trim());
const script = (before, after) => [
  ...gone(ruleLines(before), ruleLines(after)).map((line) => `drops or changes the rule ${line.match(/KD-[PR]\d\d/)[0]}`),
  ...Object.entries(limits(before)).filter(([name, max]) => !(limits(after)[name] <= max)).map(([name]) => `raises the limit ${name}, or drops it`),
  ...(all(after, /^test\(/gm).length < all(before, /^test\(/gm).length || more(before, after, /\{ *(?:skip|todo|only):/g) ? ["has fewer tests than before, or skips one"] : []),
];

/**
 * @param before the text of the file where the pull request started, null when it is new
 * @param after the text it would have, null when it is gone
 * @returns {string[]} what became weaker, in words that go after the name of the file
 */
export function weaker(file, before, after) {
  if (before === null) return [];
  if (after === null) return ["is a check, and is removed"];
  if (file.endsWith(".yml")) return workflow(before, after);
  if (file === "package.json") return packages(before, after);
  if (file.endsWith(".json")) return knownProblems(before, after);
  if (file === "eslint.config.mjs") return more(before, after, /"(?:off|warn)"|ignores/gi) ? ["switches a lint rule off"] : [];
  return script(before, after);
}

const FREE = { primereact: 10, primeicons: 7 };
/** Whether a package file asks for a version of PrimeReact or PrimeIcons that has to be paid for. */
export function needsLicence(text) {
  const { dependencies = {}, devDependencies = {} } = parsed(text) ?? {};
  return Object.entries({ ...devDependencies, ...dependencies }).some(([name, version]) => name in FREE && !(Number(/^[\^~]?(\d+)\./.exec(version)?.[1]) <= FREE[name]));
}
