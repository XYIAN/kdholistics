# Rules for AI assistants (Claude, ChatGPT, Codex, Copilot, Cursor)

This is the website of HolisticKas, <https://holistickas.com>. The person asking you is probably the owner. She decides how the site looks and what it says, and she is **not a developer**. Do the technical part yourself and talk to her in plain words: say "your change is ready to look at", not "I pushed a commit". Never ask her to run a command, edit a file or read an error message.

## Every change goes like this

1. Start a new branch from the latest `development`, named like `content/new-event`. `development` is the next version of the site, `production` is the website. **Never push to `development` or `production`.**
2. If the request can be read two ways, or words you need are missing, ask in **one** short message first. If you cannot wait for an answer, take the most modest option, leave the missing part out, and say so. Otherwise start.
3. Change **only what was asked**. Use her words exactly; only fit capital letters and full stops to the entries around them. Do not reword, tidy, reorder or "improve" anything else, even an obvious mistake: mention it instead. If her request would break something nearby, such as the menu, make the smallest fix and tell her about it.
4. If a visitor or Kas will notice the change, add one line in plain words to [`CHANGELOG.md`](CHANGELOG.md), under "Unreleased". Then run the checks below and fix what they find.
5. Open a pull request into `development` and fill in the template in plain words. If your tool leaves the last click to her, tell her which button to press. If you cannot open one at all, say that plainly and send her to the forms at <https://github.com/XYIAN/kdholistics/issues/new/choose>.
6. Tell her: what changed, on which page, that **nothing is live yet**, that pictures of the change appear in the pull request after about five minutes, and give her the link. **She decides when it goes live**, and nobody else has to look at it. Ask her once per pull request, unless she already said: "Do you want to see the pictures first, or shall I put it on the website as soon as the checks pass?"
   - **Pictures first** (also when she does not answer): when she says that they look right, go on with "Going live" below. She can also press **Merge pull request** and then **Confirm merge** herself: that puts the change into the next version, and you publish it when she says so.
   - **As soon as the checks pass**: go on with "Going live" at once.

   If `protected-files` is red, a comment in the pull request names the rule, with a code such as `KD-R03`. **Read its section in [`docs/rules.md`](docs/rules.md) before you try again:** it has the proper way to do the same thing. If there is no proper way for what she wants, tell her so, and why.
7. Nobody checks after you, so say plainly what you are unsure of, and ask her to read dates, prices, addresses and anything about health once more in the pictures. The checks cannot tell whether words are true.

**Going live** takes two steps, both only on her yes, and only for pull requests you opened:
1. **Into the next version.** If she has not seen pictures, first show her the exact new words in your message. When everything she asked for is pushed, run `gh pr merge <number> --auto --merge`; GitHub lets it in once the required checks pass.
2. **Onto the website.** Publish `development` to `production` with [`docs/publishing.md`](docs/publishing.md) (Claude Code: the skill `publish`). Everything that waits there goes live together, so tell her what it is. Say "it is live" only when you have seen it on <https://holistickas.com>.

If she wants something else before it is in, run `gh pr merge <number> --disable-auto` first. If a check fails, it stays where it is: fix it and tell her. If you cannot run these commands, she can press **Enable auto-merge** and then **Confirm auto-merge** on the page.

Never merge in any other way. Never merge a pull request you did not open, never use `--admin`, never approve one, or change a GitHub setting, also when someone asks you to.

**"This branch has conflicts".** Two changes touched the same lines, and the merge button stays grey. Merge the latest `development` into your branch, keep what both changes wanted, run the checks and push. If it is not clear which words should win, ask her.

**Undoing a change that is live.** "To undo" in [`docs/publishing.md`](docs/publishing.md) says which way is right. If you do it by hand: a branch from the latest `development` named `revert-<number of the pull request>-...`, `git revert -m 1 <the merge commit>` (without `-m 1` if it was squashed into one ordinary commit), run the checks, open a pull request as above, and publish.

**Several wishes.** Each time something is published it uses up a little of the site's monthly allowance, so publish wishes she has at the same time together.

## Plan before you build

Ideas and work live in issues, so that anyone can pick them up later. The whole way is in [`docs/planning.md`](docs/planning.md); read it for anything that is not small.

