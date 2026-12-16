# How to change the website

For the owner of Holistic Kas. You do not need to know how to code. You ask an AI assistant (Claude or ChatGPT) to make the change, it prepares it, and the change goes live only after it has been checked and approved.

## The short version

1. Open the project with your AI assistant (it reads `AGENTS.md` by itself and knows the rules).
2. Say what you want changed, in plain words (examples below).
3. The assistant makes the change on its own copy of the site, checks that nothing broke, and opens a **pull request** on GitHub. That is a proposal: nothing is live yet.
4. Look at the pictures the assistant attaches (and the screenshots the automatic checks produce). If it looks right, the maintainer approves it and it goes live a few minutes later.
5. If it is wrong, say what is wrong and the assistant fixes the proposal. Nothing live is harmed.

Nothing you ask for can change the live site on its own. Only approving the proposal does.

## Good things to say

- "On the Energy Work page, change the first paragraph to: *your new words*."
- "Add 'Sound Bath Practitioner' to the Certifications list on the Credentials page."
- "Add an event: Full Moon Circle, January 3rd 2027, 7:00 to 9:30 PM PST, with this description: ..."
- "The Instagram link is wrong, it should be instagram.com/..."
- "Make the buttons a little darker brown."
- "Replace the picture at the top of the About page with this one." (attach the image)

Give the exact words you want, copied from where you wrote them. If you say "make it sound better" the assistant will guess, and it is your wording, so it is safer to write it yourself.

## Where things live (for the assistant, and for you if you are curious)

| What you want to change | File |
|---|---|
| Home page words | `src/content/home.ts` |
| About page | `src/content/about.ts` |
| Services list page | `src/content/services-overview.ts` |
| Energy Work, Holistic Healing, Wellness Coaching pages | `src/content/services.ts` |
| Moon Circles service page | `src/content/moon-circles.ts` |
| Credentials page | `src/content/credentials.ts` |
| Contact page, phone and email cards, booking calendar link | `src/content/contact.ts` |
| Get in Touch page | `src/content/social.ts` |
| Links page heading | `src/content/links.ts` |
| Social media links (Links page) | `src/constants/socialLinks.ts` |
| Events | `src/constants/events.ts` |
| Menu | `src/constants/MAIN_MENU.ts` |
| Colours | top of `src/styles/theme.scss` |
| Pictures | `public/images/` |

If a file in this list does not exist yet, that page's words are still written inside its page file; see `AGENTS.md`.

## Recipes

### Change some words
Find the sentence in `src/content/` (search for a few of its words), change the words between the quotes, leave the quotes, commas and everything else as they are. A word with an apostrophe is fine inside double quotes ("Kas's"). To put a double quote inside, write `\"`.

### Add or remove an item in a list
Lists such as certifications, benefits or contact cards are a series of lines or `{ ... }` blocks. Copy one line or block, paste it under itself, change the words. To remove one, delete the whole line or block. Keep the commas.

### Add an event
Copy an entry in `src/constants/events.ts`, give it the next number as `id`, a new unique `eventId`, and fill in the title, date, time and description. Remove events that have passed: the list is shown under "Upcoming Events" exactly as it is.

### Change a link
Links are the `link:` or `url:` lines in the files above. Replace only the address between the quotes. Email links start with `mailto:`, phone links with `tel:`.

### Change the booking calendar
The Calendly address is `calendlyUrl` in `src/content/contact.ts`.

### Change a colour
The brand colours are at the top of `src/styles/theme.scss`, as `--color-primary-main`, `--color-primary-dark`, and so on, plus the lavender `--color-accent` family. Change the value (for example `#d4a373`) and the whole site follows. A few colours are written directly in `src/features/about/AboutPage.tsx` and in the social link colours in `src/constants/socialLinks.ts`.

### Change a picture
Put the new file in `public/images/` and change its name in the code that uses it (search for the old file name). Keep pictures small: JPEG or WebP, resized to the size they are shown at, under about 300 KB. The automatic checks fail on a larger new picture. Photos straight from a phone are far too big; ask the assistant to resize it.

## What the automatic checks do

When a proposal is opened, GitHub runs the same checks on it every time:

- the code is checked and the whole site is built, the way it would be for the live site;
- links and pictures are checked: a link to a page that does not exist, or a picture with a wrong file name, is flagged;
- pictures of every page are saved on the check's page ("page-screenshots") so you can look at the result before approving.

A red cross means something is wrong and the proposal should not be approved; give the assistant the error text and it will fix it.

## Please ask the maintainer first

New pages, a signup form or any form that collects information, anything about payments, the web address (domain), hosting, GitHub settings, or updating the software the site is built with. The assistant is told to stop and ask you or the maintainer in these cases.

## Known gaps in the site's text (not yet decided)

These exist today and have not been changed, because they are your words and your decision:

- the phone number on the Contact page looks like a placeholder (`+1234567890`);
- the events list only contains 2024 events;
- two pages exist for Moon Circles (`/services/moon-circles` and `/services/mooncircles`);
- Energy Work shows "body&apos;s" literally instead of "body's";
- no page has a title in the browser tab.
