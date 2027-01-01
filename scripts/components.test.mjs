// Run with: npm test. docs/components.md is what assistants choose from, so it must name real components.
import assert from "node:assert/strict";
import { existsSync, globSync, readFileSync } from "node:fs";
import { test } from "node:test";

const root = new URL("..", import.meta.url).pathname;
const guide = readFileSync(`${root}docs/components.md`, "utf8");
const [, inUse, later] = guide.match(/### In use\n([\s\S]*?)\n### Good choices[^\n]*\n([\s\S]*?)\n### /);
const listed = (part) => [...part.matchAll(/`([a-z]+)`[^\n]*<https:\/\/v10\.primereact\.org\/([a-z]+)\/>/g)];

test("every PrimeReact component in the guide exists, beside the address of its own page", () => {
  const all = [...listed(inUse), ...listed(later)];
  // A row whose address is not at v10.primereact.org would not be found above.
  const rows = (part) =>
    part.split("\n").filter((line) => line.startsWith("| ") && !/^\| (-|For |Component )/.test(line)).length;
  assert.equal(
    all.length,
    rows(inUse) + rows(later),
    "every row needs a component in `small letters` and an address at https://v10.primereact.org/",
  );
  for (const [, name, page] of all) {
    assert.ok(existsSync(`${root}node_modules/primereact/${name}`), name);
    assert.equal(page, name);
  }
});

test("the guide names the version that is installed", () => {
  const { version } = JSON.parse(readFileSync(`${root}node_modules/primereact/package.json`, "utf8"));
  assert.match(guide, new RegExp(`\\*\\*version ${version}\\*\\*`), `docs/components.md must name version ${version}`);
});

test("the guide lists exactly the PrimeReact components the site uses", () => {
  const used = globSync("src/**/*.{ts,tsx}", { cwd: root }).flatMap((f) =>
    [...readFileSync(root + f, "utf8").matchAll(/(?:from |import\()"primereact\/([a-z]+)"/g)].map((m) => m[1]),
  );
  assert.deepEqual(
    [...new Set(used)].sort(),
    listed(inUse)
      .map(([, name]) => name)
      .sort(),
  );
});

const own = guide.split("\n## PrimeReact")[0];
/** Each entry by the name in its heading: ### `Card` and `Cards`. */
const entries = Object.fromEntries(
  own
    .split(/^### /m)
    .slice(1)
    .map((entry) => [entry.match(/`(\w+)`/)[1], entry]),
);
const parts = globSync("src/components/*.tsx", { cwd: root })
  .map((file) => file.match(/(\w+)\.tsx$/)[1])
  .sort();

test("every part of the site has an entry in the guide, and every entry is a part", () => {
  assert.ok(parts.length > 10);
  assert.deepEqual(
    parts.filter((name) => !entries[name]),
    [],
    "docs/components.md has no entry for these parts in src/components/: write one, as the others are",
  );
  assert.deepEqual(
    Object.keys(entries).filter((name) => !parts.includes(name)),
    [],
    "docs/components.md has an entry for a part that is not in src/components/",
  );
});

test("an entry says what the part is for, how to write it, and what Kas can change, and names every option", () => {
  for (const [name, entry] of Object.entries(entries)) {
    for (const line of ["**For:**", "**Example:**", "**Kas can change:**"])
      assert.ok(entry.includes(line), `docs/components.md: ${name} has no ${line}`);
    const code = readFileSync(`${root}src/components/${name}.tsx`, "utf8");
    // What stands between the braces of an exported part: ({ title, text = [], ...rest }: Props)
    const options = [...code.matchAll(/^export (?:default )?function \w+\(\{([^}]*)\}/gm)].flatMap(([, inside]) =>
      inside
        .split(",")
        .map((one) => one.trim().match(/^\w+/)?.[0])
        .filter((one) => one && one !== "children"),
    );
    assert.deepEqual(
      [...new Set(options)].filter((one) => !entry.includes(`\`${one}`)),
      [],
      `docs/components.md: ${name} does not name these options`,
    );
  }
});
