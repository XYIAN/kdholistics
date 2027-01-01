# Putting changes on the website

There are two versions of the site:

| Branch | What it is | Who sees it |
|---|---|---|
| `development` | the next version. Every change goes in here first | whoever looks for it: in pictures, or on their own computer |
| `production` | the website | everybody, at <https://holistickas.com> |

Netlify publishes `production` and nothing else. So a change that is in `development` is finished and checked, but not live. **Never push to `development` or `production` directly:** both take only pull requests whose checks are green. Nobody has to approve anything.

**Who decides:** Kas. Kyle can publish too, for example what he built, after she has seen it.

## To publish

The skill [`publish`](../.claude/skills/publish/SKILL.md) has the same steps for assistants. Kas only says "Put it on the website".

1. **See what is waiting,** and say it in plain words. All of it goes live together, not only the last change:

   ```bash
   git fetch origin
   git log --first-parent --format='%s' origin/production..origin/development
   gh issue list --label not-yet
   ```

   An open issue with the label `not-yet` names something in `development` that is only half done. Then nothing is published before it is closed.
2. **Ask her once,** unless she has just said so: "These three things go on the website now. All right?"
3. **Date the changelog.** In [`CHANGELOG.md`](../CHANGELOG.md), put a heading with today's date, such as `## 2027-01-03`, between "Unreleased" and the lines that go live now. "Unreleased" stays at the top, empty. This goes into `development` like every change. If she wants a change live at once, do it in the pull request of that change, and no second one is needed.
4. **Open the release,** a pull request from `development` to `production`:

   ```bash
   gh pr create --base production --head development --title "Publish: the new events" --body "What goes live: ..."
   ```

   After a few minutes a comment shows every page as it is on the website now and as it will be.
5. **Let it go in** when the checks pass: `gh pr merge <number> --auto --merge`. Always as a merge, never squashed: the next release would find conflicts everywhere.
6. **Look at the website,** not at GitHub. Netlify needs a few minutes and does not report back here. Take a few new words and ask for the page until they are there:

   ```bash
   curl -s https://holistickas.com/events/ | grep -c "New Moon Circle"
   ```

   `1` or more means it is live. Look at a second changed page as well. Not there after fifteen minutes: say so, do not guess. Kyle can see in Netlify what happened.
7. **Tell her** what is live now, with the address.

Each release uses up a little of the site's monthly allowance. Several changes in one release cost the same as one.

## To undo

| What is wrong | Do this |
|---|---|
| Something small, and it can wait ten minutes | Press **Revert** on the pull request of that change, let it into `development`, and publish again. Everything else stays. |
| The website is broken | Press **Revert** on the release and let it into `production`. The website is back to where it was before, a few minutes later. Then do the second step below at once. |

**After a revert in `production`,** bring it back into `development` with a pull request from `production` to `development`. Without it the two versions disagree, and what was undone never comes back, also not when it is repaired. Then repair it in `development` and publish again. To get the undone changes back as they were, revert the revert.

A branch that undoes something is named `revert-<number of the pull request>-...`, as GitHub's button makes it. Then the rule against weaker checks ([KD-P06](rules.md#kd-p06)) does not hold it up.

## To see the next version on your own computer

```bash
git switch development
git pull
npm ci
npm run dev
```

Then open <http://localhost:3000>. For a change that is not in yet, switch to its branch instead.
