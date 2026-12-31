// Part of check-a11y.mjs: the butterfly is never in the way, and the quote opens and closes for everyone.
import { quotes, quotesCopy } from "../../src/content/quotes.ts";
import { linesOf, quoteFor } from "../../src/lib/quotes.ts";

/** Words, pictures and buttons that the sitting butterfly touches. */
const inTheWay = (page) =>
  page.evaluate(() => {
    const it = document.querySelector(".butterfly");
    if (!it.checkVisibility({ visibilityProperty: true }) || it.classList.contains("flying")) return [];
    const b = it.getBoundingClientRect();
    const touches = (r) =>
      r.width > 1 && r.height > 1 && r.left < b.right && r.right > b.left && r.top < b.bottom && r.bottom > b.top;
    const shown = (e) => !it.contains(e) && e.checkVisibility({ visibilityProperty: true });
    const range = document.createRange();
    const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const found = [...document.querySelectorAll("img, a, button")]
      .filter((e) => shown(e) && touches(e.getBoundingClientRect()))
      .map((e) => e.alt || e.textContent);
    while (texts.nextNode()) {
      range.selectNodeContents(texts.currentNode);
      if (
        texts.currentNode.data.trim() &&
        shown(texts.currentNode.parentElement) &&
        [...range.getClientRects()].some(touches)
      )
        found.push(texts.currentNode.data);
    }
    return found.map((what) => what.trim().slice(0, 40));
  });

export async function checkButterfly(browser, url, routes) {
  if (!quotes.length) return [];
  const problems = [];
  for (const width of [320, 390, 1280]) {
    const expect = (ok, message) => ok || problems.push(`${width} px: ${message}`);
    const context = await browser.newContext({ viewport: { width, height: 800 }, reducedMotion: "reduce" });
    const page = await context.newPage();
    const butterfly = page.locator(".butterfly");
    let seen = 0;
    for (const route of routes) {
      await page.goto(url + route, { waitUntil: "load" });
      await page.waitForTimeout(700);
      seen += await butterfly.isVisible();
      const touched = await inTheWay(page);
      expect(!touched.length, `${route}: the butterfly sits on "${touched[0]}"`);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        `${route}: the page can be moved sideways`,
      );
    }
    expect(seen > routes.length / 2, `the butterfly shows on ${seen} of ${routes.length} pages only`);

    // With little motion it sits still, also while the page scrolls.
    await page.goto(`${url}/`, { waitUntil: "load" });
    await page.waitForTimeout(700);
    const place = () => butterfly.evaluate((e) => e.style.transform);
    const before = await place();
    await page.evaluate(() => scrollTo({ top: 900, behavior: "instant" }));
    await page.waitForTimeout(1000);
    expect(before && (await place()) === before, "the butterfly moves although the device asks for less motion");
    expect(
      (await page.evaluate(() => document.getAnimations().length)) === 0,
      "its wings move although the device asks for less motion",
    );

    // The dialog, from both buttons, with the keyboard.
    const dialog = page.getByRole("dialog", { name: quotesCopy.title });
    const today = quoteFor(quotes, new Date());
    for (const [name, button] of [
      ["the butterfly", butterfly],
      [
        "the button in the footer",
        page
          .locator(".site-footer")
          .getByRole("button", { name: quotesCopy.title })
          .and(page.locator(":not(.butterfly)")),
      ],
    ]) {
      const size = await button.boundingBox();
      expect(
        size.width >= 44 && size.height >= 44,
        `${name} is ${size.width} by ${size.height}, too small for a finger`,
      );
      await button.press("Enter");
      expect(await dialog.isVisible(), `Enter on ${name} does not open the quote`);
      const text = await dialog.innerText();
      expect(
        linesOf(today.text).every((line) => text.includes(line)) && text.includes(today.by),
        `${name} does not show the quote of the day, and whose it is`,
      );
      for (let i = 0; i < 4; i++) {
        await page.keyboard.press("Tab");
        expect(
          await page.evaluate(
            () => document.activeElement === document.body || Boolean(document.activeElement?.closest("dialog")),
          ),
          "Tab leaves the open quote for the page behind it",
        );
      }
      await page.keyboard.press("Escape");
      expect(!(await dialog.isVisible()), "Escape does not close the quote");
      expect(
        await button.evaluate((e) => e === document.activeElement),
        `closing the quote does not give the focus back to ${name}`,
      );
    }
    // A browser says late that the quote is closed, on a slow phone a tenth of a second later. Whoever has gone on by then stays where they are.
    const pulledBack = await page.evaluate(async () => {
      const [quote, next] = [document.querySelector("dialog.quote"), document.querySelector(".site-footer a")];
      document.querySelector(".butterfly").click();
      const told = new Promise((done) => quote.addEventListener("close", () => setTimeout(done, 50), { once: true }));
      quote.close();
      next.focus();
      await told;
      return document.activeElement !== next;
    });
    expect(!pulledBack, "closing the quote takes the focus away from where the visitor has gone since");
    await page.locator(".butterfly").click();
    await dialog.getByRole("button", { name: quotesCopy.close }).click();
    expect(!(await dialog.isVisible()), "the X does not close the quote");
    await context.close();

    // With motion it follows the visitor down the page, and where it lands nothing is in the way either.
    const lively = await browser.newContext({ viewport: { width, height: 800 }, reducedMotion: "no-preference" });
    const other = await lively.newPage();
    await other.goto(`${url}/`, { waitUntil: "load" });
    await other.waitForTimeout(1000);
    let landed = 0;
    for (const top of [700, 1500, 2300]) {
      await other.evaluate((top) => scrollTo({ top, behavior: "instant" }), top);
      await other.waitForTimeout(800);
      expect(
        await other.evaluate(() => {
          const e = document.querySelector(".butterfly.flying");
          return !e || getComputedStyle(e).zIndex === "-1";
        }),
        "the butterfly flies in front of the words",
      );
      await other.waitForTimeout(5500);
      const touched = await inTheWay(other);
      expect(!touched.length, `at ${top} px the butterfly landed on "${touched[0]}"`);
      landed += await other.evaluate(() => {
        const r = document.querySelector(".butterfly").getBoundingClientRect();
        return (
          r.top >= document.querySelector(".site-header").getBoundingClientRect().bottom - 1 &&
          r.bottom <= innerHeight + 1
        );
      });
    }
    expect(landed === 3, `the butterfly came along to ${landed} of 3 places down the page only`);
    await lively.close();
  }
  return problems;
}
