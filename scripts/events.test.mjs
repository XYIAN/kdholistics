// Run with: npm test. How the Events page writes dates and splits the list. The events themselves: content.test.mjs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { dayInWords, sortEvents, today } from "../src/lib/events.ts";

test("dates are written out", () => {
  assert.equal(dayInWords("2024-04-23"), "April 23rd, 2024");
  const days = {
    1: "1st",
    2: "2nd",
    3: "3rd",
    4: "4th",
    11: "11th",
    12: "12th",
    13: "13th",
    21: "21st",
    22: "22nd",
    30: "30th",
    31: "31st",
  };
  for (const [day, written] of Object.entries(days))
    assert.equal(dayInWords(`2027-01-${day.padStart(2, "0")}`), `January ${written}, 2027`);
});

test("events are split by the day, upcoming soonest first and past latest first", () => {
  const list = ["2027-05-15", "2027-05-08", "2027-06-01", "2027-04-23"].map((date) => ({ date }));
  const { upcoming, past } = sortEvents(list, "2027-05-15");
  assert.deepEqual(
    upcoming.map((e) => e.date),
    ["2027-05-15", "2027-06-01"],
  );
  assert.deepEqual(
    past.map((e) => e.date),
    ["2027-05-08", "2027-04-23"],
  );
});

test("an event of several days is written as one, and is over after its last", () => {
  assert.equal(dayInWords("2027-01-03", "2027-01-05"), "January 3rd to 5th, 2027");
  assert.equal(dayInWords("2027-01-31", "2027-02-02"), "January 31st to February 2nd, 2027");
  assert.equal(dayInWords("2026-12-31", "2027-01-01"), "December 31st, 2026 to January 1st, 2027");
  const retreat = { date: "2027-01-03", lastDay: "2027-01-05" };
  assert.equal(sortEvents([retreat], "2027-01-05").upcoming.length, 1);
  assert.equal(sortEvents([retreat], "2027-01-06").past.length, 1);
});

test("today is the day in California, not the visitor's", () => {
  assert.equal(today(new Date("2027-01-04T07:00:00Z")), "2027-01-03"); // 11 pm there
  assert.equal(today(new Date("2027-01-04T09:00:00Z")), "2027-01-04"); // 1 am there
});
