import { globSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { ESLint } from "eslint";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const root = new URL("../..", import.meta.url).pathname;

/** Every file the site is made of, and some that may come: a page, a part in a folder of its own, a new folder at the top. */
const files = [
  ...globSync("src/**/*.{ts,tsx}", { cwd: root }),
  "src/app/new/page.tsx",
  "src/components/new/New.tsx",
  "src/features/new/New.tsx",
  "src/lib/new.ts",
  "src/content/new.ts",
  "src/new/new.ts",
  "src/lib/new.js",
  "new/New.tsx",
];

/** What Next.js and jsx-a11y bring along. Another version may bring other rules, and then those count. */
const brought = [
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.{ts,tsx}"],
    rules: nextVitals.find(({ plugins }) => plugins?.["jsx-a11y"]).plugins["jsx-a11y"].configs.recommended.rules,
  },
];

// What the site adds: in which files, which rule, and what may not be imported there.
// The guard keeps each of these lines as it is, because of the code in it. More lines are fine.
const OWN = [
  ["KD-P06", /./, "import/no-cycle"],
  ["KD-P06", /./, "import/no-duplicates"],
  ["KD-P06", /^(?!src\/lib\/log\.ts$)/, "no-console"],
  ["KD-P06", /\.tsx?$/, "@typescript-eslint/consistent-type-imports"],
  ["KD-P06", /^src\/content\//, "no-restricted-imports", ["**/lib/*", "**/components/*", "**/features/*", "**/app/*"]],
  ["KD-P06", /^src\/lib\//, "no-restricted-imports", ["**/components/*", "**/features/*", "**/app/*"]],
  ["KD-P06", /^src\/components\//, "no-restricted-imports", ["**/features/*", "**/app/*"]],
  ["KD-P06", /^src\/features\//, "no-restricted-imports", ["**/features/*", "**/app/*", "../*"]],
];

const settings = (config) => {
  const eslint = new ESLint({ cwd: root, overrideConfigFile: true, overrideConfig: config });
  return (file) => eslint.calculateConfigForFile(root + file);
};

/** Where lint looks less closely than it has to, asked of ESLint itself: "src/lib/x.ts: no-console". */
export async function looser(config) {
  const [ours, least] = [settings(config), settings(brought)];
  const found = [];
  for (const file of files) {
    const is = await ours(file);
    if (!is) {
      found.push(`${file}: lint does not look at it`);
      continue;
    }
    if (is.linterOptions.noInlineConfig !== true) found.push(`${file}: a comment can switch a rule off`);
    for (const [rule, [severity, ...options]] of Object.entries((await least(file)).rules)) {
      const [now = 0, ...nowWith] = is.rules[rule] ?? [];
      if (now < severity || (severity > 0 && !isDeepStrictEqual(nowWith, options))) found.push(`${file}: ${rule}`);
    }
    for (const [, where, rule, kept] of OWN) {
      const [now = 0, options] = is.rules[rule] ?? [];
      const groups = options?.patterns?.flatMap(({ group = [] }) => group) ?? [];
      if (where.test(file) && (now < 2 || kept?.some((one) => !groups.includes(one)))) found.push(`${file}: ${rule}`);
    }
  }
  return found;
}
