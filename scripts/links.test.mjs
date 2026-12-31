// Run with: npm test. Kas's own links, in groups. The links here are made up and are nowhere on the site.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { allContent } from "./lib/content.mjs";
import { isAddress, wrongWithLinks } from "./lib/links.mjs";
import { draw } from "./lib/parts.mjs";
import { withAddress } from "../src/lib/links.ts";

const content = Object.fromEntries(await allContent());
const { pageLinks, linkGroups, linkLooks } = content["src/content/links.ts"];
const { channels } = content["src/content/contact-details.ts"];
const known = { looks: linkLooks, channels };

const song = { label: "A song", link: "https://music.example/song" };
const shop = { label: "A shop", link: "https://shop.example/" };
const picture = { src: "/images/twisted-candles.webp", alt: "Three lit candles" };
const group = (look, ...links) => ({ heading: "Listen", look, links });

test("the links on the Links page are right", () => {
  assert.deepEqual(wrongWithLinks(pageLinks, linkGroups, known), []);
  assert.ok(
    withAddress(pageLinks, channels).length > 0,
    "src/content/links.ts: every link in `pageLinks` is hidden, so the page is empty. Show at least one.",
  );
});

test("the large buttons are in the order of the list, each with its words, and a hidden one is not on the page", async () => {
  const list = [
    { ...shop, text: "What I make", icon: "pi pi-heart" },
    { ...song, hidden: true },
    { channel: "youtube", text: "What I say" },
    { channel: "instagram", hidden: true },
    { label: "My events", link: "/events", hidden: false },
  ];
  const html = await draw("LinkButtons", { links: withAddress(list, channels) });
  const places = [shop.link, channels.youtube.link, "/events"].map((link) => html.indexOf(`href="${link}"`));
  assert.ok(
    places.every((place) => place > 0) && places.toSorted((a, b) => a - b).join() === places.join(),
    String(places),
  );
  for (const words of ["A shop", "What I make", "YouTube", "What I say", "My events"])
    assert.ok(html.includes(words), words);
  for (const words of ["A song", song.link, channels.instagram.link])
    assert.ok(!html.includes(words), `${words} is hidden`);
});

test("a hidden link is hidden in a group too, and a group with nothing else in it goes with it", async () => {
  const html = await draw("LinkGroups", {
    groups: [
      group("rows", song, { ...shop, hidden: true }),
      { ...group("rows", { ...shop, hidden: true }), heading: "Shop" },
    ],
  });
  assert.ok(html.includes("A song") && !html.includes("A shop") && !html.includes("Shop"));
});

test("without a link of hers nothing is on the page, and a group without one is not there either", async () => {
  assert.equal(await draw("LinkGroups", { groups: [] }), "");
  assert.equal(await draw("LinkGroups", { groups: [group("rows")] }), "");
  assert.equal(
    await draw("LinkGroups", { groups: [group("rows", { channel: "phone" })] }),
    channels.phone.link ? undefined : "",
    "an account whose address is not known yet",
  );
});

test("every look shows the heading, and each link with its words, in her order", async () => {
  assert.ok(Object.keys(linkLooks).length >= 4);
  for (const look of Object.keys(linkLooks)) {
    const html = await draw("LinkGroups", {
      groups: [
        group(
          look,
          { ...song, icon: "pi pi-headphones", picture },
          { ...shop, icon: "pi pi-shopping-bag", picture },
          { label: "My events", link: "/events", icon: "pi pi-calendar", picture },
        ),
      ],
    });
    assert.match(
      html,
      /<(h2|\w+ [^>]*role="heading" aria-level="2")[^>]*>(<[^>]+>)*Listen/,
      `${look}: a heading, also for a screen reader`,
    );
    const places = [song, shop, { link: "/events" }].map(({ link }) => html.indexOf(`href="${link}"`));
    assert.ok(
      places.every((place) => place > 0) && places.toSorted((a, b) => a - b).join() === places.join(),
      `${look}: ${places}`,
    );
    for (const words of ["A song", "A shop", "My events"]) assert.ok(html.includes(words), `${look}: ${words}`);
    assert.equal(
      html.match(/opens in a new tab/g)?.length,
      2,
      `${look}: the two links that leave the site say so, and the one that stays does not`,
    );
    assert.ok(
      look !== "featured" || html.match(/alt="Three lit candles"/g)?.length === 3,
      "featured shows the picture",
    );
  }
});

test("folded: only the heading is seen at first, and it can be opened; the links are in the page all the same", async () => {
  const html = await draw("LinkGroups", {
    groups: [
      { ...group("folded", song), text: "What I play in a session" },
      { ...group("folded", shop), heading: "Shop" },
    ],
  });
  assert.equal(html.match(/aria-expanded="false"/g)?.length, 2);
  assert.ok(html.includes("What I play in a session") && html.includes(song.link) && html.includes(shop.link));
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(([, id]) => id);
  assert.equal(new Set(ids).size, ids.length, `every id once: ${ids}`);
});

