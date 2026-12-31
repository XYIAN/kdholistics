import type { Event } from "@/content/events";

const inWords = new Intl.DateTimeFormat("en-US", { month: "long", timeZone: "UTC" });
const inCalifornia = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "America/Los_Angeles",
});
const endings = new Map([
  [1, "st"],
  [2, "nd"],
  [3, "rd"],
  [21, "st"],
  [22, "nd"],
  [23, "rd"],
  [31, "st"],
]);

const parts = (date: string) => {
  const day = new Date(date);
  const number = day.getUTCDate();
  return { month: inWords.format(day), number: `${number}${endings.get(number) ?? "th"}`, year: day.getUTCFullYear() };
};

/** "2024-04-23" becomes "April 23rd, 2024"; with a last day, "January 3rd to 5th, 2027". */
export function dayInWords(date: string, lastDay = date) {
  const from = parts(date);
  const to = parts(lastDay);
  const end = `${to.number}, ${to.year}`;
  if (date === lastDay) return `${from.month} ${end}`;
  if (from.year !== to.year) return `${from.month} ${from.number}, ${from.year} to ${to.month} ${end}`;
  return `${from.month} ${from.number} to ${from.month === to.month ? "" : `${to.month} `}${end}`;
}

/** The day it is where the events are held, whatever the clock of the visitor says. */
export function today(now: Date) {
  const found = new Map(inCalifornia.formatToParts(now).map(({ type, value }) => [type, value]));
  return `${found.get("year")}-${found.get("month")}-${found.get("day")}`;
}

/** What is still to come, soonest first, and what is over, latest first. An event counts as over from the day after its last. */
export function sortEvents(events: Event[], now: string) {
  const byDay = events.toSorted((a, b) => a.date.localeCompare(b.date));
  const isOver = ({ date, lastDay = date }: Event) => lastDay < now;
  return {
    upcoming: byDay.filter((event) => !isOver(event)),
    past: byDay.filter(isOver).reverse(),
  };
}
