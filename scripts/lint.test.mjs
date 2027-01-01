// Run with: npm test. Lint is as strict as it has to be, in every file there is and in files that may come.
// This asks ESLint, so it finds what the guard cannot see in the text of the settings. The guard cannot ask:
// the settings are a program, and it never runs a program from a pull request.
import assert from "node:assert/strict";
import { test } from "node:test";
import config from "../eslint.config.mjs";
import { looser } from "./lib/lint.mjs";

test("lint is as strict as it has to be, everywhere", async () => {
  assert.deepEqual(await looser(config), [], "eslint.config.mjs: put these back (KD-P06 in docs/rules.md)");
});

test("lint that got weaker is found, however it is written", async () => {
  const change = (is, to) => {
    assert.ok(config.some(is), "the settings have no such part any more: correct this test");
    return config.map((part) => (is(part) ? to(part) : part));
  };
  const own = ({ rules }) => rules?.["no-console"] === "error" && rules["jsx-a11y/alt-text"];
  const without = (rules, pattern) => Object.fromEntries(Object.entries(rules).filter(([name]) => !pattern.test(name)));
  const OFF = "o" + "ff";
  const cases = {
    "the accessibility rules taken out": change(own, (part) => ({ ...part, rules: without(part.rules, /^jsx-a11y/) })),
    "one rule taken out": change(own, (part) => ({ ...part, rules: without(part.rules, /no-console/) })),
    "rules for one folder only": change(own, (part) => ({ ...part, files: ["src/app/**/*.{ts,tsx}"] })),
    "a rule switched off through a variable": [...config, { files: ["src/lib/**"], rules: { "no-console": OFF } }],
    "a rule switched off in one file": [
      ...config,
      { files: ["src/components/Card.tsx"], rules: { "import/no-cycle": 0 } },
    ],
    "a rule that only warns": [...config, { rules: { "react-hooks/rules-of-hooks": "warn" } }],
    "a rule that lets more pass": [
      ...config,
      { files: ["src/lib/**"], rules: { "no-restricted-imports": ["error", { patterns: ["nothing"] }] } },
    ],
    "what Next.js brings taken out": config.filter(({ name }) => name !== "next/core-web-vitals"),
    "files that are not looked at": [...config, { ignores: ["src/features/**"] }],
    "comments that count again": [...config, { files: ["src/lib/**"], linterOptions: { noInlineConfig: false } }],
  };
  for (const [name, weaker] of Object.entries(cases)) assert.ok((await looser(weaker)).length > 0, name);
  assert.deepEqual(await looser([...config, { rules: { "no-alert": "error" } }]), [], "one more rule is fine");
});
