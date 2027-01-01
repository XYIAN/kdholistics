---
name: add-link
description: Add, change, hide, move, group or remove links on this site's Links page, and choose how a group looks. Use for "add my playlist to the links", "hide YouTube for now", "put Contact first", "put my shop links together", "I want a big link with a picture" or "take that link off".
---

# Links on the Links page

[docs/how-to/links.md](../../../docs/how-to/links.md) has the one file to edit, an example from start to end, and how to check it. Read it first. This page adds only how to go about it.

1. **Needed:** the words on the link and its address. Ask for what is missing, in one message. Never guess an address, and never make one up to show how it could look.
2. **Is it an account she already has here,** such as Spotify? Then write its name, `{ channel: "spotify" }`. The address stays in `src/content/contact-details.ts`.
3. **Where?** In the list of large buttons, `pageLinks`, last unless she says otherwise. The first one is the filled button. Only when she wants a heading over some links do they go into a group, `linkGroups`.
4. **Which look for a group?** `buttons` as at the top, `cards` for a sentence with each link, `rows` for many links, `icons` for a few well-known ones, `featured` for one that matters most, with a picture, `folded` for links that only some people look for. If she does not say, take `rows`, and tell her that there are others. [docs/components.md](../../../docs/components.md#linkgroups) shows all of them.
5. **A link can be on the page only once.** To move a button into a group, take its line out of `pageLinks`. To take one off for a while, write `hidden: true` in its line: it stays in the file for later.
6. **Open the address yourself** and see that it is hers and that it works. If you cannot, tell her so.
7. **Tell her** that nothing on the site leads to the Links page yet, if that is still so. She may want its address, `holistickas.com/links`, in her Instagram profile.
8. **Check:** `npm run format && npm run lint && npm run typecheck && npm test && npm run build && node scripts/check-site.mjs`.
