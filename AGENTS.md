# Instructions for AI assistants (Claude, GPT, Cursor, Copilot)

This is the website for Holistic Kas. The owner is not a developer and may be asking you for a small change in plain English. Make that change safely, as a pull request, and explain it in plain words.

## Ground rules

1. **Never push to `main`.** `main` publishes the live site (holistickas.com) as soon as it changes. Work on a branch (`content/short-description`) and open a pull request.
2. **Change only what was asked.** This is client content. Do not reword, tidy, "improve" or reorder anything that was not mentioned. If the request is unclear, ask one question before editing.
3. **Check before you open the PR.** All of these must pass (the last one needs a build first):
   ```bash
   npm run lint
   npm run typecheck
   npm run build
   node scripts/check-site.mjs   # dead links, missing images, oversized images
   ```
   `scripts/known-issues.json` lists problems that already existed; do not add to it to make a new problem pass.
   Node 26 is required (`nvm use`, then `npm ci` the first time). CI runs the same three commands.
4. **Do not touch** `package.json`, `package-lock.json`, `next.config.js`, `netlify.toml`, `.github/`, `.nvmrc` or `eslint.config.mjs` for a content or styling change. Do not upgrade dependencies. In particular PrimeReact must stay on 10.9.x and PrimeIcons below 8, because the next major versions are commercially licensed.
5. **Never add secrets, API keys or personal data** to the repo, and never paste them into a PR.
6. **Do not turn on the newsletter signup.** `src/features/home/EmailSignup.tsx` exists but is switched off on purpose: it has no backend (issue #15).
7. In the PR description say what changed, on which page, and how you checked it. Attach a screenshot if the change is visible.

## What is where

The site is a static Next.js app: no server, no database. Every page is built to plain HTML.

| To change | Edit |
|---|---|
| Home page words, buttons, service cards | `src/content/home.ts` |
| About page | `src/content/about.ts` |
| Services list page (the four cards) | `src/content/services-overview.ts` |
| Energy Work, Holistic Healing, Wellness Coaching pages | `src/content/services.ts` |
| Moon Circles service page | `src/content/moon-circles.ts` |
| Credentials page | `src/content/credentials.ts` |
| Contact page: words, booking calendar link, contact cards | `src/content/contact.ts` |
| Get in Touch page (/social) | `src/content/social.ts` |
| Links page heading | `src/content/links.ts` |
| Social media links and descriptions (Links page) | `src/constants/socialLinks.ts` |
| Events list (title, date, time, description) | `src/constants/events.ts` |
| Menu items (top bar and mobile menu) | `src/constants/MAIN_MENU.ts` |
| Layout and animation of a page | the page file: `src/app/<page>/page.tsx` (services under `src/app/services/<service>/`, About in `src/features/about/AboutPage.tsx`, Get in Touch in `src/features/social/SocialPage.tsx`) |
| Moon Circle event page sections | `src/features/events/moonCircles/` (text is still inside these files) |
| Images | `public/images/`, referenced in code as `/images/<file name>` |
| Colours, spacing, font sizes | CSS variables at the top of `src/styles/theme.scss` (brown palette and the lavender `--color-accent` family) |
| Styles for one page | the matching partial in `src/styles/` (for example `_servicesPage.scss` for `/services`) |

There are no prices on the site.

Page words live in `src/content/` as plain strings, one file per page. Change the words between the quotes and leave everything else. Search the repo for a sentence from the page to find it. Only the Moon Circle event sections and the older `/services/mooncircles` page still have their words inside the component. Step-by-step recipes for the owner are in `docs/EDITING.md`.

## Gotchas

- **Duplicate page:** both `src/app/services/moon-circles` and `src/app/services/mooncircles` exist. Ask which one is meant before editing either.
- **Images:** keep new images small (under about 300 KB; use JPEG or WebP for photos, resize to the size they are shown at). Two paths in the code (`/images/moon-circle.jpg` and `.webp`) point at files that do not exist.
- **Styles are order-sensitive.** Several stylesheets set the same properties at the same specificity, so adding a rule or an import can shift spacing on other pages. For a styling change, compare the page before and after, at desktop and phone width.
- **Pages need JavaScript** to show their content (the root layout is a client component), so `view-source` will not show the text.
- **`next-env.d.ts`** is generated and git-ignored; `npm run typecheck` creates it.
- Media queries written with `var(--breakpoint-md)` never apply (issue #24); do not copy that pattern. Use a literal width such as `@media (max-width: 768px)`.

## Who to ask

Anything that is not a wording, image, link or colour change (new pages, new packages, forms, deployment, the domain, Netlify, GitHub settings) goes to the maintainer, [XYIAN](https://github.com/XYIAN). Say so in the PR instead of attempting it.
