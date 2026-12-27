# Which component to use

Look here before you build a new part of a page. First the site's own parts, then PrimeReact.

## The site's own parts

In `src/components/`, already in the colors of every theme and usable with a keyboard.

| To show | Use |
|---|---|
| The top of a page: title, line under it, photo, round logo or moon | `PageTop` |
| One part of a page, with a heading | `Section` (`band` for another background, `sideBySide`, `centred` for a few words in the middle) |
| Entries side by side, each with a sentence, maybe a link | `Cards` with `Card` |
| Something that goes somewhere | `ButtonLink` (`quiet` for the less important one), or `SiteLink` for a link in a line of text. Both mark a link to another website by themselves, and say that it opens in a new tab. |
| The same, each with a sentence | `ChannelCards` |
| A list with check marks | `CheckList` |
| Something that opens on top of the page | the browser's own `<dialog>`, as in `QuoteOfTheDay`: it keeps the focus inside, closes with Escape, and is nothing more to load |

Do not use PrimeReact's Card, Button, Menubar or Divider for these: two kinds of button on one page look like a mistake.

## PrimeReact

The site uses **version 10.9.9**. Its documentation is at <https://v10.primereact.org>. Pages at primereact.org or primereact.dev describe a newer version, whose code does not work here.

### In use

| Component | Where | Documentation |
|---|---|---|
| `accordion` | journaling topics on the Moon Circle event page | <https://v10.primereact.org/accordion/> |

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
