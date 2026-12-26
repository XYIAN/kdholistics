# How Kas and Kyle work on this site together

Kas decides how the site looks and what it says. Kyle hosts it and keeps the code sound. She works through an AI assistant, never needs to see code, and puts her own changes live. He is asked only when a change touches how the site is built, checked or hosted. This page is the design and the reasons. Her guide is [for-kas.md](for-kas.md); the assistants' rules are [`AGENTS.md`](../AGENTS.md).

Product facts were checked against the vendors' documentation on 2026-12-23. They change often.

## The path of a change

1. Kas asks her assistant, or fills in an issue form.
2. The assistant works on a branch and opens a pull request.
3. GitHub checks it: build, lint, types, tests, links, pictures, accessibility, protected files.
4. A comment on the pull request shows each page that looks different, now and after, on computer, tablet and phone.
5. Kas looks at the pictures and presses **Merge pull request** when every check is green, or has told her assistant to let this one go live by itself (GitHub's auto-merge). If the change touches a protected file, GitHub asks for Kyle's approval first.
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
| A change goes live by accident | `main` accepts only pull requests with green checks (the ruleset below), assistants may only switch on auto-merge, only for their own pull request and only when Kas said so, and a change that is live can be undone with **Revert** |
| The site breaks | `verify`: lint, types, build, tests, dead links, missing pictures, missing pages |
| A huge photo slows the site | `verify` fails any new picture over 500 KB |
| Text becomes hard to read | a contrast test on the theme colours in `verify`, and `accessibility`, which opens every page and fails on any kind of problem not listed in [`known-a11y.json`](../scripts/known-a11y.json) |
| The assistant changes packages, checks, settings or its own rules | GitHub asks for Kyle's approval, because these files are his in `CODEOWNERS`, and `protected-files` fails until he adds the `kyle-approved` label |
| A password, a key or a private detail gets into the public repository | GitHub refuses keys it knows, `protected-files` looks for more, `verify` finds pictures that say where they were taken. What nothing can catch is in [security.md](security.md) |
| It adds tracking, an outside script, a form or a key | the same check reads the added lines |
| It rewrites more than she asked | pictures of every changed page, the pull request template, and Kas herself |
| Words that are not true: a date, a price, a health claim | nothing but Kas. Her guide and `AGENTS.md` both ask her to read them again |

### What an assistant may touch

Open: `src/content`, `src/constants`, `src/styles`, page files, `src/features`, `src/components`, and pictures in `public/images`. Everything else is protected, including any new kind of file, because the list says what is open rather than what is closed. The list itself is [`scripts/protected-paths.mjs`](../scripts/protected-paths.mjs); `AGENTS.md` and `CODEOWNERS` repeat it.

Page files are open because "add a page" and "move this above that" need them. Nobody reads that code before it is live; the checks and the pictures are what stands in between. That is the price of not having to wait for Kyle, and he chose it on 2026-12-26.

### How `protected-files` works

It runs from `main` ([`pr-helper.yml`](../.github/workflows/pr-helper.yml), started by `workflow_run`), so a pull request that edits the check is still judged by the old one. It only reads the list of changed files and never runs the pull request's code. `pull_request_target` would have been the usual choice, but GitHub now [blocks it by default](https://github.blog/changelog/2026-09-17-workflow-execution-protections-in-github-actions-generally-available/) on public repositories.

When it fails, it says which rule stopped the change, with a code such as `KD-R03`, in the check itself and in one comment on the pull request. Each code leads to its section in [rules.md](rules.md): why the rule exists and the proper way to do the same thing. A test keeps the codes and the sections alike.

The label counts only if the repository's owner added it, and only for what was there at that moment: after another push it has to be removed and added again. This also applies to Dependabot's and Kyle's own pull requests.

```bash
gh pr edit <number> --repo XYIAN/kdholistics --add-label kyle-approved
```

**Its limit.** It is made to stop an assistant that wanders, not someone who sets out to cheat: a person with write access could write a workflow that reports a false result. What protects against that is GitHub itself: workflows, scripts and settings belong to Kyle in `CODEOWNERS`, and the ruleset asks for his approval on every file that does. Text that looks risky in an *open* file, such as a form or an outside script, is caught by `protected-files` alone.

## Settings

What is set on GitHub, and why. A change to the ruleset goes in at the same moment as the text that describes it, so that Kas is never told to press a button that refuses.

1. **The label** `kyle-approved`.
2. **A ruleset on `main`**, a copy of which is in [`.github/rulesets/main.json`](../.github/rulesets/main.json) (Settings, Rules, Rulesets):
   - changes only through a pull request, with **no approval in general** (required approvals: 0) but **a code owner's approval** for files that have one, withdrawn when something new is pushed. [`CODEOWNERS`](../.github/CODEOWNERS) gives everything to Kyle and then leaves the open files without an owner. ([rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets), [code owners](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners));
   - `verify`, `accessibility` and `protected-files` must pass, reported by GitHub Actions;
   - no force pushes, no deleting `main`;
   - **bypass: repository admins, for pull requests only.** Kyle needs this because GitHub does not let anyone approve their own pull request. He still has to open one.
3. **Kas is a collaborator.** On a repository owned by a personal account there is [only one level](https://docs.github.com/en/account-and-profile/reference/permission-levels-for-a-personal-account-repository): she can push branches, use labels and merge what the ruleset allows. The ruleset is what makes that safe. For her own changes that is all it takes. When Kyle approves one with protected files, she can merge it too, so his approval means "this may go live".
   - *Finer roles* (Triage, for example) exist only if the repository moves to an organization. That would also mean reconnecting Netlify, and an assistant needs to push branches anyway. Not worth it now.
   - *No access at all* also works, through a fork, but adds steps she would have to understand.
4. **Auto-merge is allowed** (Settings, General). Kas can let a change go live by itself when `verify`, `accessibility` and `protected-files` have passed and, for Kyle's files, he has approved. It does not wait for the pictures: `screenshots` is not a required check, so she may not have seen them. Kyle chose this on 2026-12-26.

Rulesets work on public repositories with a free account ([documentation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)).

## Seeing a change before it is live

**Pictures, now, for free.** CI builds the site twice, as it is and with the change, takes a picture of every page at computer, tablet and phone width, and compares them. `pr-helper.yml` puts the pairs that differ in a comment. GitHub Actions is free for public repositories, and Netlify is not involved: it is set to build only `main`. The pictures are stored on branches named `pr-pictures/<number>`, which can be deleted at any time.

What pictures cannot show: movement, menus opening, the booking calendar working, and how it feels to scroll.

**A real preview, if Kyle turns it on.** Netlify can publish a copy of each pull request at its own address, which anyone with the address can open. What it costs depends on the plan:

- *Older plans, counted in build minutes:* every push to every pull request is a build, Dependabot's included, and all sites of the account share the monthly minutes. A production build of this site takes well under a minute (16 seconds on 2026-12-15), so a change pushed three times costs about 3 minutes at the most.
- *Newer plans, counted in credits:* a preview deploy costs nothing, visits to it cost a little, and a production deploy costs 15 credits ([credits](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/how-credits-work)). Moving to such a plan [cannot be undone](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans).
- Previews are switched per site (Project configuration, Developer settings, Continuous deployment, Branches and deploy contexts), so other sites can stay off.

Recommendation: start with pictures. Turn previews on for this site alone if she finds herself putting things live that she could not judge.

## Design freedom

"Make it warmer" should be three changed lines. So:

- every theme is one short list of twelve colours in `src/styles/themes/palettes/`, and sizes and spaces have names in `src/styles/base/_tokens.scss`; nothing else names a colour;
- the typefaces are in `src/styles/fonts.ts`, the site's pictures in `src/content/images.ts` and the menu in `src/content/menu.ts`;
- [theme.md](theme.md) translates feelings into names, and tests keep text readable whatever is chosen.

## Looking at one of her changes

Not needed for it to go live. Worth doing now and then, before or after, and always when GitHub asks for Kyle:

1. Look at the pictures. Do they show what she asked for, and nothing else?
2. Read the changed files. Words and theme values take a minute; look longer at page files.
3. Check that new claims about health, credentials or prices are hers, not the assistant's.
4. If `protected-files` failed, decide whether that part belongs in the change at all before adding the label.
5. For a new page, add its address to `requiredPages` in `scripts/known-issues.json`, so it cannot disappear unnoticed.
6. Each merge is one production build. If they become many, ask her to put small wishes together.

To undo something that is live, press **Revert** on its pull request and merge that, or publish an earlier deploy again in Netlify, which needs no build.
