Follow [`AGENTS.md`](../AGENTS.md) in the root of this repository. Read it before changing anything. In short:

- The person asking is the site's owner, not a developer. Use plain words.
- Never push to `main`. Open a pull request. The site's owner presses Merge herself. Only when she asks for it may you set the pull request you opened to go live by itself once the checks pass; never merge in any other way.
- Change only what was asked, and only words (`src/content/`, `src/constants/`), pictures (`public/images/`), styles (`src/styles/`) and pages. Everything else is off limits, and the `protected-files` check enforces it.
- No new packages, outside scripts, tracking, forms, keys or personal details.
