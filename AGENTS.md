# Instructions for AI assistants (Claude, GPT, Cursor, Copilot)

This is the website for Holistic Kas. The owner is not a developer and may be asking you for a small change in plain English. Make that change safely, as a pull request, and explain it in plain words.

## Ground rules

1. **Never push to `main`.** `main` publishes the live site (holistickas.com) as soon as it changes. Work on a branch (`content/short-description`) and open a pull request.
2. **Change only what was asked.** This is client content. Do not reword, tidy, "improve" or reorder anything that was not mentioned. If the request is unclear, ask one question before editing.
3. **Check before you open the PR.** All three must pass:
   ```bash
   npm run lint
   npm run typecheck
   npm run build
   ```
   Node 26 is required (`nvm use`, then `npm ci` the first time). CI runs the same three commands.
4. **Do not touch** `package.json`, `package-lock.json`, `next.config.js`, `netlify.toml`, `.github/`, `.nvmrc` or `eslint.config.mjs` for a content or styling change. Do not upgrade dependencies. In particular PrimeReact must stay on 10.9.x and PrimeIcons below 8, because the next major versions are commercially licensed.
5. **Never add secrets, API keys or personal data** to the repo, and never paste them into a PR.
6. **Do not turn on the newsletter signup.** `src/features/home/EmailSignup.tsx` exists but is switched off on purpose: it has no backend (issue #15).
7. In the PR description say what changed, on which page, and how you checked it. Attach a screenshot if the change is visible.

## What is where

The site is a static Next.js app: no server, no database. Every page is built to plain HTML.

| To change | Edit |
|---|---|
| Menu items (top bar and mobile menu) | `src/constants/MAIN_MENU.ts` |
| Social media links and their descriptions | `src/constants/socialLinks.ts` (also `src/features/social/SocialPage.tsx` for the contact cards) |
| Events list (title, date, time, description) | `src/constants/events.ts` |
| Home page text | `src/app/page.tsx` |
| Services overview page | `src/app/services/page.tsx` |
| One service's text: Energy Work, Holistic Healing, Wellness Coaching, Moon Circles | `src/app/services/<service>/page.tsx` (see "Duplicate page" below) |
| Moon Circles event page sections | `src/features/events/moonCircles/` |
| About page | `src/features/about/AboutPage.tsx` |
| Credentials page | `src/app/credentials/page.tsx` |
| Contact page, booking (Calendly) embed | `src/app/contact/page.tsx` |
| Links page | `src/app/links/page.tsx` |
| Footer | `src/components/common/Footer.tsx` |
| 404 page | `src/app/not-found.tsx` |
| Images | `public/images/`, referenced in code as `/images/<file name>` |
| Colours, spacing, font sizes | CSS variables at the top of `src/styles/theme.scss` |
| Styles for one page | the matching partial in `src/styles/` (for example `_servicesPage.scss` for `/services`) |

There are no prices on the site.

Page text is currently written directly inside the page files, as ordinary words between tags or in text variables near the top of the file. Search the repo for a sentence from the page to find it, change the words and leave the tags and `className` values alone.

## Gotchas

- **Duplicate page:** both `src/app/services/moon-circles` and `src/app/services/mooncircles` exist. Ask which one is meant before editing either.
- **Images:** keep new images small (under about 300 KB; use JPEG or WebP for photos, resize to the size they are shown at). Two paths in the code (`/images/moon-circle.jpg` and `.webp`) point at files that do not exist.
- **Styles are order-sensitive.** Several stylesheets set the same properties at the same specificity, so adding a rule or an import can shift spacing on other pages. For a styling change, compare the page before and after, at desktop and phone width.
- **Pages need JavaScript** to show their content (the root layout is a client component), so `view-source` will not show the text.
- **`next-env.d.ts`** is generated and git-ignored; `npm run typecheck` creates it.
- Media queries written with `var(--breakpoint-md)` never apply (issue #24); do not copy that pattern. Use a literal width such as `@media (max-width: 768px)`.

## Who to ask

Anything that is not a wording, image, link or colour change (new pages, new packages, forms, deployment, the domain, Netlify, GitHub settings) goes to the maintainer, [XYIAN](https://github.com/XYIAN). Say so in the PR instead of attempting it.
