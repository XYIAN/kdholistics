# The look of the site

Almost everything visual comes from one file, [`src/styles/theme.scss`](../src/styles/theme.scss). Change a value there and every place that uses it follows. Page files and `theme.ts` only point at these names, so nothing has to be changed twice, apart from the see-through colours noted below.

## Colours

| Name | Value in December 2026 | What it colours |
|---|---|---|
| `--color-primary-light` | `#faf6f0` cream | page background, lighter end |
| `--color-primary-soft` | `#f5e6d3` sand | page background, deeper end |
| `--color-card`, `--color-card-tint` | `#fff`, `#fdf8f3` | cards |
| `--color-primary-main` | `#d4a373` honey | buttons, icons, borders |
| `--color-primary-dark` | `#b08968` clay | darker end of buttons |
| `--color-primary-text` | `#8b5e34` brown | headings, menu |
| `--color-primary-text-dark` | `#6b4423` dark brown | ordinary text |
| `--color-accent` and the four like it | lavender | Moon Circle parts of the site |
| `--color-moon-heading`, `--gradient-moon-page`, `--gradient-moon-panel` | purples | Moon Circle event page (the panel is switched off on Home) |
| `--color-card-shadow`, `--color-button-shadow`, `--color-sparkle-light`, `--color-sparkle-dark` | see-through honey and brown | soft shadows and sparkles. Written as separate numbers, so after a colour change bring them close to `--color-primary-main` and `--color-primary-dark` by hand |

The page, card and button gradients are built from the names above, so they follow by themselves.

**The rule for text.** The two text colours must stay easy to read on the cream, sand and card colours: at least 4.5 to 1 contrast. `npm test` measures it and says which colour to move. `--color-primary-text` on sand is only just above the limit (4.57), so if the sand gets deeper, the text has to get darker.

**Text on buttons** is not measured, and the brown on some honey buttons is already hard to read (the ones on the Events page set it in `src/features/events/EventpreviewCard.tsx`). If the buttons get darker, check that text and change it if needed. The same goes for `--color-primary-main` where it is used for words, such as the dates on the Events page.

The colours of Instagram, Etsy and the other brands (in `src/content/contact.ts` and `src/constants/socialLinks.ts`) are those companies' own. Leave them.

## Turning a feeling into a change

Change two to four main values (plus the shadows and sparkles that belong to them), not all of them, and keep the light-to-dark order.

| She says | Try |
|---|---|
| Warmer | Move `primary-soft`, `primary-main` and `primary-dark` a little towards orange or red. Keep the text colours, or darken them slightly. |
| Calmer, softer | Less saturated `primary-main` and `primary-dark`; `primary-soft` closer to `primary-light`. |
| Fresher, more natural | Move `primary-main` and `primary-dark` towards sage green; keep the brown text. |
| More contrast, easier to read | Darken `primary-text` and `primary-text-dark`. |
| More room, airier | Raise `--spacing-lg` and `--spacing-xl` by a quarter. |
| Softer shapes | Raise `--border-radius-md` and `--border-radius-lg`. |
| Bigger text | Raise `--font-size-sm` first, then `--font-size-md`; look at the phone pictures. |

An example of "a little warmer", checked against the rule for text:

```scss
--color-primary-soft: #f7e3cf;
--color-primary-main: #d99a66;
--color-primary-dark: #b87f58;
--color-primary-text: #85552c;
```

**"The whole site" means the honey and brown pages.** The Moon Circle event page is purple and Get in Touch is pink on purpose, as far as anyone knows. Leave them, say so, and ask whether she wants them to match.

If she cannot decide, make one version, let her see the pictures, and adjust. Say which names changed in the pull request, so it is easy to go back.

## Type

The two typefaces are in [`src/styles/fonts.ts`](../src/styles/fonts.ts): `bodyFont` (Inter, all text and page headings) and `brandFont` (Playfair Display, the name in the menu). Any Google font can replace either one. Sizes, weights and line heights are in `theme.scss`.

## Pictures

[`src/content/images.ts`](../src/content/images.ts) says which picture is used for the background, the round logo, the About page and the night sky. Files go in `public/images/`: JPEG, PNG, WebP or AVIF, under 500 KB (under 300 KB is better).

What fits the site: natural light, warm or neutral tones, calm backgrounds. The background picture sits under a cream layer that covers most of it, so use something soft without words or faces.

## Not covered by the theme

The Get in Touch page (`src/styles/_socialPage.scss`) has its own pinks and greys. Some see-through whites and blacks used for glass effects and shadows, and a few purples deep inside the Moon Circle event page, are also still written where they are used. The Moon Circle event page also has a blue-violet button in the colour of the PrimeReact theme that `src/app/layout.tsx` loads. When one of these needs to change, use a name from `theme.scss` in its place, or add one.
