---
name: add-link
description: Add, change, group or remove links of Kas's own on this site's Links page, and choose how a group looks. Use for "add my playlist to the links", "put my shop links together", "make those round buttons", "I want a big link with a picture" or "take that link off".
---

# Links of her own

The list is `linkGroups` in `src/content/links.ts`, and the recipe is "Add a link of her own" in [AGENTS.md](../../../AGENTS.md). It is an offer, not a must: while the list is empty, the Links page is as it always was.

1. **Needed:** the words on the link and its address. Ask for what is missing, in one message. Never guess an address, and never make one up to show how it could look.
2. **Is it an account she already has here,** such as Spotify? Then write its name, `{ channel: "spotify" }`. The address stays in `src/content/contact-details.ts`.
3. **Which group?** Put it in the one that fits, last unless she says otherwise. If there is none, ask what the heading should be.
4. **Which look?** `cards` for a sentence with each link, `rows` for many links, `icons` for a few well-known ones, `featured` for one that matters most, with a picture, `folded` for links that only some people look for. If she does not say, take `rows`, and tell her that there are others. [docs/components.md](../../../docs/components.md#linkgroups) shows all of them.
5. **A link can be on the page only once.** To move one of the six cards at the top into a group, take its line out of `linkCards`.
6. **Open the address yourself** and see that it is hers and that it works. If you cannot, tell her so.
7. **Tell her** that nothing on the site leads to the Links page yet, if that is still so. She may want its address, `holistickas.com/links`, in her Instagram profile.
8. **Check:** `npm run lint && npm run typecheck && npm test && npm run build && node scripts/check-site.mjs`.
