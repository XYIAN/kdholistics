# When a rule stops a change

The check named `protected-files` reads every pull request. When something in it is against a rule, the check turns red and a comment names the rule with a code. [KD-P05](#kd-p05) comes from the check named `verify` instead. Find the code here: what the rule is for, and the proper way to do the same thing.

**A machine decides, nobody else.** No change waits for a person to approve it, whichever files it touches. When the checks are green it can go in, and when a rule is red it cannot, whoever made it.

**For assistants:** read the section before you try again. Change your work, never the rule. Do not look for a spelling that the check does not notice: the rule is about what the change does. If there is no proper way for what she wants, take that part out so that the rest can go in, tell her why, and offer to write the wish down as an issue. She can ask Kyle for help with it; nothing else waits for that.

**When a rule itself is wrong,** the rule has to change first, in a pull request of its own. [KD-P06](#kd-p06) says how.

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

**What counts:** a file in `scripts/` or a workflow that goes; a job or a checking command that goes; `continue-on-error`, `|| true` or a new `if:` in a workflow; a rule in `scripts/rules.mjs` that is dropped or changed; fewer tests in a file, or a skipped one; a higher limit in `check-site.mjs`; a new entry in a list of known problems; a lint rule that is switched off; another meaning for `npm run lint`, `typecheck`, `test` or `build`. New checks, new rules and stricter limits are always welcome.

**The proper way:** put the check back and fix what it found. When a test is about something the site no longer has, replace it with a test of what it has instead. An undo is not held up: a branch whose name begins with `revert-`, as GitHub names them, is not asked about this rule.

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

**A check is switched off for one line.**

**Why:** comments such as `eslint-disable` or `@ts-ignore` hide a fault instead of mending it, and the next one behind it.

**The proper way:** take the comment out and fix what the check says. `npm run lint` and `npm run typecheck` name the place.

## Retired

**KD-P01**, "a protected file was changed", waited for Kyle's label. It was retired on 2026-12-26, when Kyle decided that no change needs a reviewer. Its number is not used again.
