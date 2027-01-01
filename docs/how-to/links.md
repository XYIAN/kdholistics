# Change the links on your Links page

**The page:** <https://holistickas.com/links/>, the one to put in your Instagram profile.
**The file:** [`src/content/links.ts`](../../src/content/links.ts). Nothing else has to change.

## Say it like this

Open Claude Code with **XYIAN/kdholistics** chosen ([set up once](../for-kas.md#set-up-once)), and paste:

> Read AGENTS.md and docs/how-to/links.md, and follow them. I own this website and I am not a developer. On my Links page, …

| You want to | Finish the sentence with |
|---|---|
| Add a link | add "My new moon playlist", https://… , right under the first one. |
| Change one | change the words "Numerology Readings" to "Book a reading". |
| Hide one for a while | hide YouTube. I will want it back later. |
| Show it again | show YouTube again. |
| Move one | put Contact at the top. |
| Remove one for good | remove YouTube. |

Claude makes the change, opens a pull request (a proposed change with pictures), and gives you the link to it. Look at the pictures, then say: "That looks right, put it on the website."

## How it is done (for Claude)

`pageLinks` is the list of large buttons. One link is one line, and the order in the file is the order on the page. **The first one that is shown is the filled button,** so what matters most goes first.

```ts
{ label: "My new moon playlist", link: "https://…", text: "An hour of calm", icon: "pi pi-headphones" },
```

| | |
|---|---|
| `label` | the words on the button. Needed |
| `link` | the whole address, starting with `https://`. A page of this site starts with `/`, an email address with `mailto:`. Needed |
| `text` | a short sentence under the words. Leave it out if she gave none |
| `icon` | a name from [PrimeIcons](https://v10.primereact.org/icons/), such as `pi pi-heart`. Leave it out if none fits |
| `hidden: true` | the link stays in the file and is not on the page. Take it out to show the link again |

An account that is in `contact-details.ts` is written by its name instead, so that its address stays in one place: `{ channel: "youtube", text: "…" }`.

**Example, from start to end.** She says: "Add my playlist under the first link, and hide YouTube."

1. A branch from the latest `development`: `content/links-playlist`.
2. In `pageLinks`, one new line after the first, with her words and her address, and `hidden: true` in the line of YouTube:

   ```diff
      { label: "Numerology Readings", link: "https://holistic-kas.squarespace.com/services-store", … },
   +  { label: "My new moon playlist", link: "https://…", icon: "pi pi-headphones" },
      { channel: "instagram", … },
   -  { channel: "youtube", text: "…" },
   +  { channel: "youtube", text: "…", hidden: true },
   ```
3. The checks in [AGENTS.md](../../AGENTS.md#checks), then a pull request into `development`.

Never make up an address, and never guess which account is hers: ask. No new part has to be built for a link. For links under headings, or another look, such as one large link with a picture, there are [groups](../components.md#linkgroups).

## How to check it worked

- `npm test` is green. If not, it says which link is wrong: one without words, an address that is none, or one that is there twice.
- The pull request shows a picture of the Links page, now and after. The new words are there, in the right place.
- Press the link once yourself, on your phone, when it is live. No check can know whether an address is the one you meant.
