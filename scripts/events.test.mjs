// Run with: npm test. The Events page moves an event to "Past events" by its date, so every date must be readable.
import assert from "node:assert/strict";
import { test } from "node:test";
import { EVENTS_LIST } from "../src/constants/events.ts";
import { eventDay, sortEvents } from "../src/lib/events.ts";

test("every event has a date that can be read, and an id of its own", () => {
  for (const { title, date } of EVENTS_LIST) assert.ok(eventDay(date), `"${title}": write the date like "January 3rd, 2027", not "${date}"`);
  assert.equal(new Set(EVENTS_LIST.map(({ eventId }) => eventId)).size, EVENTS_LIST.length, "two events have the same eventId");
});

test("dates are read as they are written on the site", () => {
  assert.equal(eventDay("April 23rd, 2024"), "2024-04-23");
  assert.equal(eventDay("January 3, 2027"), "2027-01-03");
  for (const wrong of ["", "April 2024", "Aprl 3rd, 2027", "February 30th, 2027", "3/1/2027"]) assert.equal(eventDay(wrong), undefined, wrong);
});

test("events are split by the day, upcoming soonest first and past latest first", () => {
  const list = ["May 15th, 2027", "May 8th, 2027", "June 1st, 2027", "April 23rd, 2027"].map((date) => ({ date }));
  const { upcoming, past } = sortEvents(list, "2027-05-15");
  assert.deepEqual(upcoming.map((e) => e.date), ["May 15th, 2027", "June 1st, 2027"]);
  assert.deepEqual(past.map((e) => e.date), ["May 8th, 2027", "April 23rd, 2027"]);
});
