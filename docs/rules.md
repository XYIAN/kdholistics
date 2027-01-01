# When a rule stops a change

The check named `protected-files` reads every pull request. When something in it is against a rule, the check turns red and a comment names the rule with a code. [KD-P05](#kd-p05) comes from the check named `verify` instead. Find the code here: what the rule is for, and the proper way to do the same thing.

**A machine decides, nobody else.** No change waits for a person to approve it, whichever files it touches. When the checks are green it can go in, and when a rule is red it cannot, whoever made it.

**For assistants:** read the section before you try again. Change your work, never the rule. Do not look for a spelling that the check does not notice: the rule is about what the change does. If there is no proper way for what she wants, take that part out so that the rest can go in, tell her why, and offer to write the wish down as an issue. She can ask Kyle for help with it; nothing else waits for that.

**When a rule itself is wrong,** the rule has to change first, in a pull request of its own. [KD-P06](#kd-p06) says how.

## What this check does not see

A green check means that none of these rules was broken, and no more. It does not see:

- **Whether something is true, or good.** Words, prices, dates, health claims, and who is in a photo.
- **A check that says less than its name.** A test can keep its name and test nothing. Only counting them is automatic.
- **What a package does.** It sees that a package is new in a page, not what is inside one, and `package-lock.json` is too long for it to read.
- **What a step from somebody else does** in a workflow, such as `uses: name/thing@v1`. It sees only which rights the workflow gives it.
- **A forbidden thing in disguise,** put together from harmless pieces.
- **What a pull request says when it is pointed at another branch** after it was opened, until something is pushed again.
- **Small settings files** it has no rule for, such as `.npmrc`.
- **Settings outside this repository:** GitHub, Netlify, the web address, her shop.

So read what you are about to send, and look at the pictures. Whoever finds a gap writes a test for it first, and then the rule.

## Files

### KD-P02

**A picture has a name it cannot have here.**

**Why:** the website and GitHub both tell capital letters from small ones, so `IMG_1234.JPG` and `img_1234.jpg` are two different files. Phones name photos in capitals. They often write the place where a photo was taken into the file, too.

**The proper way:** make a web picture of it. This gives it a good name and a good size, and takes the place out:

```bash
node -e "require('sharp')('IMG_1234.JPG').rotate().resize(1600,1600,{fit:'inside',withoutEnlargement:true}).webp({quality:80}).toFile('public/images/kas-portrait.webp')"
```

Then remove the original from the change, and use the new address in `src/content/images.ts`. Names have small letters, numbers and dashes, and end in `.webp`, `.jpg`, `.jpeg`, `.png` or `.avif`. An original that was already pushed stays in the history of this public repository. If it shows where somebody lives, tell Kyle.

### KD-P03

**A change is too large to be checked.**

**Why:** GitHub does not show the text of very large changes, so nobody can say what is in it.

**The proper way:** split it into several smaller changes. If a file was only laid out anew, by an editor or a tool, undo that.

### KD-P04

**The list of changed files is not complete.**

**Why:** GitHub lists at most 3000 files. What is not on the list cannot be checked.

**The proper way:** split the change. Nearly always a folder got in that does not belong here, such as `node_modules` or `out`.

### KD-P05

**A picture says where it was taken.**

**Why:** phones write the exact place into every photo. On a public website anyone can read it, and it may be somebody's home.

**The proper way:** run the command in [KD-P02](#kd-p02): the picture it makes no longer has the place in it. Remove the original. If it was already pushed and shows a private place, tell Kyle: it can still be found in the history.

### KD-P06

**A check is removed, or made easier to pass.**

**Why:** since nobody reads a change before it goes in, the checks are all there is. An assistant that cannot get a check to pass must not be able to solve that by switching it off.

**What counts:** a file in `scripts/` or a workflow that goes; a job or a checking command that goes; `continue-on-error`, `|| true` or a new `if:` in a workflow; a rule in `scripts/rules.mjs` that is dropped or changed; fewer tests in a file, or a skipped one; a higher limit in `check-site.mjs`; a new entry in a list of known problems; a lint rule that is switched off; another meaning for `npm run lint`, `typecheck`, `test` or `build`, or something new that npm runs beside them. New checks, new rules and stricter limits are always welcome.

The settings that decide what is checked, built and sent to visitors count too:
- **`netlify.toml`:** anything but another Node version, a new header or a redirect to a page of this site, also when `https://holistickas.com/` is written out. A header that is there stays. Programs in `netlify/` are stopped as well: this site has no server.
- **`tsconfig.json` and `next.config.js`:** types checked less strictly or in fewer files, a build that passes with errors, and an import such as `@/lib/log` that leads somewhere else than `src/`.
- **`eslint.config.*` in any folder but the first:** the config nearest to a file takes the place of all others.
- **`eslint.config.mjs` itself:** the guard stops what it can see in its text, such as a rule that is "off". The rest is found by `npm test`: it asks ESLint which rules count for every file, and for files that may come, and compares that with the list in `scripts/lib/lint.mjs`. The guard does not ask ESLint itself, because the settings are a program, and it never runs a program from a pull request.
- **Every file in `.github/workflows/`, also a new one:** `pull_request_target`, more rights to write, no `permissions:`, a secret that was not used before, or a job with the name of a required check.

**The proper way:** put the check back and fix what it found. When a test is about something the site no longer has, replace it with a test of what it has instead. An undo is not held up: GitHub's **Revert** button names the branch `revert-<number>-...`, and a check passes when pull request `<number>` changed it, nobody has changed it since, and it is then exactly as it was just before. If it was changed again since then, undo that change first. Everything else in the branch is compared like any other change.

**If the check itself is wrong:** a pull request with only that change, and the reason in it. It stays red, and Kyle, who owns the repository, can merge past a red check on GitHub. That is on purpose the one thing that cannot be done alone.

### KD-P07

**PrimeReact 11 or PrimeIcons 8 is brought in.**

**Why:** from these versions on they need a paid licence, whose key would have to be in this public repository.

**The proper way:** stay on PrimeReact 10 and PrimeIcons 7 in `package.json`. All other packages may be updated, when the checks are green.

## What a file says

### KD-R01

**A script is added to a page.**

**Why:** a script can do anything on the page, such as reading what visitors type. One from another company can also change at any time without anybody here noticing.

**The proper way:** most effects need no script. Movement and hover effects go in `src/styles/`; things that open and close are in PrimeReact, which the site already has. A link or a button can lead to the other company's page instead.

**If that is not enough:** For something that has to be on the page itself, such as a chat window, write the wish down first: it costs visitors speed and privacy, and the rule has to change for it.

### KD-R02

**Something counts or follows visitors.**

**Why:** it sends details about visitors to another company. In many places that needs their consent, and this site does not ask for any.

**The proper way:** Instagram and her Squarespace shop show their own numbers. The site itself counts nobody.

### KD-R03

**A picture, font or style is loaded from another website.**

**Why:** when that website changes, is slow or disappears, a part of this one breaks. It also learns who visits.

**The proper way:**
- *Picture:* save it in `public/images/` (see [KD-P02](#kd-p02)) and use the address that starts with `/images/`. Only pictures Kas may use: her own, or with permission.
- *Font:* use `next/font/google`, as the site does for the fonts it has. It puts a copy on the site when it is built. Search `src/` for it to see where.
- *Style:* write it in `src/styles/`.

A plain link to another website is fine and is not stopped.

### KD-R04

**Another website is shown inside a page.**

**Why:** it can follow visitors, and many cannot be used with a keyboard or a screen reader.

**The proper way:** a link or a button that opens it, with a picture if she likes. For a video: a picture of it that links to YouTube. For a map: a link with the address.

### KD-R05

**Something collects or sends details.**

**Why:** names, email addresses and messages about health are private. Somebody has to keep them safe, answer for them and delete them when asked. The site has nowhere to keep them.

**The proper way:** send people to a place that is made for it: her Squarespace shop for a reading, with its own form, or a link to Instagram or an email address.

**If that is not enough:** A form, a newsletter or a payment needs a service behind it that keeps the details safe. That is a plan, not a change: write it down as an idea.

### KD-R06

**A part of the page is built by script.**

**Why:** it is the usual way to get a script or another website into a page unnoticed, and search engines and screen readers often miss what it adds.

**The proper way:** write the part as ordinary page content, in a component or a `page.tsx`. React shows words safely by itself.

### KD-R07

**A package is used that the site does not have.**

**Why:** every package is code by strangers that is loaded by each visitor and has to be kept up to date. Some cost money.

**The proper way:** use what is there: the parts in `src/components/`, PrimeReact and PrimeIcons, and styles.

**If that is not enough:** A new package is a decision of its own: write down what it is for and what it costs visitors to load.

### KD-R08

**Something looks like a password or a secret key.**

**Why:** this repository is public. Programs search GitHub for keys all day and use them within minutes.

**The proper way:** the site needs no keys at all, so take it out ([security.md](security.md)). **Taking it out is not enough:** what was pushed stays in the history. Tell Kyle at once, and whoever owns the key must switch it off where it was made. Never paste the key into a comment, an issue or a chat.

### KD-R09

**A private setting is read.**

**Why:** everything the site uses ends up in the pages, where every visitor can read it. A setting that is meant to be private would not be.

**The proper way:** what visitors may see is ordinary content: write it in `src/content/`.

### KD-R10

**A check is switched off by a comment.**

**Why:** comments such as `eslint-disable` or `@ts-ignore` hide a fault instead of mending it, and the next one behind it. ESLint does not listen to comments here at all, also not to `/* eslint no-console: "off" */`: `npm run lint` reports the fault and the comment.

**The proper way:** take the comment out and fix what the check says. `npm run lint` and `npm run typecheck` name the place.

### KD-R11

**A page uses code from outside `src/`.**

**Why:** guides and checks, in `docs/` and `scripts/`, may name what is not allowed on a page, so nobody stops it there. A page that uses a file from there would bring it to visitors unread. The same goes for a file that is moved from there into `src/`: only the move is shown, not what is in it.

**The proper way:** what the pages are made of is in `src/`, and pictures are in `public/images/`. Write the file there as a new one, so that it is read like everything else.

## Retired

**KD-P01**, "a protected file was changed", waited for Kyle's label. It was retired on 2026-12-26, when Kyle decided that no change needs a reviewer. Its number is not used again.
