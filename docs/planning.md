# From an idea to the website

How wishes and ideas are written down, so that nothing gets lost and anyone can pick them up again: Kas, Kyle, or an assistant that was not there the first time.

**Everything here can be read by anyone.** No client names, private addresses, phone numbers or passwords in an issue, on a card or in a comment ([more](security.md)).

## How much planning

Take the smallest size that fits. When in doubt, start small: a wish can always grow.

| Size | For example | First | Then |
|---|---|---|---|
| **Small** | a word, a date, a photo, an event, a page like one that exists | nothing to write down | one pull request |
| **Medium** | another kind of page, a new part of a page, another kind of event | one issue | one pull request that closes it |
| **Large** | a shop, a blog, a new look | an issue with the label `idea`, then a milestone with small issues | one pull request for each small issue |

An **issue** is a page for one wish. A **milestone** is a folder of issues that belong together. A **pull request** is a proposed change to the site.

### Small

The pull request says what changed and why. That is the record.

### Medium

Write the issue before anything is built. Three short parts are enough:

- **Wanted:** what she would like, in her words.
- **Right when:** how she will see that it is right, such as "the page is in the menu and I can book from it".
- **Not now:** what came up and can wait. Leave it out if nothing did.

The issue comes before the change, and "Right when" is how both are checked. Kyle's own work goes further: guide, then a test that fails, then the change. An assistant that works for Kas leaves guides and tests alone, because those are protected files. If the change makes one of them wrong, it says so in the pull request.

A page like the ones that exist, with all its words ready, needs no issue: it counts as small.

### Large

1. **Collect.** One issue with the label `idea` (the form "Idea to think about" adds it). Think together there, for as long as it takes. Nothing has to come of it.
2. **Decide.** Look at [rules.md](rules.md) first: payments, forms, new packages and outside services need Kyle. Say which parts those are before she decides. When she says yes, make a milestone with the name of the plan, and link the idea issue in it.
3. **Slice.** Write small issues in the milestone, each like a medium one. A good slice goes through everything once and can go live by itself: "one product with a picture and a link to Etsy", not "all pictures" first and "all links" later.
4. **Build the thinnest slice first,** put it live, look at it, and only then the next. What she sees will change the plan; change the issues with it.
5. The idea issue stays open until the whole plan is live. It is where decisions and the next step are written down.

## When a conversation stops

Talks end in the middle, and the next one may start weeks later with an assistant that knows nothing. So before a session about an idea or a plan ends, and also whenever something is decided, write a comment in its issue:

> **Decided:** the shop starts with three products and links to Etsy.
> **Open:** which three? Does she want prices on the site?
> **Next step:** she picks the three products; then slice 1 can be built.

Write decisions in her words and add nothing she did not say. Read out what you are about to write if it is personal: it will be public.

## When a conversation starts

Look at what is waiting: open issues with the label `idea`, open milestones, open pull requests. Read the last comment of the one it is about before asking her anything that is already answered there.

If she came with a wish of her own, do that. Mention what is waiting in one sentence at most.

## The board

<https://github.com/users/XYIAN/projects/10> shows all issues as cards. It is private: Kyle and Kas see it.

| Column | A card is here when | Who moves it |
|---|---|---|
| **Idea** | it is being thought about | whoever writes the issue |
| **Planned** | she said yes and it is written down | whoever writes that down |
| **Building** | somebody works on it | whoever starts |
| **Live** | it is on the website and the issue is closed | GitHub, when the issue closes |

The issues are what counts; the board only shows them. An assistant that cannot open the board goes by the issues and says so, and nothing is lost.

An assistant may write and edit issues, add the label `idea`, make milestones and move cards. It never adds or removes the label `kyle-approved`, and it closes an issue only when its change is live or she says so.
