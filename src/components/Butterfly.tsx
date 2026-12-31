"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { type Box, freeSpots } from "@/lib/free-spots";
import { motionAllowed } from "@/lib/motion";

const SIZE = 48;
/** Air around it. */
const ROOM = 6;
/** As long as the flight in src/styles/components/_quote.scss. */
const FLIGHT = 4500;
/** It leaves a place after this long, if nobody is about to press it. */
const REST = 24000;

/** Everything a visitor reads, looks at or presses, as it lies on the screen now. */
function whatIsThere(butterfly: Element): Box[] {
  const shown = (e: Element | null) => e && !butterfly.contains(e) && e.checkVisibility?.({ visibilityProperty: true });
  const things = [...document.querySelectorAll("img, a, button, .card")]
    .filter(shown)
    .map((e) => e.getBoundingClientRect());
  const range = document.createRange();
  const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    if (!texts.currentNode.nodeValue?.trim() || !shown(texts.currentNode.parentElement)) continue;
    range.selectNodeContents(texts.currentNode);
    things.push(...range.getClientRects());
  }
  return things.map(({ left, top, right, bottom }) => ({
    left: left - ROOM,
    top: top - ROOM,
    right: right + ROOM,
    bottom: bottom + ROOM,
  }));
}

/**
 * Flies behind the words and lands only where nothing is, so it is never in the way. It lies on the page, not on the
 * screen: while someone scrolls it stays with the words it sat beside, and comes after them later.
 */
export default function Butterfly({ label, onPress }: { label: string; onPress: (button: HTMLButtonElement) => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const it = ref.current!;
    const main = document.getElementById("content")!;
    let timer = 0;
    let at: { x: number; y: number } | undefined;
    const after = (ms: number, next: () => void) => {
      clearTimeout(timer);
      timer = window.setTimeout(next, ms);
    };

    const view = () => ({
      left: 0,
      top: document.querySelector(".site-header")!.getBoundingClientRect().bottom,
      right: document.documentElement.clientWidth,
      bottom: innerHeight,
    });
    const isFree = () =>
      at &&
      at.y + SIZE <= document.body.offsetHeight &&
      freeSpots(
        { left: at.x, right: at.x + SIZE, top: at.y - scrollY, bottom: at.y - scrollY + SIZE },
        whatIsThere(it),
        SIZE,
      ).length > 0;
    const isSeen = () => at && at.y - scrollY >= view().top && at.y - scrollY + SIZE <= innerHeight;
    const isWanted = () => it.matches(":hover, :focus") || document.querySelector("dialog[open]");

    const sit = () => {
      it.classList.remove("flying");
      after(REST, () => (motionAllowed() && !isWanted() ? fly() : look()));
    };
    const fly = () => {
      const spots = freeSpots(view(), whatIsThere(it), SIZE);
      const spot = spots[Math.floor(Math.random() * spots.length)];
      const first = !at || !spot;
      at = spot && { x: spot.x, y: spot.y + scrollY };
      it.classList.toggle("placed", Boolean(at));
      if (!at) return;
      it.style.transform = `translate(${at.x}px, ${at.y}px)`;
      if (first || !motionAllowed()) return sit();
      it.classList.add("flying");
      // The visitor may have opened something there in the meantime.
      after(FLIGHT, () => (isFree() ? sit() : fly()));
    };
    /** Something moved: the page, or what is on it. */
    const look = () => {
      if (!isWanted() && (!isFree() || (motionAllowed() && !isSeen()))) fly();
      else sit();
    };
    const lookSoon = () => {
      if (!it.classList.contains("flying")) after(350, look);
    };

    // Also says when it is there for the first time, when pictures and typefaces arrive, and when a topic is opened.
    const changes = new ResizeObserver(lookSoon);
    changes.observe(main);
    changes.observe(document.documentElement);
    addEventListener("scroll", lookSoon, { passive: true });
    return () => {
      clearTimeout(timer);
      changes.disconnect();
      removeEventListener("scroll", lookSoon);
      it.classList.remove("placed", "flying");
    };
  }, [pathname]);

  return (
    <button ref={ref} type="button" className="butterfly" onClick={(event) => onPress(event.currentTarget)}>
      <span className="only-heard">{label}</span>
      <svg viewBox="-24 -24 48 48" aria-hidden="true">
        {["left", "right"].map((side) => (
          <g key={side} transform={side === "left" ? "scale(-1 1)" : undefined}>
            <g className="wing">
              <path d="M1 -2C4 -14 14 -21 20 -17C24 -13 18 0 2 2Z" />
              <path d="M1 2C10 1 17 5 15 12C13 18 4 15 1 5Z" />
            </g>
          </g>
        ))}
        <path className="body" d="M0 -7V9M0 -7C-1 -11 -3 -13 -5 -14M0 -7C1 -11 3 -13 5 -14" />
      </svg>
    </button>
  );
}
