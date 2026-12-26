# Holistic Kas

[![CI](https://github.com/XYIAN/kdholistics/actions/workflows/ci.yml/badge.svg)](https://github.com/XYIAN/kdholistics/actions/workflows/ci.yml)

Website for Holistic Kas, a holistic health and wellness practice: services, events, credentials, links and a booking page. It is a client site, built and maintained by [XYIAN](https://github.com/XYIAN).

Live: <https://holistickas.com>

## Services presented on the site

- **Moon Circles**: gatherings aligned with lunar cycles
- **Energy Work**: Reiki and chakra balancing sessions
- **Holistic Healing**: integrative wellness approaches
- **Wellness Coaching**: personalised guidance

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router), built as a static export (`output: "export"`) |
| UI | React 19, PrimeReact 10, PrimeIcons 7 |
| Styling | SCSS in `src/styles`: base, six themes, components |
| Animation | CSS, tied to scrolling by the browser |
| Booking | Calendly embed on `/contact` |
| Hosting | Netlify, deployed from `main` |
| Tooling | TypeScript 6, ESLint 10 (flat config), GitHub Actions, Dependabot |

There is no server, database or API. Every route is prerendered to HTML at build time.

PrimeReact stays on the 10.x line and PrimeIcons below 8: the next majors are commercially licensed.

## Getting started

Requires Node 26 (see `.nvmrc`; `engines` accepts 24 or newer).

```bash
nvm use
npm ci
npm run dev
```

Then open <http://localhost:3000>.

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Static export to `out/` |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generates Next types, then `tsc --noEmit` |
| `npm test` | Slips in `src/content`, the contrast of every theme, and tests of the checks |
| `node scripts/check-site.mjs` | After a build: dead links, pictures, page titles and page weight |

No environment variables are needed.

## Routes

`/`, `/about`, `/services`, `/services/moon-circles`, `/services/mooncircles`, `/services/energy-work`, `/services/holistic-healing`, `/services/wellness-coaching`, `/events`, `/events/moonCircles`, `/credentials`, `/links`, `/social`, `/contact`.

## Project layout

```text
src/app          one short file per page: its title for search engines, and which view it shows;
                 services/[slug] makes a page for every service in src/content/services.ts
src/features     the views themselves, and their parts
src/components   header, footer and shared components
src/content      words, services, events, menu, addresses, list of pictures: all that changes often
src/styles       base (sizes), themes (colours) and components (layout)
src/themes.ts    the themes a visitor can pick
public           images
```

## Deployment

Netlify builds `main` with `npm run build`. `netlify.toml` pins the Node version; the build command and publish directory are set in the Netlify UI. Pull requests are not deployed; CI takes before and after pictures of them instead.

CI (`.github/workflows/ci.yml`) runs lint, typecheck, tests, the build, link and picture checks and an accessibility check on every pull request.

## Changing the site

- For the owner: [`docs/for-kas.md`](docs/for-kas.md)
- Which component to use, with links to PrimeReact: [`docs/components.md`](docs/components.md)
- For AI assistants: [`AGENTS.md`](AGENTS.md), and skills for Claude Code in [`.claude/skills`](.claude/skills)
- Colours, type and pictures: [`docs/theme.md`](docs/theme.md)
- How changes are proposed, checked and approved: [`docs/collaboration.md`](docs/collaboration.md)

## Security

How to report a problem: [`SECURITY.md`](SECURITY.md). What must never go into this public repository, and what guards it: [`docs/security.md`](docs/security.md).

## Known gaps

- The newsletter signup component exists but is switched off; it has no backend yet ([#15](https://github.com/XYIAN/kdholistics/issues/15)).

## Connect with Holistic Kas

- **Instagram**: [@holistickas](https://instagram.com/holistickas)
- **Facebook**: [Holistic Kas](https://facebook.com/holistickas)
- **YouTube**: [@holistickas](https://youtube.com/@holistickas)
- **Etsy Shop**: [Holistic Kas](https://etsy.com/shop/holistickas)
- **Email**: contact@holistickas.com

## License

© 2024 Holistic Kas. All rights reserved.
