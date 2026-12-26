// Run with: npm test. Finds slips in src/content/ and says in plain words where they are and what to do.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { allContent } from "./lib/content.mjs";

const root = new URL("..", import.meta.url).pathname;
const content = await allContent();
const { events } = content.find(([file]) => file === "src/content/events.ts")[1];
const { servicePages } = content.find(([file]) => file === "src/content/services.ts")[1];
const { homeServices } = content.find(([file]) => file === "src/content/home.ts")[1];
const { servicesOverview } = content.find(([file]) => file === "src/content/services-overview.ts")[1];
const { menuItems } = content.find(([file]) => file === "src/content/menu.ts")[1];
/** Leftovers that wait for an answer from Kas: https://github.com/XYIAN/kdholistics/issues/52 */
const { placeholders } = JSON.parse(readFileSync(`${root}scripts/known-issues.json`, "utf8"));

/** Every piece of text in a file, with the way to it: ["contactCopy.title", "Schedule with Kas"]. */
function* texts(value, at = "") {
  if (typeof value === "string") yield [at, value];
  else if (value && typeof value === "object") for (const [key, inside] of Object.entries(value)) yield* texts(inside, at ? `${at}.${key}` : key);
}
const all = content.flatMap(([file, parts]) => [...texts(parts)].map(([at, text]) => ({ file, at, text })));

/** Reports every slip at once, so that nobody has to fix them one by one. */
const none = (slips) => assert.equal(slips.length, 0, `\n${[...new Set(slips)].join("\n")}`);

test("the content is found", () => assert.ok(all.length > 200 && content.length > 10));

test("nothing is empty", () => {
  none(all.filter(({ at, text }) => !text.trim() && !at.endsWith(".alt")).map(({ file, at }) => `${file}: ${at} is empty. Write the words, or take the whole line out.`));
});

test("every link looks like one", () => {
  const good = /^(\/|https:\/\/[\w-]+(\.[\w-]+)+(\/|\?|$)|mailto:[^\s@]+@[\w-]+(\.[\w-]+)+$|tel:\+\d{8,15}$)/;
  const links = all.filter(({ at }) => /(^|\.)(link|href|url|path|bookingCalendar)$/.test(at));
  assert.ok(links.length > 15);
  none(
    links
      .filter(({ text }) => !good.test(text) || /\s/.test(text))
      .map(({ file, at, text }) => `${file}: ${at} is "${text}". A page of this site starts with "/", another website with "https://", an email address with "mailto:", a phone number with "tel:+1".`),
  );
});

test("the booking calendar is one at Calendly", () => {
  const { bookingCalendar } = content.find(([file]) => file === "src/content/contact-details.ts")[1];
  assert.match(bookingCalendar, /^https:\/\/calendly\.com\/[\w-]+(\/[\w-]+)?$/, "src/content/contact-details.ts: bookingCalendar is shown inside the Contact page, so it must be an address at https://calendly.com/. Another service needs Kyle.");
});

test("no made-up words or addresses are left", () => {
  const madeUp = /lorem ipsum|\bTODO\b|\bTBD\b|\bXXX\b|example\.(com|org)|your-?(name|email|link)|\+?1?234567890|\b555-?\d{4}\b/i;
  none(all.filter(({ text }) => madeUp.test(text) && !placeholders.includes(text)).map(({ file, at, text }) => `${file}: ${at} is "${text}", which looks made up. Ask for the real one, or leave it out.`));
  none(placeholders.filter((text) => !all.some((one) => one.text === text)).map((text) => `"${text}" is gone from the site: ask Kyle to take it out of scripts/known-issues.json too.`));
});

test("every service has an address of its own, and a way to it", () => {
  const slugs = servicePages.map(({ slug }) => slug);
  const linked = [...[...homeServices, ...servicesOverview.services].map(({ slug }) => slug), ...menuItems.map(({ path }) => path.replace("/services/", ""))];
  none([
    ...slugs.filter((slug) => !/^[a-z]+(-[a-z]+)*$/.test(slug)).map((slug) => `src/content/services.ts: the slug "${slug}" must be small letters and dashes, like "energy-work".`),
    ...slugs.filter((slug, i) => slugs.indexOf(slug) !== i || existsSync(`${root}src/app/services/${slug}`)).map((slug) => `src/content/services.ts: another page already has the slug "${slug}".`),
    ...slugs.filter((slug) => !linked.includes(slug)).map((slug) => `src/content/services.ts: nothing links to "${slug}". Add it to homeServices in home.ts, to services in services-overview.ts, or to the menu.`),
    ...homeServices.filter((service) => !servicePages.includes(service)).map(({ slug }) => `src/content/home.ts: "${slug}" has a card but no page. Add it to servicePages at the end of services.ts.`),
  ]);
});

test("every event has a real date, and is in the list once", () => {
  const real = (date) => /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date)) && new Date(date).toISOString().startsWith(date);
  none([
    ...events.filter(({ date }) => !real(date)).map(({ title, date }) => `src/content/events.ts: "${title}" has the date "${date}". Write it as year-month-day, like "2027-01-03".`),
    ...events.filter(({ date, lastDay }) => lastDay && (!real(lastDay) || lastDay < date)).map(({ title, lastDay }) => `src/content/events.ts: "${title}" has the last day "${lastDay}". It must be a real day after the first one, like "2027-01-05".`),
    ...events.filter((a, i) => events.findIndex((b) => a.title === b.title && a.date === b.date) !== i).map(({ title, date }) => `src/content/events.ts: "${title}" on ${date} is there twice.`),
  ]);
});
