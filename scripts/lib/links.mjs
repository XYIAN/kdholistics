import { existsSync } from "node:fs";

const root = new URL("../..", import.meta.url).pathname;

/** Whether something is an address the site can lead to. */
export const isAddress = (text) =>
  /^(\/(?!\/)|https:\/\/[\w-]+(\.[\w-]+)+(\/|\?|$)|mailto:[^\s@?]+@[\w-]+(\.[\w-]+)+(\?|$)|(tel|sms):\+\d{8,15}$)/.test(
    text,
  ) && !/\s/.test(text);

/** The same place, however it is written: https://A.com/b and https://a.com/b/ */
const place = (address) =>
  address
    .replace(/^https:\/\/(www\.)?[^/?]+/i, (start) => start.toLowerCase().replace("//www.", "//"))
    .replace(/\/$/, "");
/** What a look needs, and why. */
const needs = { icons: "icon", featured: "picture" };

/**
 * What is wrong with the links on the Links page, in words that say where and what to do.
 * `top` are the large buttons, `groups` the links under headings. `looks` says what each look shows, `channels` are her accounts.
 */
export function wrongWithLinks(top, groups, { looks, channels }) {
  const wrong = [];
  const say = (words) => wrong.push(`src/content/links.ts: ${words}`);
  const taken = new Map();

  const check = (links, look, where) =>
    links.forEach((one, i) => {
      const account = "channel" in one;
      const at = `${where}, link ${i + 1} "${(account ? one.channel : one.label) ?? ""}"`;
      if (account && !Object.hasOwn(channels, one.channel))
        return void say(
          `${at}: there is no account of that name in src/content/contact-details.ts. Choose one of ${Object.keys(channels).join(", ")}, or write a label and a link.`,
        );
      const link = account ? channels[one.channel].link : one.link;
      if (account && link === "") return; // not known yet, and shown nowhere
      if (!account && !one.label?.trim()) say(`${at} has no words. Write in \`label\` what the link should say.`);
      if (!isAddress(link))
        return void say(
          `${at} leads to "${link}", which is no address. Another website starts with https://, a page of this site with "/", an email address with mailto:, a phone number with tel:+1`,
        );
      if (taken.has(place(link)))
        say(`${at}: that address is there already, in ${taken.get(place(link))}. Keep one of the two.`);
      else taken.set(place(link), `${where}${one.hidden ? ", hidden" : ""}`);

      const need = needs[look];
      if (need && !one[need] && !(need === "icon" && account))
        say(
          `${at} needs ${need === "icon" ? "an" : "a"} \`${need}\` for the look "${look}". Add it, or choose another look.`,
        );
      for (const extra of ["text", "icon", "picture"])
        if (one[extra] !== undefined && !looks[look].includes(extra))
          say(`${at} has \`${extra}\`, which the look "${look}" does not show. Take it out, or choose another look.`);
      if (!one.picture) return;
      if (!/^\/images\//.test(one.picture.src) || !existsSync(`${root}public${one.picture.src}`))
        say(`${at}: there is no picture ${one.picture.src} in public/images/.`);
      if (!one.picture.alt?.trim())
        say(`${at}: \`alt\` is empty. Say in a few words what is in the picture, for people who cannot see it.`);
    });

  check(top, "buttons", "`pageLinks`");
  const headings = new Set();
  groups.forEach(({ heading, look, links }, i) => {
    const group = heading?.trim() ? `"${heading}"` : `group ${i + 1}`;
    if (!heading?.trim()) say(`${group} has no heading. Write one, or take the block out.`);
    else if (headings.has(heading))
      say(`two groups are called ${group}. Put their links into one, or give one another heading.`);
    headings.add(heading);
    if (!Object.hasOwn(looks, look))
      return void say(
        `${group} has the look "${look}", which does not exist. Choose one of ${Object.keys(looks).join(", ")}.`,
      );
    check(links, look, group);
  });
  return wrong;
}
