# Change the colors, or switch to another theme

A **theme** is a set of colors for the whole site. They come in pairs, one for day and one for night, and the sun or moon at the top of every page goes from one to the other. The pair today is called Linen.

## Say it like this

> Read AGENTS.md and docs/how-to/colors.md, and follow them. I own this website and I am not a developer. …

| You want | Finish the sentence with |
|---|---|
| A small change | Make the whole site a little warmer, more like honey. Keep the words easy to read. |
| One color | Make the main button this green: #4f6f52. |
| Another theme | Switch the site to the Sage theme, and keep Linen so that we can go back. |
| A theme of your own | Make a new theme from the colors in this picture, and show it to me. |

Say which one you mean if it is only the light or only the dark one. A picture you like helps more than ten words.

## Change a color (for Claude)

**The files:** `_linen-light.scss` and `_linen-dark.scss` in `src/styles/themes/palettes/`. What each color is for, and a table that turns "warmer" into values: [theme.md](../theme.md#the-colours).

**Example.** She says: "Make the main button this green: #4f6f52."

1. In `_linen-light.scss`, `"accent": #4f6f52`. The words on it are `on-accent`.
2. The dark one needs a partner that shows up on dark brown: the same green, lighter, such as `"accent": #a9c4a4`.
3. `npm test`. It works out whether every pair of colors can be read, and names the ones that cannot: `on-accent on accent: 3.90, needs 4.5`. **Change the color, never the test.**

## Switch to another theme (for Claude)

Three pairs are ready to take out of the drawer: `honey`, `sage` and `moonlit`. They were on the site before Linen.

**Example.** She says: "Switch the site to the Sage theme, and keep Linen."

1. **Take the colors out:**

   ```bash
   for mode in light dark; do git show 42c4a8f:src/styles/themes/palettes/_sage-$mode.scss > src/styles/themes/palettes/_sage-$mode.scss; done
   ```

   If that says `bad object` or `invalid object name`, run `git fetch --unshallow origin` first.
   Then add the two lines that these older files lack, at the end of both, as they are in Linen: `"on-photo": #f6f3ec,` and `"photo-shade": #1c1713,`.
2. **Add it to the list** in `src/themes.ts`, above Linen, because the first pair is the one that visitors see:

   ```ts
   { id: "sage-light", name: "Sage by day" },
   { id: "sage-dark", name: "Sage by night" },
   ```
3. **Add it to the styles** in `src/styles/themes/_index.scss`: its two `@use` lines, and one line in `$families`, also above Linen:

   ```scss
   "sage": (sage-light.$palette, sage-dark.$palette),
   ```
4. `npm test`. Honey and Sage pass as they are. Moonlit needs its quieter words a little lighter at night: in `_moonlit-dark.scss`, `"text-soft": #cfc6e4`.

A theme of her own is made the same way, from a copy of the two Linen files under a new name. To go back, move Linen to the top again in both lists. Never rename a theme that was live: visitors' browsers remember the name.

Visitors who pressed the sun or moon before keep the theme they had, as long as it is in the list. There is no list for visitors to pick from; `theme.md` [says where one was](../theme.md#add-a-theme).

## How to check it worked

- `npm test` is green, which means that every text can be read in both halves of the pair.
- The pull request shows pictures of every page, in the **light** half only. For the dark one, ask Claude for a picture, or press the moon when you look at the site.
- Look at Home, a service page and Contact, on your phone. Outside, in daylight, if you can.
