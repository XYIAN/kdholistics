# Changing your website

You decide how the site looks and what it says. You ask for a change in your own words, an AI assistant makes it, you look at pictures of the result, and it goes on the website when you say so. Nobody else has to say yes.

**You can always go back.** Nothing goes live until you say so, every change is checked by a computer first, and a change that is live can be undone ([how](#if-something-looks-wrong)).

## Set up once

1. Make a free account on <https://github.com> and tell Kyle its username. He sends you an invitation; accept it from the email or at <https://github.com/XYIAN/kdholistics/invitations>.
2. Go to <https://claude.ai/code>, or open the **Code** tab in the Claude phone app, and sign in. This needs a paid Claude plan.
3. When it asks, connect your GitHub account. Then choose **XYIAN/kdholistics** from the list.

No paid Claude plan, or it will not connect? Skip to [Without Claude](#without-claude). It works just as well.

## Every time

1. Start a new session in Claude Code with **XYIAN/kdholistics** chosen. One session for each change keeps things simple. Small wishes you have at the same time can go on the website together: each time uses up a little of the site's monthly allowance.
2. Paste this first, with your request at the end:

   > Read AGENTS.md in this repository before you do anything, and follow it. I own this website and I am not a developer, so do the technical part yourself and explain things in plain words. Change only what I ask for, open a pull request when you are done, and give me the link. Here is what I would like:

3. Answer its questions, if it has any.
4. When it is finished, press **Create PR** if you see that button. A "PR" (pull request) is just a proposed change, with its own page.
5. Open the link it gives you. After about five minutes, pictures appear on that page: how it looks **now**, and **with this change**.
6. Read the new words once more in the pictures: dates, prices, addresses, anything about health. The checks cannot tell whether they are true.
7. Happy? Tell Claude, in the same session: "That looks right, put it on the website." It tells you what goes live, does the rest, and looks at the real website before it says that it is there.
   Not quite? Say what is wrong: "The heading is too dark, make it softer." The pictures update.

**In a hurry?** Say at the start: "Put this on the website as soon as the checks pass." It shows you the new words first. The website may change before the pictures are ready, so this suits small changes best.

**Collecting?** Say: "That looks right, but do not put it on the website yet." Finished changes then wait in the **next version**, which is not on the website. Later you say "Put everything that is waiting on the website", and it tells you what that is.

**Without Claude,** press **Merge pull request** and then **Confirm merge** on that page when every check is green. That puts the change in the next version. Ask Claude or Kyle to publish it.

## What to type

**Change some words**
> On the Energy Work page, change "Restore balance and vitality through powerful energy healing practices" to "Gentle energy work to help you feel like yourself again".

Paste the old words and the new words. It uses yours exactly.

**Swap a photo**
> Replace the picture at the top of the About page with the one I attached. It shows me sitting in my studio.

Attach the photo to the same message; any size is fine. If Claude says it cannot use the attached file, fill in the [Swap a photo](https://github.com/XYIAN/kdholistics/issues/new?template=2-swap-photo.yml) form instead and give Claude its link. Only use photos where everyone in them is happy to be on the website.

**Add an event**
> Add an event: Full Moon Circle, January 3rd, 2027, 7:00 PM to 9:30 PM. Description: "Join us to welcome the new year under the full moon."

The page puts events in order by itself. When one is over, it moves to "Past events" the next day. Ask if you want it gone altogether.

**Change the colours**
> Make the whole site feel a little warmer, more like honey and terracotta. Keep the text easy to read.

The site has a light and a dark version. Visitors see the one their phone or computer is set to and can switch at the top of every page, so say which one you mean if it is only one of them. Describe the feeling, or attach a picture you like. Expect to go back and forth once or twice. More examples, and how to switch to another set of colors: [the guide for colors](how-to/colors.md).

**Change a price or a reading**
> The Soul Path Reading is $120 from now on.

Change it where people pay as well, which is your Squarespace shop today: the two do not know about each other.

**Change where people pay for a reading**
> People should pay for the Karmic Patterns Reading through Stripe from now on. This is the payment link: …

Each reading has its own address for paying: its page in your Squarespace shop, a payment link from Stripe, or a payment link from Square. You can move one reading and leave the others.

1. Make the link in your own Stripe or Square account, with the same price as on the website.
2. Give Claude the link, and nothing else. **Never a key or a password**, even if a page offers you one. A payment link is meant to be public; a key is not.
3. Decide first how people give you their birth name and birthday. Your Squarespace shop asks for them with its form. Stripe and Square do not have that form, and this website must not collect such things. Without another way, leave the readings at Squarespace.

A link for trying out, which takes no real money, does not get onto the website: the checks stop it.

**Add a page**
> Add a page called Sound Baths that looks like the Energy Work page. Put it on the Services page too. Here are the words: …

Give it a line for under the title, a paragraph about it, three or four things you offer with a sentence each, the benefits, what the button should say, and one sentence for its card on the Services page. If you like, add a heading and a sentence to go above the button.

The menu at the top is short, like on your own site. Phones show a button with two lines instead. Pages that are not in the menu are found through "Services" at the end of every page.

**Change your links**
> On my Links page, add "My new moon playlist", https://…, right under the first one, and hide YouTube for now.

Your Links page is <https://holistickas.com/links/>, the one to put in your Instagram profile. It is one list of large buttons. You can add, change, move, hide and remove them: [the guide for links](how-to/links.md).

If you like, there can be more links under the buttons, in groups with a heading. You do not have to. Each group has a look of its own: large buttons (`buttons`), cards with a sentence (`cards`), a short list (`rows`), round buttons (`icons`), one large link with a picture (`featured`), or only the heading, with the links folding open under it (`folded`). [Here is what they look like](components.md#linkgroups). Say:

> Under the buttons on my Links page, make a group called Listen as a short list, with these: …

A private address or phone number does not belong on the page, because everyone can see it.

**Change what moves behind the pages**
> Put the stars behind my About page.

There are five to choose from, for one page or for all of them: [the guide for the background](how-to/background.md).

**See the next version on your own computer**
> Show me the next version of the website on this computer.

This works with the Claude app on a computer that has the website's files; Kyle can set that up with you once.

**Think about something bigger**
> I have an idea and want to think it through with you before anything gets built: a small shop for my candles. Write down what we decide, so that we can go on another day.

Claude keeps the idea as a page on GitHub with what is decided, what is open and what comes next. To go on later, even weeks later and in a new session, type:

> What ideas and plans do we have open? Let us go on with the shop.

Nothing is built until you say so, and then in small steps that you can see one by one. [All ideas](https://github.com/XYIAN/kdholistics/issues?q=is%3Aopen+label%3Aidea) and the [board](https://github.com/users/XYIAN/projects/10) are there to look at any time. Anyone can read the ideas, so keep private things out of them.

## When you do not know what to do next

There is a butterfly on your website. Whoever presses it sees a quote of the day. The quotes are old, well-known ones, and they are only there until yours come: lines you say in readings, thoughts from your journal, what you would tell a friend. Ten are enough to start.

> Put these in as quotes of the day: ...

## How long it takes

- Claude making the change: usually minutes.
- The pictures: about five minutes after that.
- Going live: about ten minutes after you say so. The checks run once more first.

## If something looks wrong

- **In the pictures:** tell Claude what is wrong. Nothing is live yet, unless you told it to go live as soon as the checks pass.
- **A red cross on the page:** a check found a problem. Type "A check failed on the pull request, please fix it" to Claude. If the cross is next to **protected-files**, a rule stopped the change, and a comment on the page says which one. Type "A rule stopped this change, please read the comment and fix it". Most of them Claude can solve alone. If there is no way round one, it tells you why.
- **It says there are conflicts** and the button is grey: two changes touched the same words. Tell Claude "This pull request has conflicts, please bring it up to date".
- **On the real website:** try a refresh first; your browser may be showing you the old page. Still wrong? Tell Claude "Undo my last change to the website". If the whole website looks broken, say "The website is broken, put back the version before". If you are stuck, message Kyle.
- **You changed your mind:** press **Close pull request** at the bottom of its page. If it was never merged, nothing happens to the website.
- **Claude is going in circles:** close it, start a new session and ask for one smaller thing.

## Keep private things private

Everything you put here can be read by anyone, also after it is deleted: words, photos, forms and comments. So no passwords, no names or stories of clients, no private addresses or numbers. Did something slip in? Message Kyle at once, that is all you have to do. [More about it](security.md).

## Without Claude

Fill in a form: <https://github.com/XYIAN/kdholistics/issues/new/choose>. Pick what you want, write it in your own words, drag in a photo if there is one, and press **Create**. Kyle or his Claude makes the change, and you get the same page with pictures to look at. When you are happy with them, write "Put it on the website" under them.

You can use Claude or ChatGPT to help you *write* the words first, then paste them into the form.

**ChatGPT** can do what Claude does here, through its **Codex** part, on a paid plan and once Kyle has switched it on for this website. Ask him first. Paste the same first message.

## Things that are bigger than a change

Sign-up forms, payments, anything that collects people's details, visitor statistics and tools from other companies: the checks stop these, on purpose, because somebody has to look after what they collect. Tell Claude you have an idea, and it writes it down with what it would take.

Your web address, email and hosting are in Kyle's hands. For those, and whenever you want help or a second opinion, message him.

## Please remember

Everything on GitHub, including the forms and the pages with your changes, can be seen by anyone. Do not put client names, private addresses, phone numbers or passwords there.
