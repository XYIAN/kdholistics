---
name: add-page
description: Add a page to this site, usually a new service such as "Sound Baths" that looks like the Energy Work page. Use for "add a page", "I offer something new", "put this on its own page", or when a menu entry or a service card should lead somewhere new.
---

# Add a page

The recipe is "Add a page like the service pages" in [AGENTS.md](../../../AGENTS.md). Follow it step by step. This page adds only what is easy to get wrong.

1. **Have the words first.** The recipe lists what is needed. Ask for everything missing in one message. Leave an optional part out rather than writing it for her.
2. **Two files and a link** make a service page: a block in `src/content/services.ts`, a short `page.tsx`, and a card that leads to it. If you are writing layout, stop: the layout exists.
3. **The address appears twice:** in the name of the folder and in `pageMetadata(...)`. `check-site.mjs` fails when they differ.
4. **A page of another kind** is put together from `PageTop`, `Section`, `Cards` with `Card`, `CheckList` and `ButtonLink` in `src/components/`, with its words in a new file in `src/content/`. Look at `src/features/credentials/CredentialsPage.tsx` for a small example.
5. **Check:** `npm run lint && npm run typecheck && npm run build && npm test && node scripts/check-site.mjs`.
6. **In the pull request,** tell Kyle the page is new, so that he adds it to the list of pages that must exist.

Never invent a service, a credential, a health claim or a price.
