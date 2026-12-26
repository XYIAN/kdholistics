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
  const rows = (part) => part.split("\n").filter((line) => line.startsWith("| ") && !/^\| (-|For |Component )/.test(line)).length;
  assert.equal(all.length, rows(inUse) + rows(later), "every row needs a component in `small letters` and an address at https://v10.primereact.org/");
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
  const used = globSync("src/**/*.{ts,tsx}", { cwd: root }).flatMap((f) => [...readFileSync(root + f, "utf8").matchAll(/from "primereact\/([a-z]+)"/g)].map((m) => m[1]));
  assert.deepEqual([...new Set(used)].sort(), listed(inUse).map(([, name]) => name).sort());
});

test("the site's own parts in the guide exist", () => {
  const own = guide.split("## PrimeReact")[0];
  for (const [, name] of own.matchAll(/`([A-Z]\w+)`/g)) if (name !== "Cards") assert.ok(existsSync(`${root}src/components/${name}.tsx`), name);
});
