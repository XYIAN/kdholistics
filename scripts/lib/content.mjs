// Lets a test read the files in src/content/ the way the site does, where "@/" stands for src/.
import { existsSync, globSync } from "node:fs";
import { registerHooks } from "node:module";
import { pathToFileURL } from "node:url";

const root = new URL("../..", import.meta.url).pathname;

registerHooks({
  resolve(name, context, next) {
    const file =
      name.startsWith("@/") &&
      ["ts", "tsx"].map((end) => `${root}src/${name.slice(2)}.${end}`).find((f) => existsSync(f));
    return next(file ? pathToFileURL(file).href : name, context);
  },
});

/** Everything in src/content/: [["src/content/menu.ts", { menuItems }], ...] */
export const allContent = () =>
  Promise.all(
    globSync("src/content/**/*.ts", { cwd: root })
      .sort()
      .map(async (file) => [file, await import(root + file)]),
  );
