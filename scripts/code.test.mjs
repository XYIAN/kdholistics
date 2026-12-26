// Run with: npm test. Finds what is left lying around: files and packages that nothing uses.
import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

const root = new URL("..", import.meta.url).pathname;
const read = (file) => readFileSync(root + file, "utf8");
const code = globSync("src/**/*.{ts,tsx}", { cwd: root });
const outside = ["next.config.js", "eslint.config.mjs", ...globSync("scripts/**/*.mjs", { cwd: root })];
/** Everything a file imports: "@/lib/events", "./BookingCalendar", "primereact/accordion". */
const imports = (file) => [...read(file).matchAll(/(?:from|import|import\(|require\()\s*["']([^"']+)["']/g)].map((m) => m[1]);
/** The file in src/ that an import means, without its ending; anything else as it is written. */
const target = (from, name) => (name.startsWith("@/") ? `src/${name.slice(2)}` : name.startsWith(".") ? path.join(path.dirname(from), name) : name).replace(/\.tsx?$/, "");
const used = new Set([...code, ...outside].flatMap((file) => imports(file).map((name) => target(file, name))));

test("every file in src is used by a page", () => {
  const unused = code.filter((file) => !file.startsWith("src/app/") && !used.has(file.replace(/\.tsx?$/, "")));
  assert.ok(code.length > 30);
  assert.deepEqual(unused, [], "nothing imports these files: use them or remove them");
});

test("every style file is part of the site", () => {
  const styles = globSync("src/styles/**/*.scss", { cwd: root });
  const inUse = new Set([...styles.flatMap((file) => [...read(file).matchAll(/@(?:use|forward|import) "([^"]+)"/g)].map((m) => path.join(path.dirname(file), m[1]))), ...used]);
  const names = (file) => [file, file.replace(/_?([^/]+)\.scss$/, "$1"), file.replace(/\/_index\.scss$/, "")];
  assert.ok(styles.length > 10);
  assert.deepEqual(styles.filter((file) => !names(file).some((name) => inUse.has(name))), []);
});

test("every package the site ships is used", () => {
  const all = [...used, ...globSync("src/**/*.scss", { cwd: root }).flatMap((file) => [...read(file).matchAll(/@(?:use|import) "([^"]+)"/g)].map((m) => m[1]))];
  const needed = ["react-dom"]; // Next uses it
  const unused = Object.keys(JSON.parse(read("package.json")).dependencies).filter((name) => !needed.includes(name) && !all.some((one) => one === name || one.startsWith(`${name}/`)));
  assert.deepEqual(unused, [], "nothing uses these packages: remove them from package.json");
});

test("every export is used by another file", () => {
  const all = [...code, ...outside].map((file) => ({ file, text: read(file) }));
  const byNext = /^(default|metadata|viewport|generateStaticParams|generateMetadata|dynamic|dynamicParams)$/;
  const unused = code.flatMap((file) =>
    [...read(file).matchAll(/^export (?:async )?(?:const|let|function|class|interface|type) (\w+)/gm)]
      .map(([, name]) => name)
      .filter((name) => !(file.startsWith("src/app/") && byNext.test(name)) && !all.some((other) => other.file !== file && new RegExp(`\\b${name}\\b`).test(other.text)))
      .map((name) => `${file}: ${name}`),
  );
  assert.deepEqual(unused, [], "nothing else uses these: take the word export away, or the whole thing");
});
