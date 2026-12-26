// What axe cannot see: whether the menu, and everything that looks clickable, works without a mouse.

/** @returns {Promise<string[]>} problems, empty when all is well */
export async function checkKeyboard(browser, siteUrl, routes) {
  const problems = [];
  const expect = (ok, message) => ok || problems.push(message);
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  const focused = () => page.evaluate(() => document.activeElement?.textContent?.trim() ?? "");
  const menuIsOpen = () => page.evaluate(() => Boolean(document.querySelector("dialog[open]")));

  await page.goto(`${siteUrl}/`, { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  expect((await focused()) === "Skip to content", `the first Tab lands on "${await focused()}", not on "Skip to content"`);
  await page.keyboard.press("Enter");
  expect(await page.evaluate(() => document.activeElement?.id === "content"), '"Skip to content" does not move the focus to the content');

  await page.getByRole("button", { name: "Open menu" }).focus();
  await page.keyboard.press("Enter");
  expect(await menuIsOpen(), "Enter on the menu button does not open the menu");
  // Focus may leave a dialog for the browser's own buttons, never for the page behind it.
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => document.activeElement === document.body || Boolean(document.activeElement?.closest("dialog[open]"))), "Tab leaves the open menu for the page behind it");
  }
  await page.keyboard.press("Escape");
  expect(!(await menuIsOpen()), "Escape does not close the menu");
  expect((await focused()) === "Open menu", "closing the menu does not give the focus back to its button");

  await page.keyboard.press("Enter");
  await page.locator("dialog[open]").getByRole("link", { name: "About" }).press("Enter");
  await page.waitForURL("**/about/");
  expect(!(await menuIsOpen()), "the menu stays open after following a link in it");
  expect((await page.locator('header nav [aria-current="page"]').first().textContent()) === "About", "the menu does not mark the page one is on");

  // The theme and the motion a visitor chose are there on the next page, from the first frame.
  const chosen = () => page.evaluate(() => ({ theme: document.documentElement.dataset.theme, motion: document.documentElement.dataset.motion }));
  await page.getByRole("button", { name: "Switch to light colors" }).press("Enter");
  expect((await chosen()).theme === "moonlit-light", "the button in the header does not switch to light colors");
  await page.getByRole("combobox", { name: "Colors" }).selectOption("sage-dark");
  expect((await chosen()).motion === "still", "the page moves although the device asks it not to");
  await page.getByRole("button", { name: "Turn motion on" }).press("Enter");
  await page.goto(`${siteUrl}/`, { waitUntil: "commit" });
  await page.waitForFunction(() => document.body);
  const kept = await chosen();
  expect(kept.theme === "sage-dark" && kept.motion === "full", `a choice is lost on the next page: ${JSON.stringify(kept)}`);
  await page.getByRole("button", { name: "Stop all motion" }).press("Enter");
  expect((await page.evaluate(() => document.getAnimations().length)) === 0, "something still moves after all motion was stopped");

  // On a computer the whole menu is in the header, and the menu button is gone.
  await page.setViewportSize({ width: 1280, height: 900 });
  expect(!(await page.getByRole("button", { name: "Open menu" }).isVisible()), "a wide screen shows the menu button too");
  await page.keyboard.press("Home");
  await page.getByRole("link", { name: "Holistic Kas" }).first().focus();
  await page.keyboard.press("Tab");
  expect((await focused()) === "About", `Tab goes from the name of the site to "${await focused()}", not to the menu`);
  await page.setViewportSize({ width: 390, height: 844 });

  for (const route of routes) {
    await page.goto(siteUrl + route, { waitUntil: "load" });
    const mouseOnly = await page.evaluate(() =>
      [...document.querySelectorAll("main *")]
        .filter((e) => getComputedStyle(e).cursor === "pointer" && !e.closest("a[href], button, input, select, summary, label, [tabindex]:not([tabindex='-1'])") && !e.querySelector("a[href], button"))
        .map((e) => e.textContent.trim().slice(0, 40)),
    );
    expect(!mouseOnly.length, `${route}: only a mouse can press "${mouseOnly[0]}"`);
  }
  await context.close();
  return problems;
}
