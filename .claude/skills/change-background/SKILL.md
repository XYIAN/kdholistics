---
name: change-background
description: Choose what lies behind the pages of this site, for all of them or for one, make it weaker or stronger, or take it off. Use for "put the stars behind my About page", "the background moves too much", "I want it plain", "use the mist everywhere".
---

# What lies behind the pages

[docs/how-to/background.md](../../../docs/how-to/background.md) has the layers, the one file to edit, and how to check it. Read it first. This page adds only how to go about it.

1. **One page or all?** If she does not say, take the page she is talking about, and tell her that it can be everywhere.
2. **"Too much" has two answers:** `still` when it is the movement, a lower `--ambient-light` when it is the color. Ask which, if you cannot tell.
3. **Never add a second layer to a page,** a picture behind the words, or a video.
4. **Check:** `npm run format && npm run lint && npm run typecheck && npm test && npm run build && node scripts/check-site.mjs`.
5. **Tell her** that the pictures in the pull request stand still, and what she would see move.
