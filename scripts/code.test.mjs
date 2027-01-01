// Run with: npm test. Finds what is left lying around: files and packages that nothing uses.
import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

const root = new URL("..", import.meta.url).pathname;
const read = (file) => readFileSync(root + file, "utf8");
const code = globSync("src/**/*.{ts,tsx}", { cwd: root });
const withoutComments = (text) => text.replace(/\/\*[\s\S]*?\*\/|(?<=^|\s)\/\/.*$/gm, "");
/** Everything a file imports: "@/lib/events", "./BookingCalendar", "primereact/accordion". */
const imports = (file) =>
  [...withoutComments(read(file)).matchAll(/(?:from|import|import\(|require\()\s*["']([^"']+)["']/g)].map((m) => m[1]);
/** The file in src/ that an import means; anything else as it is written. */
const target = (from, name) => {
  const place = name.startsWith("@/")
    ? `src/${name.slice(2)}`
    : name.startsWith(".")
      ? path.join(path.dirname(from), name)
      : name;
  return (
    ["", ".ts", ".tsx", "/index.ts", "/index.tsx"].map((end) => place + end).find((file) => code.includes(file)) ??
    place
  );
};
/** What the pages need, followed from src/app/ through every import. A file that only a test needs is not in it. */
const used = new Set(code.filter((file) => file.startsWith("src/app/")));
for (const file of used) if (code.includes(file)) for (const name of imports(file)) used.add(target(file, name));

test("every file in src is used by a page", () => {
  assert.ok(code.length > 30);
  assert.deepEqual(
    code.filter((file) => !used.has(file)),
    [],
    "no page needs these files: use them or remove them",
  );
});

test("everything the pages are made of is in src/, under one lint config", () => {
  const files = (pattern) =>
    globSync(pattern, { cwd: root, exclude: (name) => /^(node_modules|\.next|out|\.claude)$/.test(name) });
  assert.deepEqual(
    files("**/*.{ts,tsx,jsx,scss,css}").filter((file) => !file.startsWith("src/") && file !== "next-env.d.ts"),
    [],
    "move these files into src/",
  );
  assert.deepEqual(
    [...used].filter((name) => /^\.\.?\/|^(?!src\/)[^@"]*\.(ts|tsx|js|mjs)$/.test(name)),
    [],
    "a page uses code from outside src/",
  );
  assert.deepEqual(
    files("**/eslint.config.*"),
    ["eslint.config.mjs"],
    "a second lint config takes the place of the first in its folder",
  );
});

test("no comment switches a lint rule off, in any way of writing it", async () => {
  const { ESLint } = await import("eslint");
  const eslint = new ESLint({ cwd: root });
  const found = async (text, filePath) =>
    (await eslint.lintText(text, { filePath: root + filePath }))[0].messages.map(({ ruleId }) => ruleId);
  for (const file of ["src/lib/new.ts", "src/components/New.tsx", "src/lib/new.js"])
    for (const comment of [
      '/* eslint no-console: "off" */',
      "/* eslint no-console: 0 */",
      "/*\n  eslint no-console: off\n*/",
      "/* eslint-disable */",
      "/* eslint-disable no-console */",
    ])
      assert.ok((await found(`${comment}\nconsole.log(1);\n`, file)).includes("no-console"), `${file}: ${comment}`);
  assert.deepEqual(
    await found("console.log(1); // eslint-disable-line\n", "src/lib/new.ts").then((all) => all.includes("no-console")),
    true,
  );
});

test("every style file is part of the site", () => {
  const styles = globSync("src/styles/**/*.scss", { cwd: root });
  const inUse = new Set([
    ...styles.flatMap((file) =>
      [...withoutComments(read(file)).matchAll(/@(?:use|forward|import) "([^"]+)"/g)].map((m) =>
        path.join(path.dirname(file), m[1]),
      ),
    ),
    ...used,
  ]);
  const names = (file) => [file, file.replace(/_?([^/]+)\.scss$/, "$1"), file.replace(/\/_index\.scss$/, "")];
  assert.ok(styles.length > 10);
  assert.deepEqual(
    styles.filter((file) => !names(file).some((name) => inUse.has(name))),
    [],
  );
});

test("every package the site ships is used", () => {
  const all = [
    ...used,
    ...globSync("src/**/*.scss", { cwd: root }).flatMap((file) =>
      [...withoutComments(read(file)).matchAll(/@(?:use|import) "([^"]+)"/g)].map((m) => m[1]),
    ),
  ];
  const needed = ["next", "react-dom"]; // the site is built with them
  const unused = Object.keys(JSON.parse(read("package.json")).dependencies).filter(
    (name) => !needed.includes(name) && !all.some((one) => one === name || one.startsWith(`${name}/`)),
  );
  assert.deepEqual(unused, [], "nothing uses these packages: remove them from package.json");
});

// Goes by the name, so an export called like a common word is not found.
test("no export is left whose name no other file mentions", () => {
  const outside = globSync("scripts/**/*.mjs", { cwd: root });
  const all = [...code, ...outside].map((file) => ({ file, text: withoutComments(read(file)) }));
  const byNext = /^(default|metadata|viewport|generateStaticParams|generateMetadata|dynamic|dynamicParams)$/;
  const unused = code.flatMap((file) =>
    [...read(file).matchAll(/^export (?:async )?(?:const|let|function|class|interface|type) (\w+)/gm)]
      .map(([, name]) => name)
      .filter(
        (name) =>
          !(file.startsWith("src/app/") && byNext.test(name)) &&
          !all.some((other) => other.file !== file && new RegExp(`\\b${name}\\b`).test(other.text)),
      )
      .map((name) => `${file}: ${name}`),
  );
  assert.deepEqual(unused, [], "nothing else uses these: take the word export away, or the whole thing");
});
