// Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { isCheck, needsLicence, weaker } from "./weaker-checks.mjs";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
/** What is said when `from` becomes `to` in a file as it is today. */
const change = (file, from, to) => {
  const before = read(file);
  assert.ok(before.includes(from), `${file} has no ${from}`);
  return weaker(file, before, before.replace(from, to));
};

test("the files that check are known, and all of them exist", () => {
  for (const file of [".github/workflows/ci.yml", ".github/workflows/pr-helper.yml", "scripts/check-site.mjs", "scripts/rules.mjs", "scripts/known-a11y.json", "scripts/lib/keyboard.mjs", "eslint.config.mjs", "package.json"]) {
    assert.ok(isCheck(file) && existsSync(new URL(`../${file}`, import.meta.url)), file);
    assert.deepEqual(weaker(file, read(file), read(file)), [], `${file}, unchanged`);
    assert.equal(weaker(file, read(file), null).length, 1, `${file}, removed`);
  }
  for (const file of ["src/content/home.ts", "docs/rules.md", "netlify.toml"]) assert.equal(isCheck(file), false, file);
  assert.deepEqual(weaker("scripts/new.test.mjs", null, 'test("x", () => {});'), [], "a new check is welcome");
});

test("a job, or a command that checks, does not disappear from the workflow", () => {
  const ci = ".github/workflows/ci.yml";
  assert.match(change(ci, "  accessibility:\n", "  a11y:\n")[0], /accessibility/);
  assert.match(change(ci, "      - run: npm run lint\n", "")[0], /npm run lint/);
  assert.match(change(ci, "- run: npm run lint", "# - run: npm run lint")[0], /npm run lint/);
  assert.match(change(ci, "node scripts/check-a11y.mjs", "echo fine")[0], /check-a11y/);
  assert.deepEqual(change(ci, "actions/checkout@v7", "actions/checkout@v8"), []);
  assert.deepEqual(change(ci, "timeout-minutes: 15", "timeout-minutes: 20"), []);
});

test("a check does not learn to pass by itself", () => {
  const ci = ".github/workflows/ci.yml";
  for (const quiet of ["npm run lint || true", "npm run lint\n        continue-on-error: true", "npm run lint\n        if: false"]) assert.ok(change(ci, "npm run lint", quiet).length > 0, quiet);
  assert.ok(change("package.json", '"test": "node --test scripts/"', '"test": "echo ok"').length > 0);
  assert.deepEqual(change("package.json", '"dev": "next dev"', '"dev": "next dev --turbo"'), []);
  assert.ok(change("eslint.config.mjs", "rules: {", 'rules: { "no-undef": "off",').length > 0);
});

test("a test is not taken out or skipped", () => {
  const before = 'test("a", () => {});\ntest("b", () => {});\n';
  for (const after of ['test("a", () => {});\n', before.replace('test("b"', 'test.skip("b"'), before.replace('"b", ', '"b", { skip: true }, ')]) assert.equal(weaker("scripts/x.test.mjs", before, after).length, 1, after);
  assert.deepEqual(weaker("scripts/x.test.mjs", before, before.replace('"b"', '"another name"')), []);
});

test("a rule is not dropped or changed, and a new one may come", () => {
  const rules = 'const A = ["KD-P02", "x"];\nconst RISKY = [\n  ["KD-R01", "y", /<script/],\n];\n';
  assert.match(weaker("scripts/rules.mjs", rules, rules.replace(/ {2}\["KD-R01.*\n/, ""))[0], /KD-R01/);
  assert.match(weaker("scripts/rules.mjs", rules, rules.replace("/<script/", "/<scriptt/"))[0], /KD-R01/);
  assert.deepEqual(weaker("scripts/rules.mjs", rules, rules.replace("];\n", '];\nconst B = ["KD-P09", "z"];\n')), []);
});

test("limits do not grow, and new problems are not called known", () => {
  assert.match(change("scripts/check-site.mjs", "MAX_IMAGE_BYTES = 500 * 1024", "MAX_IMAGE_BYTES = 900 * 1024")[0], /MAX_IMAGE_BYTES/);
  assert.deepEqual(change("scripts/check-site.mjs", "MAX_IMAGE_BYTES = 500 * 1024", "MAX_IMAGE_BYTES = 300 * 1024"), []);
  assert.equal(weaker("scripts/known-a11y.json", '["old"]', '["old", "new"]').length, 1);
  assert.deepEqual(weaker("scripts/known-a11y.json", '["old"]', "[]"), []);
  assert.equal(weaker("scripts/known-issues.json", '{"requiredPages":["/"]}', '{"requiredPages":["/"],"known":["/images/x.png"]}').length, 1);
  assert.deepEqual(weaker("scripts/known-issues.json", '{"requiredPages":["/","/old"]}', '{"requiredPages":["/","/new"]}'), [], "which pages there are is for Kas to say");
});

test("a list or a package file that cannot be read is not taken for a good one", () => {
  for (const file of ["scripts/known-a11y.json", "package.json"]) assert.equal(weaker(file, read(file), "{").length, 1, file);
});

test("PrimeReact and PrimeIcons stay below the versions that cost money", () => {
  const pack = (primereact, primeicons = "7.0.0") => JSON.stringify({ dependencies: { primereact, primeicons } });
  assert.equal(needsLicence(read("package.json")), false);
  for (const version of ["10.9.9", "^10.10.0"]) assert.equal(needsLicence(pack(version)), false, version);
  for (const version of ["11.0.0", "^11.0.0-rc.1", "latest", ">=10"]) assert.equal(needsLicence(pack(version)), true, version);
  assert.equal(needsLicence(pack("10.9.9", "8.0.0")), true);
});
