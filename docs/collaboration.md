# How Kas and Kyle work on this site together

Kas decides how the site looks and what it says. Kyle hosts it and keeps the code sound. She works through an AI assistant and never needs to see code; he looks at a small, already-checked proposal and says yes. This page is the design and the reasons. Her guide is [for-kas.md](for-kas.md); the assistants' rules are [`AGENTS.md`](../AGENTS.md).

Product facts were checked against the vendors' documentation on 2026-12-23. They change often.

## The path of a change

1. Kas asks her assistant, or fills in an issue form.
2. The assistant works on a branch and opens a pull request.
3. GitHub checks it: build, lint, types, tests, links, pictures, accessibility, protected files.
4. A comment on the pull request shows each page that looks different, now and after, on computer, tablet and phone.
5. Kyle, or his Claude first and then Kyle, reviews and merges.
6. Netlify publishes `main`. This is the only step that costs a build.

## How she makes changes

| Option | What it can do today | Fit |
|---|---|---|
| **Claude Code on the web or the Code tab of the phone app** | Works on a copy of the repository, runs the checks, pushes a branch; she presses **Create PR**. Reads `CLAUDE.md`. Needs a paid plan (Pro or higher). ([quickstart](https://code.claude.com/docs/en/web-quickstart), [mobile](https://code.claude.com/docs/en/mobile)) | **Main path** |
| **Issue form, then Kyle's Claude makes the change** | Needs only a GitHub account. She can drag in photos and work from a phone. Someone on Kyle's side has to pick it up. | **Fallback** |
| ChatGPT's Codex in the cloud | Opens pull requests and reads `AGENTS.md`; Plus and higher, not Free or Go. ([plans](https://help.openai.com/en/articles/11369540-codex), [cloud](https://learn.chatgpt.com/docs/cloud)) Kyle would probably have to install its GitHub app first. | Good second assistant, if she prefers it |
| Ordinary Claude or ChatGPT chat with GitHub connected | Both built-in connections only **read**. ([Claude](https://claude.com/docs/connectors/github), [ChatGPT](https://help.openai.com/en/articles/11145903-connecting-github-to-chatgpt)) | Fine for writing words, not for changing the site |
| Claude chat plus GitHub's own connector | Can write in principle, but nothing runs the site or its checks before she sees it, and setup is fiddly. | Not recommended |
| GitHub's web editor | Free, and offers a branch and pull request when saving. She would be editing code. | Last resort, for one word |

**Why Claude Code first.** It is the only option that needs nothing new from Kyle: the Claude GitHub app already reports on this repository's commits. It can also run the same checks as GitHub before she sees anything. **Why the form second.** It keeps working when a subscription ends, a connection breaks or a product changes.

Not settled by the documentation, so try it together the first time: whether a photo attached in a Claude Code web session can be saved into the repository (the guide has a way round through the photo form), and exactly what a collaborator sees when connecting a repository owned by someone else.

## Guard rails

| Risk | What stops it |
|---|---|
| A change goes live by accident | `main` accepts only pull requests with Kyle's approval (the ruleset below) |
| The site breaks | `verify`: lint, types, build, tests, dead links, missing pictures, missing pages |
| A huge photo slows the site | `verify` fails any new picture over 500 KB |
| Text becomes hard to read | a contrast test on the theme colours in `verify`, and `accessibility`, which opens every page and fails on any kind of problem not listed in [`known-a11y.json`](../scripts/known-a11y.json) |
| The assistant changes packages, checks, settings or its own rules | `protected-files` fails until Kyle adds the `kyle-approved` label |
| It adds tracking, an outside script, a form or a key | the same check reads the added lines |
| It rewrites more than she asked | pictures of every changed page, the pull request template, and review |

### What an assistant may touch

Open: `src/content`, `src/constants`, `src/styles`, page files, `src/features`, `src/components`, and pictures in `public/images`. Everything else is protected, including any new kind of file, because the list says what is open rather than what is closed. The list itself is [`scripts/protected-paths.mjs`](../scripts/protected-paths.mjs); `AGENTS.md` and `CODEOWNERS` repeat it.

Page files are open because "add a page" and "move this above that" need them. They are where review matters most.

### How `protected-files` works

It runs from `main` ([`pr-helper.yml`](../.github/workflows/pr-helper.yml), started by `workflow_run`), so a pull request that edits the check is still judged by the old one. It only reads the list of changed files and never runs the pull request's code. `pull_request_target` would have been the usual choice, but GitHub now [blocks it by default](https://github.blog/changelog/2026-09-17-workflow-execution-protections-in-github-actions-generally-available/) on public repositories.

The label counts only if the repository's owner added it, and only for what was there at that moment: after another push it has to be removed and added again. This also applies to Dependabot's and Kyle's own pull requests.

```bash
gh pr edit <number> --repo XYIAN/kdholistics --add-label kyle-approved
```

**Its limit.** It is made to stop an assistant that wanders, not someone who sets out to cheat: a person with write access could write a workflow that reports a false result. What protects against that is Kyle's approval, which nobody else can give.

## Settings for Kyle to approve

Nothing here has been changed. Do them in this order, **after** the pull request that adds these files is merged, because `protected-files` runs only from `main` and the ruleset would otherwise wait for it for ever.

1. **Create the label** `kyle-approved`.
2. **Add a ruleset on `main`**, ready to import from [`.github/rulesets/main.json`](../.github/rulesets/main.json) (Settings, Rules, Rulesets, New ruleset, Import):
   - changes only through a pull request, with **1 approval**, from a **code owner** (Kyle), withdrawn when something new is pushed;
   - `verify`, `accessibility` and `protected-files` must pass, reported by GitHub Actions;
   - no force pushes, no deleting `main`;
   - **bypass: repository admins, for pull requests only.** Kyle needs this because GitHub does not let anyone approve their own pull request. He still has to open one.
3. **Invite Kas as a collaborator.** On a repository owned by a personal account there is [only one level](https://docs.github.com/en/account-and-profile/reference/permission-levels-for-a-personal-account-repository): she can push branches, use labels and merge what the ruleset allows. The ruleset is what makes that safe, so it comes first. After Kyle approves, she or her assistant could press Merge; approving therefore means "this may go live".
   - *Finer roles* (Triage, for example) exist only if the repository moves to an organization. That would also mean reconnecting Netlify, and an assistant needs to push branches anyway. Not worth it now.
   - *No access at all* also works, through a fork, but adds steps she would have to understand.

Rulesets work on public repositories with a free account ([documentation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)).

## Seeing a change before it is live

**Pictures, now, for free.** CI builds the site twice, as it is and with the change, takes a picture of every page at computer, tablet and phone width, and compares them. `pr-helper.yml` puts the pairs that differ in a comment. GitHub Actions is free for public repositories, and Netlify is not involved: it is set to build only `main`. The pictures are stored on branches named `pr-pictures/<number>`, which can be deleted at any time.

What pictures cannot show: movement, menus opening, the booking calendar working, and how it feels to scroll.

**A real preview, if Kyle turns it on.** Netlify can publish a copy of each pull request at its own address, which anyone with the address can open. What it costs depends on the plan:

- *Older plans, counted in build minutes:* every push to every pull request is a build, Dependabot's included, and all sites of the account share the monthly minutes. A production build of this site takes well under a minute (16 seconds on 2026-12-15), so a change pushed three times costs about 3 minutes at the most.
- *Newer plans, counted in credits:* a preview deploy costs nothing, visits to it cost a little, and a production deploy costs 15 credits ([credits](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/how-credits-work)). Moving to such a plan [cannot be undone](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans).
- Previews are switched per site (Project configuration, Developer settings, Continuous deployment, Branches and deploy contexts), so other sites can stay off.

Recommendation: start with pictures. Turn previews on for this site alone if she finds herself approving things she could not judge.

## Design freedom

"Make it warmer" should be three changed lines. So:

- every theme is one short list of twelve colours in `src/styles/themes/palettes/`, and sizes and spaces have names in `src/styles/base/_tokens.scss`; nothing else names a colour;
- the typefaces are in `src/styles/fonts.ts`, the site's pictures in `src/content/images.ts` and the menu in `src/content/menu.ts`;
- [theme.md](theme.md) translates feelings into names, and tests keep text readable whatever is chosen.

## Reviewing one of her changes

1. Look at the pictures. Do they show what she asked for, and nothing else?
2. Read the changed files. Words and theme values take a minute; look longer at page files.
3. Check that new claims about health, credentials or prices are hers, not the assistant's.
4. If `protected-files` failed, decide whether that part belongs in the change at all before adding the label.
5. For a new page, add its address to `requiredPages` in `scripts/known-issues.json`, so it cannot disappear unnoticed.
6. Merge when it suits: each merge is one production build, so small changes can wait for each other.

To undo something that is live, press **Revert** on its pull request and merge that, or publish an earlier deploy again in Netlify, which needs no build.
