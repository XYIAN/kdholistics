// Run with: npm test. The log is silent for visitors, and speaks for whoever switched it on.
import assert from "node:assert/strict";
import { afterEach, mock, test } from "node:test";
import { log } from "../src/lib/log.ts";

const spoken = mock.method(console, "info", () => {});
const storage = (getItem) => Object.defineProperty(globalThis, "localStorage", { value: { getItem }, configurable: true });
afterEach(() => spoken.mock.resetCalls());

test("a visitor's browser stays silent", () => {
  storage(() => null);
  log("calendar gave up", { heard: false });
  assert.equal(spoken.mock.callCount(), 0);
});

test("switched on, it says what happened, with the details", () => {
  storage((key) => (key === "site-log" ? "on" : null));
  log("calendar gave up", { heard: false });
  assert.deepEqual(spoken.mock.calls.map((call) => call.arguments), [["[site] calendar gave up", { heard: false }]]);
});

test("a browser that blocks its storage stays silent, and nothing breaks", () => {
  storage(() => {
    throw new Error("blocked");
  });
  log("calendar gave up");
  assert.equal(spoken.mock.callCount(), 0);
});
