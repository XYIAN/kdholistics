# When a rule stops a change

The check named `protected-files` reads every pull request. When something in it is against a rule, the check turns red and a comment names the rule with a code. [KD-P05](#kd-p05) comes from the check named `verify` instead. Find the code here: what the rule is for, the proper way to do the same thing, and whether it needs Kyle.

**For assistants:** read the section before you try again. Change your work, never the rule. Do not look for a spelling that the check does not notice: the rule is about what the change does. If the section says Kyle is needed, take that part out so that the rest can go live, and offer to write the part down as an issue.

**When Kyle is needed,** he looks at the pull request and adds the label `kyle-approved`. After another push he has to do that again.

## Files

### KD-P01

**A protected file was changed, added, renamed or removed.**

**Why:** these files decide how the site is built, checked and hosted. A slip there can take down every page, or switch off the checks that catch slips.

**The proper way:** put the file back as it is on `main` (`git checkout origin/main -- <file>`), and do it in an open one: words in `src/content/`, colours and sizes in `src/styles/`, layout in `src/features/`, `src/components/` and `page.tsx` files, pictures in `public/images/`. The full list is in [`AGENTS.md`](../AGENTS.md), "What you may change". Often the file was changed by accident, for example `package-lock.json` by `npm install`; use `npm ci`.

**Needs Kyle?** Only when the wish cannot be done in an open file.

### KD-P02

**A picture has a name it cannot have here.**

**Why:** the website and GitHub both tell capital letters from small ones, so `IMG_1234.JPG` and `img_1234.jpg` are two different files. Phones name photos in capitals. They often write the place where a photo was taken into the file, too.

**The proper way:** make a web picture of it. This gives it a good name and a good size, and takes the place out:

```bash
node -e "require('sharp')('IMG_1234.JPG').rotate().resize(1600,1600,{fit:'inside',withoutEnlargement:true}).webp({quality:80}).toFile('public/images/kas-portrait.webp')"
```

Then remove the original from the change, and use the new address in `src/content/images.ts`. Names have small letters, numbers and dashes, and end in `.webp`, `.jpg`, `.jpeg`, `.png` or `.avif`. An original that was already pushed stays in the history of this public repository. If it shows where somebody lives, tell Kyle.

**Needs Kyle?** No.

### KD-P03

**A change is too large to be checked.**

**Why:** GitHub does not show the text of very large changes, so nobody can say what is in it.

**The proper way:** split it into several smaller changes. If a file was only laid out anew, by an editor or a tool, undo that.

**Needs Kyle?** Only when it cannot be split.

### KD-P04

**The list of changed files is not complete.**

**Why:** GitHub lists at most 3000 files. What is not on the list cannot be checked.

**The proper way:** split the change. Nearly always a folder got in that does not belong here, such as `node_modules` or `out`.

**Needs Kyle?** Only when it cannot be split.

### KD-P05

**A picture says where it was taken.**

**Why:** phones write the exact place into every photo. On a public website anyone can read it, and it may be somebody's home.

**The proper way:** run the command in [KD-P02](#kd-p02): the picture it makes no longer has the place in it. Remove the original. If it was already pushed and shows a private place, tell Kyle: it can still be found in the history.

**Needs Kyle?** Only if a private place was already pushed.

## What a file says

### KD-R01

**A script is added to a page.**

**Why:** a script can do anything on the page, such as reading what visitors type. One from another company can also change at any time without anybody here noticing.

**The proper way:** most effects need no script. Movement and hover effects go in `src/styles/`; things that open and close are in PrimeReact, which the site already has. A link or a button can lead to the other company's page instead.

**Needs Kyle?** Yes, for any script from outside, such as a chat window or a review widget.

### KD-R02

**Something counts or follows visitors.**

**Why:** it sends details about visitors to another company. In many places that needs their consent, and this site does not ask for any.

**The proper way:** the booking calendar and Instagram show their own numbers. For the site itself there is none without Kyle.

**Needs Kyle?** Yes.

### KD-R03

**A picture, font or style is loaded from another website.**

**Why:** when that website changes, is slow or disappears, a part of this one breaks. It also learns who visits.

**The proper way:**
- *Picture:* save it in `public/images/` (see [KD-P02](#kd-p02)) and use the address that starts with `/images/`. Only pictures Kas may use: her own, or with permission.
- *Font:* use `next/font/google`, as the site does for the fonts it has. It puts a copy on the site when it is built. Search `src/` for it to see where.
- *Style:* write it in `src/styles/`.

A plain link to another website is fine and is not stopped.

**Needs Kyle?** No, unless the file where it belongs is a protected one.

### KD-R04

**Another website is shown inside a page.**

**Why:** it can follow visitors, and many cannot be used with a keyboard or a screen reader.

**The proper way:** a link or a button that opens it, with a picture if she likes. For a video: a picture of it that links to YouTube. For a map: a link with the address.

**Needs Kyle?** Yes, if it really has to be inside the page, as the booking calendar is.

### KD-R05

**Something collects or sends details.**

**Why:** names, email addresses and messages about health are private. Somebody has to keep them safe, answer for them and delete them when asked. The site has nowhere to keep them.

**The proper way:** send people to a place that is made for it: the booking calendar on the Contact page, or an email link (`mailto:`).

**Needs Kyle?** Yes, for any form, newsletter or payment.

### KD-R06

**A part of the page is built by script.**

**Why:** it is the usual way to get a script or another website into a page unnoticed, and search engines and screen readers often miss what it adds.

**The proper way:** write the part as ordinary page content, in a component or a `page.tsx`. React shows words safely by itself.

**Needs Kyle?** Hardly ever. If you think so, ask first.

### KD-R07

**A package is used that the site does not have.**

**Why:** every package is code by strangers that is loaded by each visitor and has to be kept up to date. Some cost money.

**The proper way:** use what is there: the parts in `src/components/`, PrimeReact and PrimeIcons, and styles.

**Needs Kyle?** Yes, for a new package or an update to one.

### KD-R08

**Something looks like a password or a secret key.**

**Why:** this repository is public. Programs search GitHub for keys all day and use them within minutes.

**The proper way:** the site needs no keys at all, so take it out ([security.md](security.md)). **Taking it out is not enough:** what was pushed stays in the history. Tell Kyle at once, and whoever owns the key must switch it off where it was made. Never paste the key into a comment, an issue or a chat.

**Needs Kyle?** Yes, at once.

### KD-R09

**A private setting is read.**

**Why:** everything the site uses ends up in the pages, where every visitor can read it. A setting that is meant to be private would not be.

**The proper way:** what visitors may see is ordinary content: write it in `src/content/`.

**Needs Kyle?** Yes, if something really needs a private setting.
