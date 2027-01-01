// Run with: npm test. Finds slips in src/content/ and says in plain words where they are and what to do.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { allContent } from "./lib/content.mjs";
import { isAddress } from "./lib/links.mjs";
import { samePlace, wrongWithPayLink } from "./lib/pay.mjs";

const root = new URL("..", import.meta.url).pathname;
const content = await allContent();
const { events } = content.find(([file]) => file === "src/content/events.ts")[1];
const { servicePages } = content.find(([file]) => file === "src/content/services.ts")[1];
const { servicesOverview } = content.find(([file]) => file === "src/content/services-overview.ts")[1];
const { footerItems } = content.find(([file]) => file === "src/content/menu.ts")[1];
const { requiredPages } = JSON.parse(readFileSync(`${root}scripts/known-issues.json`, "utf8"));

/** Every piece of text in a file, with the way to it: ["contactCopy.title", "Schedule with Kas"], or ['events "Full Moon Circle".time', "7:00 PM"]. */
function* texts(value, at = "") {
  if (typeof value === "string") yield [at, value];
  else if (value && typeof value === "object")
    for (const [key, inside] of Object.entries(value)) {
      const name = Array.isArray(value) && (inside?.title || inside?.name);
      yield* texts(inside, name ? `${at} "${name}"` : at ? `${at}.${key}` : key);
    }
}
/** An address that is not known yet; such a channel is shown nowhere (src/lib/channels.ts). */
const isWaiting = ({ at, text }) => /^channels\.[^.]+\.link$/.test(at) && text === "";
const all = content.flatMap(([file, parts]) => [...texts(parts)].map(([at, text]) => ({ file, at, text })));

/** Reports every slip at once, so that nobody has to fix them one by one. */
const none = (slips) => assert.equal(slips.length, 0, `\n${[...new Set(slips)].join("\n")}`);

test("the content is found", () => assert.ok(all.length > 200 && content.length > 10));

test("nothing is empty", () => {
  none(
    all
      .filter((one) => !one.text.trim() && !one.at.endsWith(".alt") && !isWaiting(one))
      .map(({ file, at }) => `${file}: ${at} is empty. Write the words, or take the whole line out.`),
  );
});

test("every link looks like one", () => {
  const links = all.filter((one) => !isWaiting(one) && /(^|\.)(link|href|url|path|shop|bookingCalendar)$/.test(one.at));
  assert.ok(links.length > 15);
  none(
    links
      .filter(({ text }) => !isAddress(text))
      .map(
        ({ file, at, text }) =>
          `${file}: ${at} is "${text}". A page of this site starts with "/", another website with "https://", an email address with "mailto:", a phone number with "tel:+1", or "sms:+1" for a text message; no spaces anywhere.`,
      ),
  );
});

test("one email address on the whole site, and it is on every page that lists ways to reach her", () => {
  const { channels, waysToReach } = content.find(([file]) => file === "src/content/contact-details.ts")[1];
  const { socialCards } = content.find(([file]) => file === "src/content/social.ts")[1];
  const address = channels.email.link.replace("mailto:", "");
  assert.match(address, /^[^\s@]+@[^\s@]+$/, "src/content/contact-details.ts: `email` has no address.");
  const found = all.flatMap(({ file, at, text }) =>
    (text.match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g) ?? []).map((one) => ({ file, at, one })),
  );
  none(
    found
      .filter(({ one }) => one !== address)
      .map(
        ({ file, at, one }) =>
          `${file}: ${at} says ${one}, and contact-details.ts says ${address}. Write it there only.`,
      ),
  );
  // Kas on 2026-12-26: no such mailbox exists.
  none(
    found
      .filter(({ one }) => /@(kdholistics|holistickas)\.com$/i.test(one))
      .map(({ file, at, one }) => `${file}: ${at} says ${one}, where no mail arrives.`),
  );
  assert.ok(
    waysToReach.some(({ channel }) => channel === "email"),
    "src/content/contact-details.ts: `waysToReach` leaves out the email.",
  );
  assert.ok(
    socialCards.some(({ channel }) => channel === "email"),
    "src/content/social.ts: `socialCards` leaves out the email.",
  );
});

test("the booking calendar is one at Calendly", () => {
  const { bookingCalendar } = content.find(([file]) => file === "src/content/contact-details.ts")[1];
  assert.match(
    bookingCalendar,
    /^https:\/\/calendly\.com\/[\w-]+(\/[\w-]+)?\/?$/,
    "src/content/contact-details.ts: bookingCalendar must be an address at https://calendly.com/.",
  );
});

