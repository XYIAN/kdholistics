"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";
import { contactCopy } from "@/content/contact";

type Calendly = { initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void };

const PATIENCE = 12_000;

/** Calendly takes the colours of its page from the address, without the "#". */
const inThemeColours = (url: string) => {
  const colours = getComputedStyle(document.documentElement);
  const address = new URL(url);
  for (const [name, token] of [["background_color", "--surface"], ["text_color", "--text"], ["primary_color", "--link"]])
    address.searchParams.set(name, colours.getPropertyValue(token).trim().replace("#", ""));
  return address.href;
};

/** The Calendly booking calendar. The only outside script on the site, loaded on this page alone. */
export default function BookingCalendar({ url }: { url: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "shown" | "failed">("loading");

  // Also runs when a visitor comes back to this page, when the script itself does nothing any more.
  const show = useCallback(() => {
    const { Calendly } = window as typeof window & { Calendly?: Calendly };
    if (!box.current || !Calendly) return;
    box.current.replaceChildren();
    Calendly.initInlineWidget({ url: inThemeColours(url), parentElement: box.current });
    box.current.querySelector("iframe")?.addEventListener("load", () => setState("shown"));
  }, [url]);

  useEffect(() => {
    // Another theme needs another address.
    const theme = new MutationObserver(show);
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    const giveUp = setTimeout(() => setState((now) => (now === "loading" ? "failed" : now)), PATIENCE);
    return () => {
      theme.disconnect();
      clearTimeout(giveUp);
    };
  }, [show]);

  return (
    <div className="calendar needs-script" data-state={state}>
      <div ref={box} className="calendar-page" />
      <p className="calendar-note" role="status">
        {state === "loading" && (
          <>
            <i className="pi pi-spinner pi-spin" aria-hidden="true" />
            {contactCopy.calendarLoading}
          </>
        )}
        {state === "failed" && contactCopy.calendarFailed}
      </p>
      <Script src="https://assets.calendly.com/assets/external/widget.js" onReady={show} onError={() => setState("failed")} />
    </div>
  );
}
