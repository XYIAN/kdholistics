# Keeping the site safe

For Kas, for Kyle and for every assistant that works here. **This repository is public:** everything in it can be read by anyone, forever. That includes old versions, issues, pull requests and comments.

## Never put these anywhere in the repository

Not in a file, a picture, an issue, a pull request, a comment or the message of a commit:

- **Passwords, keys, tokens** and links that let someone in without a password. The site needs none of them.
- **Clients:** names, messages, photos, appointments, anything about somebody's health. Not even "just as an example".
- **Private details** of Kas, family or friends: home address, private phone number, private email address.
- **Photos that say where they were taken.** Phones write that into the file. The recipe "Swap a picture" in [`AGENTS.md`](../AGENTS.md) takes it out.
- **Photos of people** who have not agreed to be on the website.

What Kas wants visitors to have, such as her business email address, is fine: that is content.

## When something slipped in

Taking it out is not enough, because the old version can still be read.

1. **Tell Kyle at once.** Say what kind of thing it is and in which pull request. Do not repeat the thing itself, in a chat either.
2. **A key or password is burnt.** Whoever owns it switches it off where it was made, right away, before anything else. A new one is kept outside the repository.
3. **A private detail or a photo:** Kyle removes it from the history and asks GitHub to forget the old version. Somebody may have copied it by then.

Nobody gets in trouble for telling. Waiting is what makes it worse.

## What the site talks to

| Service | What for | What it learns |
|---|---|---|
| Netlify | sends the pages to visitors | what every web host sees, such as the visitor's internet address |
| Calendly | the booking calendar on the Contact page, the only thing from outside that is loaded into a page | who opens the Contact page, and what they type when they book |

Fonts and pictures come from the site itself. The other services are plain links. The rules stop anything new here: a script, a visitor count, a form, another website inside a page, a new package. Why, and what to do instead, is in [rules.md](rules.md).

## What guards all this

| Guard | What it does |
|---|---|
| GitHub push protection and secret scanning | refuse a push with a key they know, and warn Kyle about one that is already there |
| `protected-files` | stops outside scripts, tracking, forms, new packages and things that look like keys, and says how to do it properly ([rules.md](rules.md)) |
| `verify` | fails when a picture says where it was taken |
| `.gitignore` | keeps `.env` files, the usual place for keys, out of commits |
| the ruleset | nothing gets into `development` or `production` without green checks |
| `protected-files`, again | stops a change that removes a check or makes it easier to pass |
| Dependabot | tells Kyle about known holes in packages; `package-lock.json` pins every version, and `npm ci` installs exactly those |

## What nothing guards

- **A secret that does not look like one.** A plain password, a door code, a name: no program recognises them. Only the person or assistant writing notices.
- **What is in a picture:** a face, a letter on a table, a house number.
- **Issues and comments.** The checks above read only files.
- **The moment of the push.** The checks on GitHub run after it. By then the file is already public, also when the pull request is never merged.
- **Someone with access who means harm.** The rules stop slips, not intent. So both accounts need two-step sign-in, and nobody else needs access.

## For Kyle, now and then

- Settings, Collaborators: only the people who should be there.
- Security tab: open warnings about secrets and packages.
- `gitleaks git --redact .` reads the whole history for keys. Last done on 2026-12-26: nothing found.
- `npm audit`, and Dependabot's pull requests. PrimeReact and PrimeIcons stay where they are for their licence.
