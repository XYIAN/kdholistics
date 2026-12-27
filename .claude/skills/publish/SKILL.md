---
name: publish
description: Put finished changes on the live website, check that they are really there, or undo what is live. Use for "put it on the website", "make it live", "publish", "is it live yet?", "why can I not see my change?", "undo my last change" or "the website is broken", and to show the next version on this computer.
---

# Put it on the website

The steps and the commands are in [docs/publishing.md](../../../docs/publishing.md). Follow them in order. This page adds only what is easy to get wrong.

1. **Two branches.** Changes go into `development`. Only `production` is the website. Never push to `development` or `production`; both take pull requests only.
2. **Everything waiting goes live together.** List it for her in plain words before you ask. Is there work in it that she has not seen? Say so.
3. **`gh issue list --label not-yet` shows something?** Do not publish. Tell her what is half done and offer to help finish it.
4. **Her yes is for this release.** If more went into `development` since she said it, tell her and ask again.
5. **Merge, never squash:** `gh pr merge <number> --auto --merge`, on the release you opened. Never `--admin`.
6. **"Live" means you saw it on <https://holistickas.com>.** A green check or a merged pull request is not enough. If you cannot open the website, say that and give her the address to look at.
7. **To undo,** use the table in the guide. After a revert in `production`, always bring it back into `development`.

If a check on the release is red, the website stays as it is. Fix it with a change into `development`; the release picks it up by itself.