test("an account is written by its name, and its address comes from contact-details.ts", async () => {
  const html = await draw("LinkGroups", { groups: [group("rows", { channel: "spotify" })] });
  assert.ok(html.includes(channels.spotify.link) && html.includes(channels.spotify.name));
});

test("a sentence and a darker band belong to the group", async () => {
  const html = await draw("LinkGroups", {
    groups: [
      { ...group("rows", song), text: "What I play in a session", band: true },
      { ...group("icons", { ...shop, icon: "pi pi-heart" }), heading: "Shop" },
    ],
  });
  assert.ok(html.includes("What I play in a session"));
  assert.equal(html.match(/class="section band"/g).length, 1);
  assert.ok(html.indexOf("Listen") < html.indexOf("Shop"));
});

test("an address is one", () => {
  for (const good of [
    "https://a.example",
    "https://a.example/b?c=d",
    "mailto:kas@a.example",
    "tel:+18055550100",
    "sms:+18055550100",
    "/events",
  ])
    assert.ok(isAddress(good), good);
  for (const bad of [
    "",
    "a.example",
    "www.a.example",
    "http://a.example",
    "https://",
    "https://a",
    "mailto:kas",
    "tel:805",
    "javascript:alert(1)",
    "https://a.example/b c",
    "//a.example",
  ])
    assert.ok(!isAddress(bad), bad);
});

test("what is wrong is said in plain words, with the group and the link", () => {
  const says = (groups, words, top = []) => {
    const found = wrongWithLinks(top, groups, known);
    assert.equal(found.length, 1, found.join("\n"));
    assert.match(found[0], words);
    assert.match(found[0], /^src\/content\/links\.ts: /);
  };
  assert.deepEqual(
    wrongWithLinks(
      [],
      [
        group("rows", song, shop),
        { ...group("featured", { ...shop, link: "https://other.example/", picture }), heading: "Shop" },
      ],
      known,
    ),
    [],
  );
  says([group("rows", { ...song, link: "music.example" })], /"Listen", link 1 "A song".*"music\.example".*https:\/\//);
  says([group("rows", { ...song, label: " " })], /"Listen", link 1.*no words/);
  says([{ ...group("rows", song), heading: "" }], /group 1.*no heading/);
  says([group("rows", song), { ...group("rows", shop), heading: "Listen" }], /two groups.*"Listen"/);
  says([group("rows", song, { ...song, label: "Again" })], /"Again".*already/);
  says(
    [
      group("rows", song),
      { ...group("rows", { ...song, label: "Again", link: "https://music.example/song/" }), heading: "More" },
    ],
    /"Again".*already.*"Listen"/,
  );
  says([group("rows", { channel: "instagram" })], /"instagram".*already.*pageLinks/, [{ channel: "instagram" }]);
  says([], /`pageLinks`, link 1 "A song".*"http:\/\/music\.example".*https:\/\//, [
    { ...song, link: "http://music.example" },
  ]);
  says([], /`pageLinks`, link 2.*no words/, [shop, { link: song.link }]);
  says([], /`pageLinks`, link 2 "Again".*already.*`pageLinks`/, [song, { ...song, label: "Again" }]);
  says([], /`pageLinks`, link 2 "Again".*already.*hidden/, [
    { ...song, hidden: true },
    { ...song, label: "Again" },
  ]);
  says([], /`pageLinks`, link 1 "myspace".*contact-details\.ts/, [{ channel: "myspace" }]);
  says([group("sparkles", song)], /"sparkles".*buttons, cards, rows, icons, featured, folded/);
  says([group("rows", { channel: "myspace" })], /"myspace".*contact-details\.ts/);
  says([group("icons", song)], /"A song".*needs an `icon`/);
  says([group("featured", song)], /"A song".*needs a `picture`/);
  says([group("featured", { ...song, picture: { src: "/images/gone.webp", alt: "x" } })], /gone\.webp.*public\/images/);
  says([group("featured", { ...song, picture: { ...picture, alt: "" } })], /`alt`/);
  says([group("rows", { ...song, text: "Lovely" })], /"A song".*`text`.*"rows".*not show/);
});

test("the guides know every look, the form for Kas offers them, and the check in the browser tries them", () => {
  const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
  const missing = [
    "docs/components.md",
    "docs/for-kas.md",
    "AGENTS.md",
    ".claude/skills/add-link/SKILL.md",
    ".github/ISSUE_TEMPLATE/3-add-link.yml",
    "scripts/check-link-looks.mjs",
  ].flatMap((file) =>
    Object.keys(linkLooks)
      .filter((look) => !read(file).includes(look))
      .map((look) => `${file} does not say "${look}"`),
  );
  assert.deepEqual(missing, []);
});
