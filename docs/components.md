# Which component to use

Look here before you build a new part of a page. First the site's own parts, then PrimeReact.

## The site's own parts

In `src/components/`, already in the colors of every theme and usable with a keyboard. Each has an entry below: what it is for, how to write it, and what Kas can have changed by asking. **A new part gets its entry in the same pull request;** `npm test` fails without one, and also when an option is missing.

| To show | Use |
|---|---|
| The top of a page | [`PageTop`](#pagetop) |
| One part of a page, with a heading | [`Section`](#section) |
| Entries side by side | [`Card`](#card-and-cards) |
| Ways to reach her, each with a sentence | [`ChannelCards`](#channelcards) |
| Large buttons under each other, as on the Links page | [`LinkButtons`](#linkbuttons) |
| Links of her own, in groups | [`LinkGroups`](#linkgroups) |
| What lies behind the words of a page | [`Ambient`](#ambient), which is on every page already |
| A list with check marks | [`CheckList`](#checklist) |
| A button that goes somewhere | [`ButtonLink`](#buttonlink) |
| A link in a line of text | [`SiteLink`](#sitelink) |
| Something that opens on top of the page | the browser's own `<dialog>`, as in [`QuoteOfTheDay`](#quoteoftheday): it keeps the focus inside, closes with Escape, and is nothing more to load |

Do not use PrimeReact's Card, Button, Menubar or Divider for these: two kinds of button on one page look like a mistake.

### `Ambient`

**For:** the quiet light behind every page. It is in `src/app/layout.tsx` once, so a page never adds its own. Which page has which layer is written in `src/content/ambient.ts`.

**Options:** none.

**Example:**

```tsx
<Ambient />
```

**Kas can change:** the layer of all pages or of one, and how strong it is: [how-to/background.md](how-to/background.md).

### `PageTop`

**For:** the first thing on a page: its title, the line under it, and a photo if there is one. It holds the page's only `h1`.

**Options:** `title`. `lead`, one line or a list of them. `picture`, with `src` and `alt`, or `"moon"` for a drawn one. `round` for a logo in a small circle. `back`, a way back with `href` and `label`. What stands between the tags comes under the words, such as a button.

**Example:**

```tsx
<PageTop title="Our Services" lead="What I offer" picture={{ src: "/images/hands-with-rings.webp", alt: "Two open hands with rings, almost touching" }} />
```

**Kas can change:** the words and the photo, or have no photo.

### `Section`

**For:** one part of a page, with a heading.

**Options:** `heading`. `text`, one paragraph or a list of them. `band` for the darker background. `sideBySide` puts the heading on the left where there is room, `centred` puts a few words in the middle. `id` is for links that lead to this part, such as `/#readings`.

**Example:**

```tsx
<Section band heading="Past events">…</Section>
```

**Kas can change:** the words, the order of the parts, and which of them have the darker band.

### `Card` and `Cards`

**For:** entries side by side, each with a title. `Cards` is the list around them.

**Options of `Cards`:** `layout` is `"pairs"` for 1 or 2 beside each other, `"fours"` for 1, 2 or 4. Without it, as many as fit.

**Options of `Card`:** `title`, `text`, `icon`. `href` makes the whole card a link, and `action` is the word that says so, such as "Learn More". `row` puts icon, words and an arrow beside each other. `level` is `2` right under the title of the page, and `3`, as without it, under a heading.

**Example:**

```tsx
<Cards layout="pairs">
  <Card title="Energy Work" text="Reiki and energy healing" icon="pi pi-sun" href="/services/energy-work" action="Learn More" />
</Cards>
```

**Kas can change:** the words, the icons, the order, and how many stand beside each other.

### `ChannelCards`

**For:** ways to reach her, each with a sentence, on the Links and Get in Touch pages. The addresses come from `contact-details.ts`; one without an address is left out.

**Options:** `cards`, each with the name of a `channel` and a `text`. `layout`, as for `Cards`.

**Example:**

```tsx
<ChannelCards cards={[{ channel: "instagram", text: "Follow for daily wellness tips" }]} layout="pairs" />
```

**Kas can change:** which accounts are shown, their order and their sentences.

### `LinkGroups`

**For:** links of any kind, in groups under a heading, each group with a look of its own. It is on the Links page, under the large buttons, where the groups are `linkGroups` in `src/content/links.ts`. Without a group it shows nothing at all, and a group without a link, or with hidden ones only, is left out.

**Options:** `groups`. Each has a `heading`, a `look`, its `links`, and if she likes a `text` under the heading and a `band`.

| `look` | | Made of |
|---|---|---|
| `buttons` | ![Large buttons under each other, the first one filled](pictures/links-buttons.webp) | `LinkButtons` |
| `cards` | ![Cards, each with an icon and a sentence](pictures/links-cards.webp) | `Card` |
| `rows` | ![A list with one line for each link](pictures/links-rows.webp) | `LinkRows` |
| `icons` | ![Round buttons in a row, with a word under each](pictures/links-icons.webp) | `LinkIcons` |
| `featured` | ![One large link beside a picture](pictures/links-featured.webp) | `LinkFeature` |
| `folded` | ![A heading that folds open, with a list of links under it](pictures/links-folded.webp) | `LinkFold`, with PrimeReact's Accordion |

**Example:**

```tsx
<LinkGroups groups={[{ heading: "Listen", look: "rows", links: [{ channel: "spotify" }] }]} />
```

**Kas can change:** the look of each group, the headings and sentences, which links are there, their order, icons and pictures, and the band. Each look works alone or beside others.

**For another look:** its name goes into `linkLooks` in `src/content/links.ts`, its part into `LinkGroups`, and an example into `scripts/check-link-looks.mjs`, which tries every look on a phone and a computer in all themes, and takes the pictures above with `--pictures`. The site itself never has made-up links.

### `LinkButtons`

**For:** a page of links, such as the Links page: large buttons under each other, easy to press with a thumb. The first one is filled, so the link that matters most goes first.

**Options:** `links`, each with a `label` and a `link`, and maybe a `text` and an `icon`.

**Example:**

```tsx
<LinkButtons links={[{ label: "Numerology Offerings", link: "/#readings", icon: "pi pi-sparkles" }, { label: "Contact", link: "/contact" }]} />
```

**Kas can change:** which links are there, their order, the words, the sentences and the icons, and hide one for a while: [how-to/links.md](how-to/links.md).

### `LinkRows`

**For:** many links in little room: one line for each, with an icon if it has one.

**Options:** `links`, each with a `label` and a `link`, and maybe an `icon`.

**Example:**

```tsx
<LinkRows links={[{ label: "My events", link: "/events", icon: "pi pi-calendar" }]} />
```

**Kas can change:** the words, the order and the icons.

### `LinkIcons`

**For:** a few well-known places, as round buttons beside each other, with a word under each.

**Options:** `links`, each with a `label`, a `link` and an `icon`.

**Example:**

```tsx
<LinkIcons links={[{ label: "Spotify", link: "https://open.spotify.com/user/holistickas", icon: "pi pi-headphones" }]} />
```

**Kas can change:** the words, the order and the icons.

### `LinkFeature`

**For:** the one link that matters most, large, with one of her pictures. With several, they stand under each other.

**Options:** `links`, each with a `label`, a `link` and a `picture`, and maybe a `text`.

**Example:**

```tsx
<LinkFeature links={[{ label: "My events", link: "/events", text: "Come and sit with us", picture: { src: "/images/twisted-candles.webp", alt: "Three lit candles in glass holders on a mirrored tray" } }]} />
```

**Kas can change:** the words, the sentence and the picture.

### `LinkFold`

**For:** links that only some people look for: one sees the heading, and the links open under it. The only look made with PrimeReact. A page loads the Accordion only if it has such a group.

**Options:** `heading`; `text`, a sentence above the links; `links`, as for `LinkRows`.

**Example:**

```tsx
<LinkFold heading="Books I like" links={[{ label: "My events", link: "/events" }]} />
```

**Kas can change:** the heading, the sentence, and the links with their order and icons.

### `CheckList`

**For:** a short list with check marks, such as benefits.

**Options:** `items`, the lines.

**Example:**

```tsx
<CheckList items={["Deep relaxation", "Improved mental clarity"]} />
```

**Kas can change:** the lines and their order.

### `ButtonLink`

**For:** something that goes somewhere and matters on the page. A link to another website gets its mark by itself, and says that it opens in a new tab.

**Options:** `href`, `label`, `icon`. `quiet` is an outline, for what is not the main thing on the page. `about` is only heard, where several buttons have the same words. `opens` is heard at the end, in place of "opens in a new tab".

**Example:**

```tsx
<ButtonLink label="Reserve Your Space" about="Full Moon Circle" icon="pi pi-calendar" href="/contact" />
```

**Kas can change:** the words, the icon, where it leads, and which button is the filled one.

### `SiteLink`

**For:** a link in a line of text, and inside every other part that links. It decides by the address whether the link leaves the site, marks it, and opens it in a new tab.

**Options:** `href`. `opens`, as for `ButtonLink`. Everything a link in Next.js takes.

**Example:**

```tsx
<SiteLink href="https://instagram.com/holistickas">my Instagram</SiteLink>
```

**Kas can change:** the words and where it leads. The words "opens in a new tab" are in `src/content/every-page.ts`.

### `MoonPhases`

**For:** an ornament, the moon from new to full and back, in the colors of the theme. It is on the Events page while nothing is planned. It says nothing, so it is not read out.

**Options:** none.

**Example:**

```tsx
<MoonPhases />
```

**Kas can change:** whether it is there. Its colors are those of the theme.

The parts from here on are on every page, through `src/app/layout.tsx`. A new page needs none of them.

### `SiteHeader`

**For:** her name, the menu and the theme button. On phones the menu is behind two lines that turn into an X; it keeps the focus inside, and closes with Escape.

**Options:** none. The entries are `menuItems` in `src/content/menu.ts`.

**Example:**

```tsx
<SiteHeader />
```

**Kas can change:** the entries and their order. Up to five short ones fit.

### `SiteFooter`

**For:** the end of every page: links, the quote of the day, and the button that stops all motion.

**Options:** none. The links are `footerItems` in `src/content/menu.ts`.

**Example:**

```tsx
<SiteFooter />
```

**Kas can change:** the links and their order. The motion button has to stay: people who get dizzy need it.

### `MenuLinks`

**For:** the list of links inside the header, the phone menu and the footer. It marks the page one is on.

**Options:** `items`, each with a `label` and a `path`. `onFollow` is called when a link is followed; the phone menu closes with it.

**Example:**

```tsx
<MenuLinks items={footerItems} />
```

**Kas can change:** nothing here, but the entries in `src/content/menu.ts`.

### `SkipLink`

**For:** the first thing the Tab key reaches, so that nobody has to go through the menu on every page. It is seen only then.

**Options:** none.

**Example:**

```tsx
<SkipLink />
```

**Kas can change:** nothing. Accessibility needs it as it is.

### `ThemeButton`

**For:** switching between the light and the dark version. The choice stays for the next visit.

**Options:** none. [theme.md](theme.md) says how themes work.

**Example:**

```tsx
<ThemeButton />
```

**Kas can change:** the colors of both versions.

### `MotionButton`

**For:** stopping everything that moves, on every page. The choice stays for the next visit.

**Options:** none.

**Example:**

```tsx
<MotionButton />
```

**Kas can change:** its words, `controls` in `src/content/every-page.ts`.

### `QuoteOfTheDay`

**For:** the button in the footer and the butterfly that both open the quote of the day. The quotes are in `src/content/quotes.ts`. Without a quote there, neither is shown.

**Options:** none.

**Example:**

```tsx
<QuoteOfTheDay />
```

**Kas can change:** the quotes, the words around them, and whether there are any.

### `Butterfly`

**For:** the butterfly behind the words. It lands only where no word, picture or button is, and sits still for people who asked for less motion. `QuoteOfTheDay` holds it.

**Options:** `label`, what a screen reader says. `onPress`, what happens when it is pressed.

**Example:**

```tsx
<Butterfly label="Quote of the day" onPress={open} />
```

**Kas can change:** its colors with the theme, its size, and whether it is there.

## PrimeReact

The site uses **version 10.9.9**. Its documentation is at <https://v10.primereact.org>. Pages at primereact.org or primereact.dev describe a newer version, whose code does not work here.

### In use

| Component | Where | Documentation |
|---|---|---|
| `accordion` | journaling topics on the Moon Circle event page, and groups of links with the look `folded` | <https://v10.primereact.org/accordion/> |

### Good choices for what may come

| For | Component | Documentation |
|---|---|---|
| Frequently asked questions | `accordion`, as on the Moon Circle event page | <https://v10.primereact.org/accordion/> |
| Two or three views of one thing | `tabview` | <https://v10.primereact.org/tabview/> |
| Photos of a space or a gathering, to leaf through | `galleria` | <https://v10.primereact.org/galleria/> |
| One picture that opens larger | `image` | <https://v10.primereact.org/image/> |
| Quotes or offers in a row that moves by hand | `carousel` | <https://v10.primereact.org/carousel/> |
| A story in steps, such as "My Journey" | `timeline` | <https://v10.primereact.org/timeline/> |
| A question on top of the page that needs more than the browser's own `<dialog>` does | `dialog` | <https://v10.primereact.org/dialog/> |
| "Full", "New" or "Online" beside a title | `tag` | <https://v10.primereact.org/tag/> |
| A place held free while something loads | `skeleton` | <https://v10.primereact.org/skeleton/> |

Forms and anything else that collects or sends details are stopped by a rule ([KD-R05](rules.md#kd-r05)), whatever the component.

### Before you add one

1. **Is a plain element enough?** Four quotes under each other need no carousel. Every component is more to load on a phone.
2. **It arrives without a look.** PrimeReact's own themes are not loaded. Give it one in `src/styles/components/`, with the colors of the theme, as `_accordion.scss` does.
3. **It needs `"use client"`** in a small file of its own, so that the rest of the page stays light. `JournalingTopics.tsx` is the example.
4. **Its words must be in the page before scripts run.** The Accordion needs an `id` for that, and `unmountOnExit: false` to keep closed topics in the page. Search for a sentence of it in `out/` after a build.
5. **Nothing moves by itself.** No autoplay. Movement stops with the button in the footer.
6. **Try it** with the Tab and arrow keys, on a phone width, in a light and a dark theme.
