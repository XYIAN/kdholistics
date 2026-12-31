# The look of the site

To change a color or switch to another theme, step by step: [how-to/colors.md](how-to/colors.md). To change what moves behind the pages: [how-to/background.md](how-to/background.md). This page has the details behind both.

**Base owns size, the theme owns colour, components own layout.** No component names a colour, so one palette changes the whole site.

| To change | Edit |
|---|---|
| The colours of one theme | its file in `src/styles/themes/palettes/` |
| Text sizes, spaces, corners, speed | `src/styles/base/_tokens.scss` |
| The two typefaces | [`src/styles/fonts.ts`](../src/styles/fonts.ts) |
| How a card, button or other part is laid out | its file in `src/styles/components/` |
| Which themes can be picked, their names, and which comes first | `src/themes.ts` and `src/styles/themes/_index.scss` |

## The themes

| Name | For |
|---|---|
| `linen-light` | warm beige and dark brown, from Kas's own site. **What most people see first** |
| `linen-dark` | the same browns at night |

A new visitor gets the one their device is set to. The button in the header switches, and the browser remembers the choice.

## The colours

| Name | For |
|---|---|
| `page`, `surface`, `band` | the background, the cards on it, and the parts of a page that are set apart |
| `text`, `text-soft` | words, and quieter words |
| `link` | links, icons and dates |
| `accent`, `on-accent` | the main button, and the words on it |
| `edge` | quiet lines. Never the only sign of something |
| `control-edge` | the border of buttons and fields |
| `focus` | the ring around what the keyboard is on |
| `glow` | the drawn moons, and the shadow under a card |
| `on-photo`, `photo-shade` | words on a photo, and the shade under them. The same in both themes, because the photo is |

## Change the colours

1. **Which theme?** If she names none, change both, so that they still belong together. Say so.
2. Edit the values in the palette, as six-digit hex. Keep the change to a few values.
3. Run `npm test`. A failure names the pair and its contrast, such as `link on page: 3.90, needs 4.5`. **Change the colour, never the test.**
4. Look at the pictures of every page in the pull request. They show the light theme only: open the dark one yourself, or say that you did not.

| She says | Try |
|---|---|
| Warmer | `page`, `surface` and `band` a little towards red or brown; `glow` towards honey |
| Calmer, softer | less saturated `accent` and `glow`; `surface` closer to `page` |
| Fresher, more natural | `glow` and `link` towards green |
| More contrast, easier to read | `text-soft` closer to `text` |
| Brighter | ask first: the light half of the theme may be what she means |
| More room, airier | raise `--space-4` and `--space-5` by a quarter |
| Softer or sharper shapes | raise or lower `--radius` |
| Bigger text | `--text-body` first, then `--text-lead` |

If she cannot decide, make one version, let her see the pictures, and adjust. Say which values changed in the pull request, so it is easy to go back.

## Add a theme

Colours come in pairs, `<family>-light` and `<family>-dark`, so that the button in the header has somewhere to go.

1. **The list first.** Add both to `src/themes.ts`. An id never changes once the site is live: visitors' browsers remember it.
2. **See it fail.** `npm test` now says which palettes are missing. That proves the test looks at the new theme.
3. **Then the colours.** Copy both files of a family in `palettes/` under the new name and change the values. In `src/styles/themes/_index.scss`, add its two `@use` lines and one line to `$families`. The first family is what visitors see until they choose.
4. `npm test` until every pair of colours can be read, then the accessibility check, which tries every rule on every page in every theme.

With more than one family, visitors need a list to pick from as well. There was one: `git show 42c4a8f:src/components/ThemePicker.tsx`.

## Movement

Parts of a page rise into place as they are scrolled to. This is in the stylesheets, so a page never waits for a script to become visible. **It stops for everyone whose device asks for less motion, and with the button in the footer.** Write transitions and animations as usual; `base/_motion.scss` stills them. Give a new part of a page the class `rises` and it joins in.

Three more things move:
- **Behind the words** (`src/styles/components/_ambient.scss`): one of five layers, in the color `glow` of the theme. `src/content/ambient.ts` says which page has which: [how-to/background.md](how-to/background.md). `--ambient-light` and `--ambient-specks` in `base/_tokens.scss` say how strong they are; set both to `0%` and they are gone. `npm test` works out whether every text can still be read where they are strongest. Only this layer and the butterfly may move by themselves without end.
- **The butterfly** (`src/components/Butterfly.tsx`) follows a visitor down the page. It flies behind the words, and lands only where no word, picture or button is. Where there is no such place it stays away. When motion is stopped it sits still.
- **The large photo on the home page** stays behind a little while the page scrolls.

Whatever moves changes only `transform`: then nothing beside it jumps, and phones keep up.

## Pictures

[`src/content/images.ts`](../src/content/images.ts) says which pictures are used. The photo at the top of a service page, of Services and of Credentials is named beside the words of that page, and shown square on computers and a little wider than high on phones, so what matters has to be in the middle. Only the logo on the Links page is a circle. On the home page they are whole. The large one has two cuts, one for computers and one for phones, with the title over the lower third; the photos of the readings are shown square, and the row above the Social button upright. Files go in `public/images/`: JPEG, PNG, WebP or AVIF, under 500 KB (under 300 KB is better). The moon on the Moon Circles pages is drawn by the stylesheet in the colours of the theme.

## What the tests check

- Text is at least 4.5 to 1 on every background it can stand on; control edges and the focus ring at least 3 to 1 (WCAG AA).
- Colours are written in the palettes and nowhere else.
- Every theme that can be picked shows the colours of its own palette, and has a partner.
- In a real browser: no accessibility problem on any page, in every theme, the theme of the device until someone chooses, and a chosen theme that is still there on the next page.