test("no made-up words or addresses are left", () => {
  const notes = /\b(TODO|FIXME|XXX)\b/; // in capitals only: "todo" is a word in Spanish
  const madeUp = /lorem ipsum|example\.(com|org)|your-?(name|email|link)|\+?1?234567890|\b555-?\d{4}\b/i;
  none(
    all
      .filter(({ text }) => notes.test(text) || madeUp.test(text))
      .map(
        ({ file, at, text }) =>
          `${file}: ${at} is "${text}", which looks made up. Ask for the real one, or leave it out.`,
      ),
  );
});

test("every service has an address of its own, and a way to it", () => {
  const slugs = servicePages.map(({ slug }) => slug);
  const linked = [
    ...servicesOverview.services.map(({ slug }) => slug),
    ...footerItems.map(({ path }) => path.replace("/services/", "")),
  ];
  none([
    ...slugs
      .filter((slug) => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))
      .map(
        (slug) =>
          `src/content/services.ts: the slug "${slug}" must be small letters, numbers and dashes, like "energy-work".`,
      ),
    ...slugs
      .filter((slug, i) => slugs.indexOf(slug) !== i || existsSync(`${root}src/app/services/${slug}`))
      .map((slug) => `src/content/services.ts: another page already has the slug "${slug}".`),
    // A page that is on Kyle's list was linked once, so somebody took it out of sight on purpose.
    ...slugs
      .filter((slug) => !linked.includes(slug) && !requiredPages.includes(`/services/${slug}`))
      .map(
        (slug) =>
          `src/content/services.ts: nothing links to "${slug}". Add it to services in services-overview.ts, or to footerItems in menu.ts.`,
      ),
    ...Object.entries({ "services-overview.ts": servicesOverview.services }).flatMap(([file, services]) =>
      services
        .filter((service) => !servicePages.includes(service) && !existsSync(`${root}src/app/services/${service.slug}`))
        .map(
          ({ slug }) =>
            `src/content/${file}: "${slug}" has a card but no page. Add it to servicePages at the end of services.ts.`,
        ),
    ),
  ]);
});

test("every event has a real date, and is in the list once", () => {
  const real = (date) =>
    /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    !Number.isNaN(Date.parse(date)) &&
    new Date(date).toISOString().startsWith(date);
  none([
    ...events
      .filter(({ date }) => !real(date))
      .map(
        ({ title, date }) =>
          `src/content/events.ts: "${title}" has the date "${date}". Write it as year-month-day, like "2027-01-03".`,
      ),
    ...events
      .filter(({ date, lastDay }) => lastDay && (!real(lastDay) || lastDay < date))
      .map(
        ({ title, lastDay }) =>
          `src/content/events.ts: "${title}" has the last day "${lastDay}". It must be a real day after the first one, like "2027-01-05".`,
      ),
    ...events
      .filter((a, i) => events.findIndex((b) => a.title === b.title && a.date === b.date) !== i)
      .map(({ title, date }) => `src/content/events.ts: "${title}" on ${date} is there twice.`),
  ]);
});

test("every reading has a price, a photo with words for it, and a place where it can be bought", () => {
  const { readings } = content.find(([file]) => file === "src/content/readings.ts")?.[1] ?? {};
  assert.ok(readings?.length, "src/content/readings.ts: there are no readings");
  const slugs = readings.map(({ slug }) => slug);
  none([
    ...readings
      .filter(({ price }) => !/^\$\d{1,4}(\.\d\d)?$/.test(price))
      .map(
        ({ title, price }) => `src/content/readings.ts: "${title}" has the price "${price}". Write it like "$44.40".`,
      ),
    ...readings
      .filter(({ shop }) => wrongWithPayLink(shop))
      .map(({ title, shop }) => `src/content/readings.ts: "${title}": ${wrongWithPayLink(shop)}`),
    ...readings
      .filter(({ shop }, i) => readings.findIndex((other) => samePlace(other.shop, shop)) !== i)
      .map(
        ({ title }) =>
          `src/content/readings.ts: "${title}" leads to the shop page of another reading. People would buy the wrong one.`,
      ),
    ...readings
      .filter(({ photo }) => !existsSync(`${root}public${photo.src}`) || !photo.alt)
      .map(
        ({ title }) =>
          `src/content/readings.ts: "${title}" needs a photo from public/images/, and "alt" words that say what is in it.`,
      ),
    ...readings
      .filter(({ includes }) => !includes.length)
      .map(({ title }) => `src/content/readings.ts: "${title}" does not say what it includes.`),
    ...slugs
      .filter((slug, i) => slugs.indexOf(slug) !== i || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))
      .map(
        (slug) =>
          `src/content/readings.ts: the slug "${slug}" must be small letters, numbers and dashes, and not be used twice.`,
      ),
  ]);
});

