---
name: change-theme
description: Change this site's colors, type sizes, spacing or shapes, or add a theme, and keep every theme readable. Use for requests such as "make it warmer", "softer", "more like honey", "the text is hard to read", "bigger letters", "change the button color" or "add a dark green theme".
---

# Change the look

[docs/how-to/colors.md](../../../docs/how-to/colors.md) has the steps, with an example for a color and for switching to another theme. [docs/theme.md](../../../docs/theme.md) holds the names and a table that turns a feeling into values. Read both first. This page adds only how to go about it.

1. **Which theme?** If the request names none, change `linen-light` and `linen-dark` together. Say so.
2. **Change few values.** Two or three are usually enough. Leave the rest until a test asks for it.
3. **A color she names** goes into `accent`. If the words on it cannot be read, change `on-accent` before you bend her color. As a link it may need another shade in `link`.
4. **Check:** `npm run format && npm run lint && npm test && npm run build`, then `node scripts/check-site.mjs`.
5. **Look,** if you can open a browser: Home, a service page, Events and Contact, on a phone width too, in each theme you changed.
6. **Tell her** in plain words what changed and what you did not look at. In the pull request, list the old and new values.

Never write a color outside `src/styles/themes/palettes/`, never lower a number in `scripts/theme.test.mjs`, and never rename a theme's id: visitors' browsers remember it.
