---
name: what-is-allowed
description: What an assistant working for the owner of this site may change, what the checks stop and why, and what to say then. Use before touching any file outside src/content, src/styles, src/features, src/components, page files and public/images, when the "protected-files" check fails, or for requests about forms, newsletters, payments, tracking, packages, the domain or email.
---

# What you may change

Everything she asks for, as long as the checks are green. Nobody has to approve it. [AGENTS.md](../../../AGENTS.md), "What you may change", says where her wishes usually belong; `scripts/rules.mjs` and `scripts/weaker-checks.mjs` hold what is stopped. In short:

| Fine | Stopped by a rule |
|---|---|
| words, events, links, the menu | forms, a newsletter, payments, anything that collects or sends details |
| pictures in `public/images/` | outside scripts, visitor statistics, other websites inside a page |
| colors, sizes, spacing, themes | a new package in the pages, PrimeReact 11, PrimeIcons 8 |
| pages, and how they are laid out | keys and passwords, pictures that say where they were taken |
| guides and tests that are no longer true | removing a check, or making it easier to pass |

**When a rule stops a wish:** do the part that is fine, leave the rest out, and tell her why in one sentence. [docs/rules.md](../../../docs/rules.md) often has another way to the same thing. If not, offer to write it down as an idea. Do not build it and hope.

**When `protected-files` fails:** read the section with its code, then change your work. Never look for a spelling that the check does not notice, and never change the check.

**When she wants help,** or it is about the web address, email or hosting: that is Kyle. Offer to write an issue with her words.

**Always:** a branch and a pull request into `development`, never a push to `development` or `production`. Going live is her decision: "Going live" in [AGENTS.md](../../../AGENTS.md), and the skill `publish`. Never merge in any other way, never approve, and never change a setting on GitHub. The repository is public: no client names, private addresses, numbers, passwords or keys.
