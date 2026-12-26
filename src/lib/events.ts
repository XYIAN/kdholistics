import type { Event } from "@/constants/events";

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

/** "April 23rd, 2024" becomes "2024-04-23", which sorts and compares as it is. Undefined if it is no such date. */
export function eventDay(date: string) {
  const [, name, day, year] = date.trim().match(/^([a-z]+) (\d{1,2})(?:st|nd|rd|th)?,? (\d{4})$/i) ?? [];
  const month = MONTHS.indexOf(name?.toLowerCase()) + 1;
  if (!month || Number(day) < 1 || Number(day) > new Date(Number(year), month, 0).getDate()) return undefined;
  return `${year}-${String(month).padStart(2, "0")}-${day.padStart(2, "0")}`;
}

/** Today where the events are held, whatever the clock of the visitor says. */
export const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Los_Angeles" });

/** What is still to come, soonest first, and what is over, latest first. An event counts as over from the day after. */
export function sortEvents(events: Event[], now: string) {
  const byDay = events.map((event) => ({ event, day: eventDay(event.date) ?? "9999" })).sort((a, b) => a.day.localeCompare(b.day));
  return {
    upcoming: byDay.filter(({ day }) => day >= now).map(({ event }) => event),
    past: byDay.filter(({ day }) => day < now).map(({ event }) => event).reverse(),
  };
}