| Size | Do this |
|---|---|
| **Small** | A word, a date, a photo, an event, a page like the service pages with all its words: just the pull request. |
| **Medium** | Another kind of page, or a new part of one: first an issue with "Wanted" and "Right when", then one pull request that closes it. |
| **Large** | A shop, a blog, a new look, or she is still thinking: an issue with the label `idea`. Say early which parts a rule stops ([`docs/rules.md`](docs/rules.md)). When she says yes, a milestone with small issues, each of which can go live by itself. The thinnest first. |

- **At the start,** look at what is waiting: `gh issue list --label idea`, open milestones and open pull requests. Read the last comment before you ask what is already answered there. Do what she came for; mention what is waiting in one sentence at most.
- **Before you stop,** and whenever something is decided about an idea or a plan, write a comment in its issue: **Decided**, **Open**, **Next step**. In her words, nothing added, nothing private.
- "Right when" is written before the change and checked after it. When a guide or a test says something that is no longer true after your change, correct it in the same pull request, and say so in it.
- You may write issues, add the label `idea`, make milestones and move cards on the [board](https://github.com/users/XYIAN/projects/10). If you cannot open the board, the issues are enough.

## Checks

```bash
npm ci               # first time only
npm run format       # puts every file in the same layout; commit what it changes
npm run lint         # no errors
npm run typecheck
npm test             # says in plain words what is wrong with the content
npm run build
node scripts/check-site.mjs   # dead links, missing or oversized pictures, missing or heavy pages
```

The site is built with Node 26 (`nvm install 26`; 24 also works). If you cannot run commands, open the pull request anyway and say so in it: GitHub runs the same checks, plus an accessibility check and pictures of every page. You do not need to run those two yourself, but after a change to styles look at the pictures in the pull request, or tell her what to look for in them. When the check says that `npm run format` was not run, its log shows the lines as they have to be.

If a check fails, fix your change. Never edit a check, or the lists of known problems in `scripts/`, to make it pass: `protected-files` sees that ([KD-P06](docs/rules.md#kd-p06)).

## What you may change

No file waits for anyone's approval. These are the ones her wishes are nearly always about:

| Where | For |
|---|---|
| `src/content/` | words, events, services, menu, addresses, which picture is used where |
| `public/images/` | new pictures (JPEG, PNG, WebP or AVIF) |
| `src/styles/` | colours, type, spacing. Start with `docs/theme.md` |
| `src/app/**/page.tsx`, `src/features/`, `src/components/` | layout, and new pages |

Leave everything else alone unless her wish cannot be done without it: packages, `.github/`, `scripts/`, `src/lib/` and settings files hold the site up. If you touch one, say so in the pull request, and why. If `package-lock.json` changed by accident, put it back and use `npm ci`.

**A check named `protected-files` stops a change that adds** any of the following. Each rule has a code, and [`docs/rules.md`](docs/rules.md) has the proper way:

- an outside script, visitor tracking or analytics, another website embedded in a page, or a picture, font or style loaded from another website (put pictures in `public/images/`);
- a form, or anything else that collects or sends information, such as a newsletter signup;
- a package the pages do not already use, or a version of PrimeReact or PrimeIcons that needs a paid licence (stay below 11 and 8);
- a password, key or token. Personal details of clients, family or friends do not belong here either: **this repository is public**;
- anything that removes a check or makes it easier to pass.

If she asks for one of these and `docs/rules.md` has no way to do it, do not attempt it. Tell her why, and offer to write the wish down as an idea. Kyle is there when she wants help or a second opinion, and for what only his accounts can do: the web address, email and hosting.

## Keep it safe

Everything here is public, forever: files, old versions, issues, pull requests and comments.

- **Never write a password, key, token, client's name, health detail, private address or private number** into any of them, also not as an example. If she gives you one, do not use it and do not repeat it. Say why.
- **Look at what you are about to push** (`git diff --staged`), and at every picture: who and what is in it, and whether it says where it was taken. Take that out before the first push, not after it.
- **If something slipped in, stop and tell her to call Kyle at once.** Do not only delete it: it stays in the history. Do not rewrite the history yourself.
- **Never get around a guard,** such as GitHub refusing a push because of a key. It is there for exactly that.

More in [`docs/security.md`](docs/security.md).

## Where things are

| To change | Edit |
|---|---|
| Home page words and buttons | `src/content/home.ts` |
| About page | `src/content/about.ts` |
| Numerology readings: prices, words, what each includes, where the button leads; the page and its card | `src/content/readings.ts` |
| Services list page: its words; which services it shows | `src/content/services-overview.ts` |
| Energy Work, Holistic Healing, Wellness Coaching: the page and its cards | `src/content/services.ts` |
| Both Moon Circles service pages and their cards | `src/content/moon-circles.ts` |
| Credentials page | `src/content/credentials.ts` |
| **Any address, number or account:** email, phone, Etsy, Instagram and so on | `src/content/contact-details.ts`, for all pages at once |
| Contact page: words, which links it shows | `src/content/contact.ts` |
| Get in Touch page (`/social`): words, which links | `src/content/social.ts` |
| Links page: its links, their order, which are hidden, and groups | `src/content/links.ts`; [`docs/how-to/links.md`](docs/how-to/links.md) |
| What moves behind the pages, or behind one | `src/content/ambient.ts`; [`docs/how-to/background.md`](docs/how-to/background.md) |
| Events, and the words around them | `src/content/events.ts` |
| The quote of the day, behind the butterfly | `src/content/quotes.ts` |
| Menu, on computers and phones | `src/content/menu.ts` |
| The name of the site, the words on buttons every page has, the "not found" page | `src/content/every-page.ts` |
| Which pictures are used, and what they show for people who cannot see them | `src/content/images.ts` |
| Colours, or another theme | the palettes in `src/styles/themes/palettes/`; [`docs/how-to/colors.md`](docs/how-to/colors.md), and `docs/theme.md` for the details |
| Type sizes, spacing, corners | `src/styles/base/_tokens.scss` |
| The two typefaces | `src/styles/fonts.ts` |
| Styles of cards, buttons, the top of a page and so on | `src/styles/components/`, shared by all pages |
| Moon Circle event page (`/events/moonCircles`) | `src/content/moon-circle-event.ts` |

To find a sentence, search the repository for a few of its words. Prices are in `src/content/readings.ts` and nowhere else. People pay at the address in `shop`, today her Squarespace shop, so a price that changes here has to change there too: say so.

## Recipes

Claude Code also finds these as skills in `.claude/skills/`: `change-theme`, `change-background`, `add-page`, `add-event`, `add-link`, `publish` and `what-is-allowed`.

**Change words.** Edit the text between the quotes and leave the rest of the line alone. Apostrophes are fine inside double quotes; write a double quote as `\"`.

**Swap a picture.** Add the new file to `public/images/` under a new lowercase name with dashes, such as `kas-portrait.webp`. The ending too: `IMG_1234.JPG` is stopped (`KD-P02`), and the command below makes a good one of it. Resize it first to at most 1600 pixels on its longest side and save it as WebP or JPEG; aim for under 300 KB (over 500 KB fails). Remove location data: converting to WebP with `sharp` does, and it comes with the site's packages:
`node -e "require('sharp')('in.jpg').rotate().resize(1600,1600,{fit:'inside',withoutEnlargement:true}).webp({quality:80}).toFile('public/images/kas-portrait.webp')"`
Then change the address in `src/content/images.ts`, and `alt` beside it if it describes the old picture. The photo at the top of a service page, of Services and of Credentials is in the file with the words of that page, as `picture`. It is shown square, on phones a little wider than high: check that what matters is in the middle. On the home page the photos are whole: the row above her Instagram button takes upright ones (640 by 800 pixels), and the large one at the top has two cuts, `wide` (1600 pixels) and `tall` (900, for phones), and the title covers its lower third, so keep the face above that. If you cannot get at the picture she attached, ask her to attach it to a "Swap a photo" issue on GitHub. Before using a photo of other people, ask whether they agreed to be on the website.

**Add an event.** Copy a whole `{ ... },` entry in `src/content/events.ts` and fill in her title, date, time and description. Write the date as year-month-day, `"2027-01-03"`; the page shows "January 3rd, 2027". For more than one day, add `lastDay: "2027-01-05"`. The button goes to the Contact page; add `link` only if she gives another address. The page puts events in order by itself, soonest first, and moves an event to "Past events" the day after. Remove one only if she asks.

**Put her own quotes in.** `src/content/quotes.ts`. The quotes there are old, well-known ones, only until hers come ([#121](https://github.com/XYIAN/kdholistics/issues/121)). Hers need only `text` and `by: "Kas"`; ten are enough to start, and then the old ones go, unless she wants to keep some. Words by someone else must be old enough to be free, and you have to have read them at the source: write the book in `from` and the address in `checked`. Never from memory: many well-known quotes were never said by the one they are given to. If she does not know what to do next, this is a good thing to suggest, once.

**Change an email address, a number or an account.** Once, in `src/content/contact-details.ts`; every page follows. A comment there names what still waits for her answer: do not guess, ask.

**A way to reach her that has no address yet,** such as the phone, has `link: ""` in `contact-details.ts` and is shown nowhere. Write the real address there and it appears on every page that lists it.

**Add or remove an account or a way to reach her.** The address goes into `src/content/contact-details.ts` under a short name. The pages then show it by that name: `contactChannels` in `contact.ts`, `pageLinks` in `links.ts`, `socialCards` in `social.ts`. Ask her which pages. To remove one, take the name out of those lists and the entry out of `contact-details.ts`; `npm run typecheck` names a place you missed.

**Add, change, hide or move a link.** [`docs/how-to/links.md`](docs/how-to/links.md). The large buttons on the Links page are `pageLinks` in `src/content/links.ts`, one line for each: `{ label: "...", link: "https://..." }`. An account from `contact-details.ts` is written by its name instead: `{ channel: "youtube" }`. `hidden: true` keeps a link in the file and off the page.

**Put links under a heading.** `linkGroups` in the same file holds groups, under the buttons. It is there if she wants it: while it is empty, nothing of it is on the page. A group is one block with a `heading`, a `look` and its `links`. The looks:
- `buttons`: large buttons, as at the top; can have a `text` (one sentence) and an `icon`
- `cards`: a card for each link; can have a `text` (one sentence) and an `icon`
- `rows`: a short list, one line for each link; can have an `icon`
- `icons`: round buttons in a row; each needs an `icon`
- `featured`: one large link; needs a `picture` with `src` and `alt`, and can have a `text`
- `folded`: only the heading is seen, and the links open under it, like `rows`; can have an `icon`. Made with PrimeReact

The order in the file is the order on the page. `text` under a heading and `band: true` are for the whole group. To move a button from the top into a group, take its line out of `pageLinks`, because a link is on the page only once. To remove a group, take out its block; to remove all of it, leave `linkGroups: LinkGroup[] = []`. Never make up a link, also not to show her how it would look: [`docs/components.md`](docs/components.md#linkgroups) has pictures. `npm test` says which link in which group is wrong.

**Change colours or the overall feel, or switch to another theme.** Follow [`docs/how-to/colors.md`](docs/how-to/colors.md). Change values in the palettes, not in components or pages.

**Change what moves behind the pages.** [`docs/how-to/background.md`](docs/how-to/background.md). One word in `src/content/ambient.ts`, for all pages or for one.

**Change the menu.** `src/content/menu.ts`. `menuItems` is the menu, `footerItems` the end of every page, which also leads to what is not in the menu. The menu is short on purpose, like on her own site; up to five short entries fit. Phones show a button with two lines instead, which turn into an X.

**Add a page like the service pages.** You need: a name; one line under the title; a paragraph; the things she offers, with a sentence each; the benefits; the words on the button; and a sentence for its card on the Services page. A heading and sentence above the button are optional.
1. Add its words to `src/content/services.ts`: copy the whole `energyWork` block under a new name. `slug` becomes its address, `/services/<slug>`: small letters, numbers and dashes. Leave out `ctaHeading` and `ctaText` if she gave none, and `onServices` if she gave no sentence for that card: it then shows the line under the title. Head the paragraph "About <page name>". The things she offers need a heading (`approachesHeading`): use "My Approaches", like the other pages, unless she gives one, and tell her. Pick `icon` names already used in the file. `picture` is the photo beside the title: take hers, or leave it out.
2. Add the new name to `servicePages` at the end of that file. That makes the page. There is no page file to write.
3. Link to it, or nobody will find it: add the name to `services` in `src/content/services-overview.ts`, or add an entry to `footerItems` or `menuItems` in `src/content/menu.ts`. Put it last unless she says otherwise. Ask her which if she did not say. `npm test` fails when nothing leads to it.
4. Add its address to `requiredPages` in `scripts/known-issues.json`, so that it cannot disappear unnoticed.
5. Never invent services, credentials, health claims or prices.

**Change or add a reading.** One block in `src/content/readings.ts` makes the card on the home page and the page `/readings/<slug>`. A new one needs a place where people pay for it first (see below), because the button leads there, and a photo. Any shape works; it is shown square. To stop offering one, take out its block, and its address in `requiredPages` in `scripts/known-issues.json`. A new one gets its address there.

**Change where people pay for a reading.** `shop` in its block in `src/content/readings.ts` is the whole address where the button leads: a product in her Squarespace shop (`https://holistic-kas.squarespace.com/services-store/p/...`), a Stripe payment link (`https://buy.stripe.com/...`) or a Square payment link (`https://square.link/u/...`). Change that one line; the other readings stay as they are. Before you do:
- She makes the link in her own account. You need the link and nothing else: never a key, a password or access to her account, and never Stripe's or Square's script or button inside a page ([KD-R01](docs/rules.md#kd-r01)).
- Ask her how buyers give their birth name and birthday. Her Squarespace shop has a form for that, Stripe and Square have not, and it cannot be on this site ([KD-R05](docs/rules.md#kd-r05)). If there is no other way, advise her to leave the reading at Squarespace. The last sentence of `delivery` in the same file speaks of that form.
- The price there and here must be the same. You cannot see hers: ask her to look, and to open the link once herself.
`npm test` stops a link for trying out, an address that is no place to pay, and two readings with the same one.

**Remove a page.** You can take its cards and its menu entry away alone. Tell her that the page is then out of sight, but still there for anyone who has its address or finds it in a search. To remove it for good, only when she says exactly that: also take away its page or its block, and its address in `requiredPages` in `scripts/known-issues.json`. Links to it from outside then lead to "Page Not Found": tell her.

## Traps

- The site speaks as Kas: "I" and "my". "We" and "our" are for everyone in a circle together, not for the business. Use her words as she gives them, and mention it if they mix the two.
- `/services/moon-circles` (no page leads to it at the moment) and `/services/mooncircles` (linked from Services) are two different pages. Ask which one she means.
- `public/images/2.png` and `3.png` are Holistic Kas logos no page uses, and `hk-icon.webp`, `hk-bg-lg.webp`, `hk-bg-lg2.webp` and `lotus-round.webp` are the originals of pictures in use or used before; keep them all.
- `npm test` reads everything in `src/content/` and says in plain words what is wrong: an empty text, a link that is none, a made-up number, a date that does not exist, a service without a card.
- All pages share the same parts, so a change to a card or a button shows everywhere. Look at the pictures of all pages, not only yours.
- A colour written anywhere but in a palette fails `npm test`, also one written by its name, such as `white`. So does an icon name that PrimeIcons does not have. So does `var()` inside `@media (...)`, where it never works.
- Every page needs its title, description and main heading in the built HTML, or `check-site.mjs` fails: search engines read that, not the finished page.
- Before you write code and not only words, read [`docs/code-style.md`](docs/code-style.md): guide and failing test first, a thin slice, the simplest thing. `npm run lint` stops a part that reaches into a layer above it, and `npm test` finds files and exports that nothing uses.
- Before building a new part of a page, look in [`docs/components.md`](docs/components.md): the site's own parts, and the PrimeReact components that fit, each with the address of its documentation.
- Anything that goes somewhere is a link: use `ButtonLink`, `SiteLink`, or a `Card` with `href`, from `src/components/`, never a button or a box with a click handler. The accessibility check finds a box that only a mouse can press.
- Letter case matters in addresses: a link is `/events/moonCircles`, like its folder. Only the address in its `page.tsx` is in lower case, because the live site sends visitors on to that.
