# How the code is written

For whoever changes more than words: an assistant, or Kyle. The site is small and should stay easy to read a year from now. When two of these rules pull in different directions, the simpler code wins.

## In which order

**Guide, check, code.** This is for a change to how something works. Words, pictures, events and colors need none of it: the checks that exist cover them ([AGENTS.md](../AGENTS.md)).

Say in the issue or the guide what will be true. Write a test that fails because it is not true yet, and look at the reason it gives. Then write the code that makes it pass. One commit for each, in that order.

**One thin slice first.** Take the smallest piece that a visitor would notice and build it all the way through: the content, the check, the page, the guide. Look at it. Then widen it.

A test that was written after the code is still worth having. Break the code once to see it fail, and say in the pull request that it came afterwards.

## Five habits

### Pure where it can be

A function that decides something gets everything it needs as an argument and gives back an answer. It does not look at the clock, the page or the browser's storage. Then a test needs one line.

`sortEvents(events, now)` in `src/lib/events.ts` never asks what day it is. The page asks once and passes it in, so a test can pretend that it is any day.

### One job for each part

A part you cannot describe without "and" is two parts. `EventLists` shows events; `sortEvents` decides which are over; `dayInWords` writes the date.

### Each layer knows only what is below it

| Layer | Holds | May use |
|---|---|---|
| `src/content/` | words, addresses, dates | other content |
| `src/lib/` | decisions, without layout | content |
| `src/components/` | parts that several pages share | `lib`, content |
| `src/features/` | the layout of one page | all of the above, never another page's folder |
| `src/app/` | the address of a page | all of the above |

So a sentence can change without touching a layout, and a layout without touching a sentence.

### Tell a part what to show

A shared part gets its words from the page that uses it: `<Section heading={...}>`, not a section that knows about the Contact page. Exceptions are the parts that are on every page and always say the same: the header, the menu, the footer, and the buttons in them.

### The simplest thing that works

- No setting, option or helper for a need that nobody has yet. Write it plainly once; share it when the second place needs it.
- Look at what is there first: [components.md](components.md), then `src/lib/`.
- Every part in `src/components/` has an entry in [components.md](components.md): what it is for, all its options, an example, and what Kas can change. It comes with the part, in the same pull request, and `npm test` looks for it.
- What nothing uses any more goes. Git remembers it.
- A comment says why, not what.

### Nobody lays out code by hand

`npm run format` runs [Prettier](https://prettier.io/) over the whole repository: lines of up to 120 characters, everything else as Prettier comes. The check in a pull request fails when it was not run. What is left out is in [`.prettierignore`](../.prettierignore), with the reason; the guides are, so write those as they are.

`// prettier-ignore` is only for the lists of rules, where each rule has to stay on one line: `protected-files` compares the lines, and would take a rule that was wrapped for one that was changed.

## When something goes wrong

**While building,** a check says which file, which entry, and what to do: `src/content/events.ts: "New Year Circle" has the date "2027-13-01". Write it as year-month-day, like "2027-01-03".` A message that only says what is wrong is not finished.

**In a visitor's browser,** the page helps itself and tells the visitor what they can do. A page that breaks says so and offers to try again (`src/app/error.tsx`).

**To find out why,** there is `log` in `src/lib/log.ts`. It is silent for visitors. Whoever looks for a fault switches it on in their own browser, types this in its console and loads the page again:

```js
localStorage.setItem("site-log", "on")
```

For example `log("page broke", { path: "/about/" })`. The events and their details are a fixed list in that file: numbers, yes or no, and the address of the page, so nothing a visitor typed ends up in it by accident. It stays in that browser. Nothing on this site reports to anyone.

## Who checks what

| Rule | Checked by |
|---|---|
| The same layout in every file | `npm run format` does it, `npm run format:check` looks |
| Layers, no two files that need each other, no `console` outside `log.ts` | `npm run lint` |
| Pictures have a description, and nothing needs a mouse | `npm run lint` finds most of it, the accessibility check in a browser the rest |
| A list may be empty, and a value may be missing | `npm run typecheck` |
| No file, style or package that no page needs; most exports that nothing uses | `npm test` |
| Dates, addresses and words are complete | `npm test` |
| Links, pictures and weight of the finished pages | `node scripts/check-site.mjs` |
| Pure functions, one job for each part, the simplest thing, order of commits | reading |
