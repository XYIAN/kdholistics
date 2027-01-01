// Run with: npm test. The log is silent for visitors, and speaks for whoever switched it on.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { afterEach, mock, test } from "node:test";
import { log } from "../src/lib/log.ts";

const spoken = mock.method(console, "info", () => {});
const storage = (getItem) =>
  Object.defineProperty(globalThis, "localStorage", { value: { getItem }, configurable: true });
afterEach(() => spoken.mock.resetCalls());

test("a visitor's browser stays silent", () => {
  storage(() => null);
  log("page broke", { path: "/about/" });
  assert.equal(spoken.mock.callCount(), 0);
});

test("switched on, it says what happened, with the details", () => {
  storage((key) => (key === "site-log" ? "on" : null));
  log("page broke", { path: "/about/" });
  assert.deepEqual(
    spoken.mock.calls.map((call) => call.arguments),
    [["[site] page broke", { path: "/about/" }]],
  );
});

test("a browser that blocks its storage stays silent, and nothing breaks", () => {
  storage(() => {
    throw new Error("blocked");
  });
  log("page broke");
  assert.equal(spoken.mock.callCount(), 0);
});

test("a page that breaks tells the log, so that a fault can be found", () => {
  assert.match(
    readFileSync(new URL("../src/app/error.tsx", import.meta.url), "utf8"),
    /^\s*useEffect\(\(\) => log\("page broke"/m,
  );
});
