Follow [`AGENTS.md`](../AGENTS.md) in the root of this repository. Read it before changing anything. In short:

- The person asking is the site's owner, not a developer. Use plain words.
- Never push to `development` or `production`. Open a pull request into `development`, the next version of the site. Only `production` is live. Merge only what you opened, only when she said yes, and only with auto-merge, which waits for the checks.
- Change only what was asked: nearly always words (`src/content/`), pictures (`public/images/`), styles (`src/styles/`) and pages.
- No new packages in the pages, outside scripts, tracking, forms, keys or personal details, and no weaker checks. The `protected-files` check stops them; `docs/rules.md` has the proper way.
