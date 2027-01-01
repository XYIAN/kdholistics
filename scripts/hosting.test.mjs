// The site has one address. Netlify also gives it one of its own, which showed a second copy of everything.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");

test("the address Netlify gives the site leads to the real one, to the same page, for good", () => {
  const address = /SITE_URL = "([^"]+)"/.exec(read("src/lib/metadata.ts"))[1];
  const redirects = read("netlify.toml")
    .replace(/^\s*#.*$/gm, "")
    .split("[[redirects]]")
    .slice(1);
  const settings = redirects.map((one) =>
    Object.fromEntries([...one.matchAll(/^\s*(\w+) = "?([^"\n]+)"?$/gm)].map(([, name, value]) => [name, value])),
  );
  assert.deepEqual(
    settings.find(({ from }) => from === "https://kd-holistics.netlify.app/*"),
    {
      from: "https://kd-holistics.netlify.app/*",
      to: `${address}/:splat`,
      status: "301",
      force: "true", // also where there is a page, and there always is
    },
  );
});
