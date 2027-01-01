// Run with: npm test. The quote of the day, and where the butterfly may sit.
import assert from "node:assert/strict";
import { test } from "node:test";
import { quotes } from "../src/content/quotes.ts";
import { freeSpots } from "../src/lib/free-spots.ts";
import { linesOf, quoteFor } from "../src/lib/quotes.ts";

test("the quote stays the same all day, and the next day brings the next one", () => {
  const list = ["a", "b", "c"];
  assert.equal(quoteFor(list, new Date(2027, 0, 3, 0, 1)), quoteFor(list, new Date(2027, 0, 3, 23, 59)));
  const week = [...Array(7).keys()].map((i) => quoteFor(list, new Date(2027, 2, 11 + i, 12))); // the clocks change on the 14th
  for (const [i, quote] of week.entries()) assert.equal(quote, list[(list.indexOf(week[0]) + i) % 3], `day ${i}`);
  assert.equal(quoteFor([], new Date()), undefined);
});

test("a verse has its lines, and other words stay in one piece", () => {
  assert.deepEqual(linesOf("Hope is the thing / That perches"), ["Hope is the thing", "That perches"]);
  assert.deepEqual(linesOf("Open 24/7, and kind"), ["Open 24/7, and kind"]);
});

test("every quote says who said it and where it was checked, and promises no health", () => {
  for (const { text, by, from, checked } of quotes) {
    const where = `src/content/quotes.ts: "${text.slice(0, 40)}"`;
    assert.ok(text.trim() && text.length <= 200, `${where} is empty or longer than 200 letters`);
    assert.ok(by.trim(), `${where} needs "by": who said it`);
    // Her own words need no source. Other people's do.
    if (by !== "Kas")
      assert.ok(
        /^https:\/\//.test(checked ?? "") && from,
        `${where} needs "from", the book, and "checked", the address where the words can be read`,
      );
    assert.doesNotMatch(
      text,
      /\b(heal|cure|disease|illness|remedy|medicine)/i,
      `${where} sounds like a promise about health`,
    );
  }
  assert.equal(
    new Set(quotes.map(({ text }) => text)).size,
    quotes.length,
    "src/content/quotes.ts: a quote is in the list twice",
  );
});

test("the butterfly finds only places where nothing is", () => {
  const view = { left: 0, top: 0, right: 320, bottom: 600 };
  assert.ok(freeSpots(view, [], 48).length > 10);
  assert.deepEqual(freeSpots(view, [view], 48), [], "no room, no butterfly");
  const words = { left: 20, top: 0, right: 200, bottom: 600 };
  const spots = freeSpots(view, [words], 48);
  assert.ok(spots.length > 0);
  for (const { x, y } of spots) assert.ok(x >= 200 && x + 48 <= 320 && y >= 0 && y + 48 <= 600, `${x}, ${y}`);
  assert.deepEqual(freeSpots({ ...view, right: 40 }, [], 48), [], "wider than the page");
});