test("every photo on the home page says what is in it, and none is there twice", () => {
  const { siteImages } = content.find(([file]) => file === "src/content/images.ts")[1];
  const { readings } = content.find(([file]) => file === "src/content/readings.ts")[1];
  const photos = [siteImages.heart, ...siteImages.social, ...readings.map(({ photo }) => photo)];
  none([
    ...photos
      .filter(({ alt }) => alt.length < 10)
      .map(({ src }) => `${src}: "alt" must say what is in the photo, for people who cannot see it.`),
    ...photos
      .filter(({ src }, i) => photos.findIndex((other) => other.src === src) !== i)
      .map(({ src }) => `${src} is on the home page twice.`),
  ]);
});

test("the older pages open with a photo, as her new ones do, and it says what is in it", () => {
  const { picture } = content.find(([file]) => file === "src/content/credentials.ts")[1];
  const tops = {
    "/services": servicesOverview.picture,
    "/credentials": picture,
    ...Object.fromEntries(servicePages.map((page) => [`/services/${page.slug}`, page.picture])),
  };
  const photos = Object.entries(tops).filter(([, top]) => top !== "moon"); // the Moon Circles have a drawn moon
  // A new page may start without one.
  const withPhoto = [
    "/services",
    "/credentials",
    "/services/energy-work",
    "/services/holistic-healing",
    "/services/wellness-coaching",
  ];
  none([
    ...withPhoto.filter((page) => page in tops && !tops[page]?.src).map((page) => `${page} has no photo at the top.`),
    ...photos
      .filter(([, top]) => top?.src && top.alt.length < 10)
      .map(([page]) => `${page}: "alt" must say what is in the photo, for people who cannot see it.`),
  ]);
});

test("the Credentials page lists only what Kas holds", () => {
  const { cards } = content.find(([file]) => file === "src/content/credentials.ts")[1];
  // Her own list, 2026-12-26 (issue #52). A new line needs her word first; then it changes here too.
  const hers = [
    "Reiki Level I & II Practitioner",
    "Level 1 Craniosacral Therapy",
    "Master Herbalist",
    "B.S. Integrative Health (ASU)",
    "ND student at Bastyr",
  ];
  assert.deepEqual(
    cards.flatMap((card) => card.items),
    hers,
    "src/content/credentials.ts: the list is not the one Kas gave. Ask her before adding or rewording a line.",
  );
  // What the page claimed before she corrected it. None of it comes back, on any page.
  const notHers =
    /reiki master|membership|association of|chamber of commerce|healing (network|federation)|sound healing practitioner|(crystal healing|meditation guide) certification/i;
  none(
    all
      .filter(({ text }) => notHers.test(text))
      .map(({ file, at, text }) => `${file}: ${at} says "${text}", which Kas does not hold. Take it out.`),
  );
});

test("her name is written in one way: HolisticKas", () => {
  // The one sentence on Home is hers, letter by letter, from her own site.
  none(
    all
      .filter(({ at, text }) => /holistic kas/i.test(text) && at !== "homeCopy.heartText")
      .map(({ file, at }) => `${file}: ${at} says "Holistic Kas"; the name is "HolisticKas".`),
  );
});

test("an account without an address is shown nowhere, also not at the end of a page", () => {
  none(footerItems.filter(({ path }) => !path).map(({ label }) => `src/content/menu.ts: "${label}" leads nowhere.`));
  assert.match(readFileSync(`${root}src/content/menu.ts`, "utf8"), /filter\(\(\{ path \}\) => path\)/);
});

test("her portrait in the white coat is on Home and on About, and nothing gives her a title she does not hold yet", () => {
  const { siteImages } = content.find(([file]) => file === "src/content/images.ts")[1];
  const { aboutParts } = content.find(([file]) => file === "src/content/about.ts")[1];
  const places = {
    "src/content/images.ts": siteImages.social,
    "src/content/about.ts": aboutParts.flatMap(({ photo }) => photo ?? []),
  };
  // Kas asked for it on 2026-12-26. If she wants another one some day, change these words with it.
  none(
    Object.entries(places)
      .filter(([, photos]) => !photos.some(({ alt }) => /white coat/.test(alt)))
      .map(([file]) => `${file}: Kas in her white coat is missing.`),
  );
  // She is "a Doctor of Naturopathic Medicine in training", so far.
  none(
    all
      .filter(({ text }) => /\bDr\b\.?|\b(doctor|physician)\b(?! of Naturopathic Medicine in training)/i.test(text))
      .map(({ file, at }) => `${file}: ${at} calls her a doctor, and she is one "in training".`),
  );
});
