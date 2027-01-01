// Run with: npm test. Which ways to reach Kas are shown. The addresses themselves: content.test.mjs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { reachable } from "../src/lib/channels.ts";

const channels = {
  phone: { name: "Phone", icon: "pi pi-phone", link: "" },
  email: { name: "Email", icon: "pi pi-envelope", link: "mailto:kas@example.com" },
};

test("a way to reach Kas that has no address yet is left out", () => {
  assert.deepEqual(reachable([{ channel: "phone" }, { channel: "email" }], channels), [
    { channel: "email", ...channels.email },
  ]);
});

test("with an address it is back in its place, with the words of its card", () => {
  const known = { ...channels, phone: { ...channels.phone, link: "tel:+18055550100" } };
  const shown = reachable(
    [
      { channel: "phone", text: "Call me" },
      { channel: "email", text: "Write to me" },
    ],
    known,
  );
  assert.deepEqual(
    shown.map(({ name, text, link }) => [name, text, link]),
    [
      ["Phone", "Call me", "tel:+18055550100"],
      ["Email", "Write to me", "mailto:kas@example.com"],
    ],
  );
});
