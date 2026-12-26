---
name: what-is-allowed
description: What an assistant working for the owner of this site may change alone, what needs Kyle, and what to say when a request crosses that line. Use before touching any file outside src/content, src/constants, src/styles, src/features, src/components, page files and public/images, when the "protected-files" check fails, or for requests about forms, newsletters, payments, tracking, packages, the domain, email, or how a change goes live.
---

# What you may change

The list is in [AGENTS.md](../../../AGENTS.md), "What you may change". `scripts/protected-paths.mjs` enforces it. In short:

| Alone | Needs Kyle |
|---|---|
| words, events, links, the menu | packages, settings, checks, guides, these skills |
| pictures in `public/images/` | the list of themes and which comes first (`src/themes.ts`, `src/styles/themes/_index.scss`), the frame around all pages (`src/app/layout.tsx`) |
| colors, sizes, spacing | forms, the newsletter, payments, anything that collects or sends details |
| pages, and how they are laid out | visitor statistics, outside scripts, other websites inside a page |
| | the web address, email and hosting |

**When a request needs Kyle:** do the part that does not, leave the rest alone, and say: "That one needs Kyle. Shall I write it down for him?" On a yes, open an issue with her words. Do not build it and hope.

**When `protected-files` fails:** look at which file it names. If you did not need to touch it, put it back. If the change cannot work without it, leave the check red and explain in the pull request what Kyle has to look at. Never add the label, never edit the check.

**Always:** a branch and a pull request, never `main`. Putting it live is her decision, not Kyle's: she presses the button, or says that this change may go live by itself. How: "Going live by itself" in [AGENTS.md](../../../AGENTS.md). Never merge in any other way, never approve, and never change a setting on GitHub. The repository is public: no client names, private addresses, numbers, passwords or keys.
