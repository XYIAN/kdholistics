# The look of the site

**Base owns size, the theme owns colour, components own layout.** No component names a colour, so one palette changes the whole site.

| To change | Edit |
|---|---|
| The colours of one theme | its file in `src/styles/themes/palettes/` |
| Text sizes, spaces, corners, speed | `src/styles/base/_tokens.scss` |
| The two typefaces | [`src/styles/fonts.ts`](../src/styles/fonts.ts) |
| How a card, button or other part is laid out | its file in `src/styles/components/` |
| Which themes can be picked, their names, and which comes first | `src/themes.ts` and `src/styles/themes/_index.scss` (needs Kyle) |

## The themes

| Family | Dark | Light |
|---|---|---|
| Moonlit: plum, lavender, honey | `moonlit-dark`: **what everyone sees first** | `moonlit-light` |
| Honey: the brown and cream of the first site | `honey-dark` | `honey-light` |
| Sage: soft greens | `sage-dark` | `sage-light` |

The button in the header switches light and dark within a family. The list in the footer shows all six. The browser remembers the choice.

## The twelve colours

| Name | For |
|---|---|
| `page`, `surface`, `band` | the background, the cards on it, and the parts of a page that are set apart |
| `text`, `text-soft` | words, and quieter words |
| `link` | links, icons and dates |
| `accent`, `on-accent` | the main button, and the words on it |
| `edge` | quiet lines. Never the only sign of something |
| `control-edge` | the border of buttons and fields |
| `focus` | the ring around what the keyboard is on |
| `glow` | the light behind the top of a page, and the moon |

## Change the colours

1. **Which theme?** If she names none, change both halves of Moonlit, because visitors see that first. Say so.
2. Edit the values in the palette, as six-digit hex. Keep the change to a few values.
3. Run `npm test`. A failure names the pair and its contrast, such as `link on page: 3.90, needs 4.5`. **Change the colour, never the test.**
4. Look at the pictures of every page in the pull request. They show the first theme only: open the others yourself, or say that you did not.

| She says | Try |
|---|---|
| Warmer | `page`, `surface` and `band` a little towards red or brown; `glow` towards honey |
| Calmer, softer | less saturated `accent` and `glow`; `surface` closer to `page` |
| Fresher, more natural | what Sage does, or `glow` and `link` towards green |
| More contrast, easier to read | `text-soft` closer to `text` |
| Brighter | ask first: the light half of the theme may be what she means |
| More room, airier | raise `--space-4` and `--space-5` by a quarter |
| Softer or sharper shapes | raise or lower `--radius` |
| Bigger text | `--text-body` first, then `--text-lead` |

If she cannot decide, make one version, let her see the pictures, and adjust. Say which values changed in the pull request, so it is easy to go back.

## Add a theme

This needs Kyle, because the list is a protected file. Colours come in pairs, `<family>-light` and `<family>-dark`, so that the button in the header has somewhere to go.

1. Copy both files of a family in `palettes/` under the new name and change the values.
2. In `src/styles/themes/_index.scss`, copy its two `@use` lines and its two `:root[data-theme="…"]` blocks. The name is in each block **twice**.
3. Add both to `src/themes.ts`. An id never changes once the site is live: visitors' browsers remember it.
4. `npm test`, then the accessibility check, which measures every page in every theme.

## Movement

Parts of a page rise into place as they are scrolled to, the light behind the round picture breathes, a small moon circles it, and a few stars twinkle in the dark themes. All of it is in the stylesheets, so a page never waits for a script to become visible. **It stops for everyone whose device asks for less motion, and with the button in the footer.** Write transitions and animations as usual; `base/_motion.scss` stills them. Give a new part of a page the class `rises` and it joins in.

## Pictures

[`src/content/images.ts`](../src/content/images.ts) says which pictures are used. They are shown as circles, so what matters has to be in the middle. Files go in `public/images/`: JPEG, PNG, WebP or AVIF, under 500 KB (under 300 KB is better). The moon on the Moon Circles pages is drawn by the stylesheet in the colours of the theme.

## What the tests check

- Text is at least 4.5 to 1 on every background it can stand on; control edges and the focus ring at least 3 to 1 (WCAG AA).
- Colours are written in the palettes and nowhere else.
- Every theme that can be picked shows the colours of its own palette, and has a partner.
- In a real browser: no accessibility problem on any page, the contrast on every page in every theme, and a chosen theme that is still there on the next page.
