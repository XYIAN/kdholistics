// Lets a test draw a part from src/components/ without a browser: the TypeScript is taken out, "@/" stands for src/.
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import ts from "typescript";

const root = new URL("../..", import.meta.url).pathname;
const fromHere = createRequire(import.meta.url);
const { createElement } = fromHere("react");
const { renderToStaticMarkup } = fromHere("react-dom/server");
const loaded = new Map();

function load(file) {
  if (loaded.has(file)) return loaded.get(file).exports;
  const module = { exports: {} };
  loaded.set(file, module);
  const { outputText } = ts.transpileModule(readFileSync(file, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true } });
  const need = (name) => {
    const place = name.startsWith("@/") ? `${root}src/${name.slice(2)}` : name.startsWith(".") ? path.join(path.dirname(file), name) : undefined;
    return place ? load(["", ".ts", ".tsx"].map((end) => place + end).find((one) => /\.tsx?$/.test(one) && existsSync(one))) : fromHere(name);
  };
  new Function("module", "exports", "require", outputText)(module, module.exports, need);
  return module.exports;
}

/** The HTML of a part: draw("LinkRows", { links }). */
export const draw = (name, options) => renderToStaticMarkup(createElement(load(`${root}src/components/${name}.tsx`).default, options));
