---
name: add-page
description: Add a page to this site, usually a new service such as "Sound Baths" that looks like the Energy Work page. Use for "add a page", "I offer something new", "put this on its own page", or when a menu entry or a service card should lead somewhere new.
---

# Add a page

The recipe is "Add a page like the service pages" in [AGENTS.md](../../../AGENTS.md). Follow it step by step. This page adds only what is easy to get wrong.

1. **Have the words first.** The recipe lists what is needed. Ask for everything missing in one message. Leave an optional part out rather than writing it for her.
2. **One block and two lists** make a service page: the block and `servicePages` in `src/content/services.ts`, and a list of cards that leads to it. If you are writing a page file or layout, stop: both exist.
3. **The address is its `slug`:** small letters, numbers and dashes. Do not change the slug of a page that is live: links to it from outside would break.
4. **A page of another kind** is put together from the parts in [docs/components.md](../../../docs/components.md), with its words in a new file in `src/content/` and its own `page.tsx`. There the address appears twice, in the name of the folder and in `pageMetadata(...)`; `check-site.mjs` fails when they differ. Look at `src/features/credentials/CredentialsPage.tsx` for a small example.
5. **Check:** `npm run format && npm run lint && npm run typecheck && npm test && npm run build && node scripts/check-site.mjs`.
6. **Add its address** to `requiredPages` in `scripts/known-issues.json`: the list of pages that must exist.
7. **To remove a page,** take away its cards and its menu entry. The page itself stays for those who have its address. The recipe "Remove a page" says how to remove it for good.

Never invent a service, a credential, a health claim or a price.
