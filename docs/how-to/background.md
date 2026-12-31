# Change what lies behind the pages

Behind the words of every page there is a quiet layer of light. You can choose another one, for the whole site or for one page, or none.

| Name | What it is | Good for |
|---|---|---|
| `light` | slow, warm light with a few specks in it | every page. It is what all pages have unless something else is said |
| `mist` | two wide, soft bands that pass each other | pages with few words |
| `stars` | small points of light in two depths, drifting slowly | the Links page, moon circles |
| `still` | the warm light, standing still | long texts |
| `none` | only the color of the page | when it should be as plain as paper |

## Say it like this

> Read AGENTS.md and docs/how-to/background.md, and follow them. I own this website and I am not a developer. …

| You want | Finish the sentence with |
|---|---|
| Another one on one page | Put the stars behind my About page. |
| Another one everywhere | Use the mist on every page. |
| Less of it | Make the light behind the pages weaker. |
| None | Take the background off the Contact page. |

## How it is done (for Claude)

**The file:** [`src/content/ambient.ts`](../../src/content/ambient.ts). `everyPage` is the layer of the whole site, and `onePage` holds the pages that have one of their own.

**Example.** She says: "Put the stars behind my About page."

```ts
export const onePage: Record<string, AmbientLayer> = {
  "/links": "stars",
  "/about": "stars",
};
```

An address starts with `/`, as in the browser after `holistickas.com`. To go back to the usual one, take the line out.

**Stronger or weaker:** `--ambient-light` and `--ambient-specks` in `src/styles/base/_tokens.scss`, for all layers at once. `npm test` works out whether every text can still be read where the light is strongest, and says so if not.

## Calm on phones, and still for those who ask

This is built in, so there is nothing to do for it:

- Everything is slow, faint and behind the words, and takes no clicks.
- It is drawn by the stylesheet. There is no picture and no video to load, and only places change, never sizes or colors, which phones do with little effort.
- It stands still for everyone whose phone or computer asks for less motion, and for whoever presses "Stop all motion" at the end of a page.

**A new layer** is a design change, not a word in a list. Its rules are at the top of [`_ambient.scss`](../../src/styles/components/_ambient.scss): only `transform` moves, and its light is never stronger than the two values above, or `npm test` stops it. One layer on a page is enough.

## How to check it worked

- `npm test` is green. It stops a page that does not exist and a name that is not in the table.
- Open the page and look for ten seconds. If you notice the background before the words, it is too much: take `still`, or make it weaker.
- Press "Stop all motion" at the end of the page: nothing moves any more, and the words are where they were.
- The pictures in the pull request are taken with everything standing still, so movement is not in them. Ask Claude for a short look at the page if you want to see it first.
