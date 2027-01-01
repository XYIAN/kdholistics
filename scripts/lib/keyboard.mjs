// What axe cannot see: whether the menu, and everything that looks clickable, works without a mouse.
// The words on the buttons come from the content, so that they can be changed there.
import { controls, siteName } from "../../src/content/every-page.ts";
import { themes } from "../../src/themes.ts";
import { allContent } from "./content.mjs";

const [, { menuItems }] = (await allContent()).find(([file]) => file === "src/content/menu.ts");
const entry = menuItems.find(({ path }) => path !== "/");
if (!entry) throw new Error("src/content/menu.ts: menuItems needs at least one entry besides the first page");

/** @returns {Promise<string[]>} problems, empty when all is well */
export async function checkKeyboard(browser, siteUrl, routes) {
  const problems = [];
  const expect = (ok, message) => ok || problems.push(message);
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  const focused = () => page.evaluate(() => document.activeElement?.textContent?.trim() ?? "");
  const menuButton = page.getByRole("button", { name: controls.menu });
  const menuIsOpen = async () =>
    (await menuButton.getAttribute("aria-expanded")) === "true" &&
    (await page.getByRole("navigation", { name: "Menu" }).isVisible());

  await page.goto(`${siteUrl}/`, { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  expect(
    (await focused()) === "Skip to content",
    `the first Tab lands on "${await focused()}", not on "Skip to content"`,
  );
  await page.keyboard.press("Enter");
  expect(
    await page.evaluate(() => document.activeElement?.id === "content"),
    '"Skip to content" does not move the focus to the content',
  );

  const size = await menuButton.boundingBox();
  expect(
    size.width >= 44 && size.height >= 44,
    `the menu button is ${size.width} by ${size.height}, too small for a finger`,
  );
  expect(
    await menuButton.evaluate((e) => Boolean(document.getElementById(e.getAttribute("aria-controls")))),
    "the menu button does not say which part it opens",
  );
  expect(!(await menuIsOpen()), "the menu is open from the start");
  await menuButton.focus();
  await page.keyboard.press("Enter");
  expect(await menuIsOpen(), "Enter on the menu button does not open the menu");
  expect(
    (await focused()) === menuItems[0].label,
    `opening the menu puts the focus on "${await focused()}", not on the first entry`,
  );
  // Focus may leave the menu for the browser's own buttons, never for the page behind it.
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab");
    expect(
      await page.evaluate(
        () => document.activeElement === document.body || Boolean(document.activeElement?.closest(".site-header")),
      ),
      "Tab leaves the open menu for the page behind it",
    );
  }
  await page.mouse.wheel(0, 600);
  await page.waitForTimeout(200);
  expect((await page.evaluate(() => scrollY)) === 0, "the page scrolls behind the open menu");
  await page.keyboard.press("Escape");
  expect(!(await menuIsOpen()), "Escape does not close the menu");
  expect((await focused()) === controls.menu, "closing the menu does not give the focus back to its button");

  await page.keyboard.press("Enter");
  await page
    .getByRole("navigation", { name: "Menu" })
    .getByRole("link", { name: entry.label, exact: true })
    .press("Enter");
  await page.waitForURL(`**${entry.path}/`);
  expect(!(await menuIsOpen()), "the menu stays open after following a link in it");
  expect(
    (await page.locator('header nav [aria-current="page"]').first().textContent()) === entry.label,
    "the menu does not mark the page one is on",
  );

  // Back and Forward leave the menu closed, also on a page where it was open before.
  await menuButton.press("Enter");
  await page.goBack();
  await page.waitForURL(({ pathname }) => pathname === "/");
  await page.waitForTimeout(300);
  expect(!(await menuIsOpen()), "the menu stays open after the Back button");
  await page.goForward();
  await page.waitForURL(`**${entry.path}/`);
  await page.waitForTimeout(300);
  expect(!(await menuIsOpen()), "the menu opens by itself after Back and Forward");

  // Closing it on the same page leaves the focus on something that can be seen.
  if (!(await menuIsOpen())) await menuButton.press("Enter");
  await page
    .getByRole("navigation", { name: "Menu" })
    .getByRole("link", { name: entry.label, exact: true })
    .press("Enter");
  await page.waitForTimeout(500);
  expect(
    await page.evaluate(() => document.activeElement?.id === "content"),
    "the focus is lost when the menu closes on the same page",
  );

  // Windows can replace all colors. What is drawn as a border stays.
  await page.emulateMedia({ forcedColors: "active" });
  expect(
    await menuButton.evaluate((e) =>
      [...e.querySelectorAll(".line")].every((line) => parseFloat(getComputedStyle(line).borderTopWidth) > 0),
    ),
    "the lines of the menu button disappear in high contrast",
  );
  await page.emulateMedia({ forcedColors: "none" });

  // The two lines turn into an X, unless the visitor's device asks for less motion.
  const turning = async () => {
    await menuButton.click();
    const moving = await menuButton.evaluate((e) => e.getAnimations({ subtree: true }).length);
    await menuButton.click();
    return moving;
  };
  expect((await turning()) === 0, "the menu button moves although the device asks for less motion");

  // The theme and the motion a visitor chose are there on the next page, from the first frame.
  const chosen = () =>
    page.evaluate(() => ({
      theme: document.documentElement.dataset.theme,
      motion: document.documentElement.dataset.motion,
    }));
  const isDark = () => page.evaluate(() => getComputedStyle(document.documentElement).colorScheme === "dark");
  await page.emulateMedia({ colorScheme: "dark" });
  expect(await isDark(), "the site stays light on a device that is set to dark");
  await page.getByRole("button", { name: controls.toLight }).press("Enter");
  expect(!(await isDark()), "the button in the header does not switch to light colors");
  await page.emulateMedia({ colorScheme: "light" });
  await page.getByRole("button", { name: controls.toDark }).press("Enter");
  expect(await isDark(), "the button in the header does not switch to dark colors");
  expect((await chosen()).motion === "still", "the page moves although the device asks it not to");
  await page.getByRole("button", { name: controls.allowMotion }).press("Enter");
  await page.goto(`${siteUrl}/`, { waitUntil: "commit" });
  await page.waitForFunction(() => document.body);
  const kept = await chosen();
  expect(
    kept.theme === themes[1].id && kept.motion === "full",
    `a choice is lost on the next page: ${JSON.stringify(kept)}`,
  );
  await page.waitForLoadState("networkidle");
  expect((await turning()) > 0, "the lines of the menu button do not turn into an X");
  await page.getByRole("button", { name: controls.stopMotion }).press("Enter");
  expect(
    (await page.evaluate(() => document.getAnimations().length)) === 0,
    "something still moves after all motion was stopped",
  );

  // On a computer the whole menu is in the header, and the menu button is gone.
  await page.setViewportSize({ width: 1280, height: 900 });
  expect(
    !(await page.getByRole("button", { name: controls.menu }).isVisible()),
    "a wide screen shows the menu button too",
  );
  await page.keyboard.press("Home");
  await page.getByRole("link", { name: siteName }).first().focus();
  await page.keyboard.press("Tab");
  expect(
    (await focused()) === menuItems[0].label,
    `Tab goes from the name of the site to "${await focused()}", not to the menu`,
  );
  await page.setViewportSize({ width: 390, height: 844 });

  for (const route of routes) {
    await page.goto(siteUrl + route, { waitUntil: "load" });
    const mouseOnly = await page.evaluate(() =>
      [...document.querySelectorAll("main *")]
        .filter(
          (e) =>
            getComputedStyle(e).cursor === "pointer" &&
            !e.closest("a[href], button, input, select, summary, label, [tabindex]:not([tabindex='-1'])") &&
            !e.querySelector("a[href], button"),
        )
        .map((e) => e.textContent.trim().slice(0, 40)),
    );
    expect(!mouseOnly.length, `${route}: only a mouse can press "${mouseOnly[0]}"`);
  }
  await context.close();

  // Some browsers let no website remember anything. The buttons still work there, until the page is left.
  const forgetful = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await forgetful.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get: () => {
        throw new DOMException("blocked", "SecurityError");
      },
    }),
  );
  const other = await forgetful.newPage();
  const faults = [];
  other.on("pageerror", (error) => faults.push(error.message));
  await other.goto(`${siteUrl}/`, { waitUntil: "networkidle" });
  await other.getByRole("button", { name: controls.toDark }).press("Enter");
  expect(
    (await other.evaluate(() => getComputedStyle(document.documentElement).colorScheme)) === "dark",
    "the theme button does nothing when the browser blocks storage",
  );
  expect(!faults.length, `with storage blocked: ${faults[0]}`);
  await forgetful.close();
  return problems;
}
