// Part of check-a11y.mjs: what moves can be stilled, is behind everything, and pushes nothing around.
import { controls } from "../../src/content/every-page.ts";

const PAGES = ["/", "/about/", "/links/"];

/** The names of the animations that are running. Those tied to scrolling do not run by themselves. */
const moving = (page) =>
  page.evaluate(() =>
    document
      .getAnimations()
      .filter(
        (a) =>
          a.playState === "running" &&
          a.timeline === document.timeline &&
          a.effect.getComputedTiming().iterations === Infinity,
      )
      .map((a) => a.animationName),
  );

export async function checkMovement(browser, url) {
  const problems = [];
  const open = async (path, options) => {
    const page = await (await browser.newContext(options)).newPage();
    await page.addInitScript(() => {
      window.shifts = 0;
      new PerformanceObserver((list) => list.getEntries().forEach((e) => (window.shifts += e.value))).observe({
        type: "layout-shift",
        buffered: true,
      });
    });
    await page.goto(url + path, { waitUntil: "load" });
    return page;
  };
  for (const path of PAGES)
    for (const width of [320, 1280]) {
      const where = `${path} (${width} px)`;
      const viewport = { width, height: 800 };
      const expect = (ok, message) => ok || problems.push(`${where}: ${message}`);

      const calm = await open(path, { viewport, reducedMotion: "reduce" });
      expect(
        (await calm.evaluate(() => document.getAnimations().length)) === 0,
        "something moves although the device asks for less motion",
      );
      // Without scripts there is no such mark on the page, and the device alone decides.
      await calm.evaluate(() => delete document.documentElement.dataset.motion);
      expect(
        (await calm.evaluate(() => document.getAnimations().length)) === 0,
        "without scripts, something moves although the device asks for less motion",
      );
      await calm.context().close();

      const page = await open(path, { viewport, reducedMotion: "no-preference" });
      expect((await moving(page)).length > 0, "the light behind the page does not move");
      await page.waitForTimeout(1500);
      expect((await page.evaluate(() => window.shifts)) < 0.01, "something on the page jumps");
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        "the page can be moved sideways",
      );
      const hit = await page.evaluate(() => {
        const steps = [...Array(12).keys()].map((i) => (i + 0.5) / 12);
        return steps.some((x) =>
          steps.some((y) => document.elementFromPoint(x * innerWidth, y * innerHeight)?.closest(".ambient")),
        );
      });
      expect(!hit, "the light behind the page takes clicks");
      await page.getByRole("button", { name: controls.stopMotion }).click();
      expect(
        (await page.evaluate(() => document.getAnimations().length)) === 0,
        "something moves after the button in the footer was pressed",
      );
      await page.context().close();
    }
  return problems;
}
