"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";
import { contactCopy } from "@/content/contact";

type Calendly = { initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void };

const PATIENCE = 12_000;

/** The Calendly booking calendar. The only outside script on the site, loaded on this page alone. */
export default function BookingCalendar({ url }: { url: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "shown" | "failed">("loading");
  const [height, setHeight] = useState<number>();

  // Also runs when a visitor comes back to this page, when the script itself does nothing any more.
  const show = useCallback(() => {
    const { Calendly } = window as typeof window & { Calendly?: Calendly };
    if (!box.current || !Calendly || box.current.hasChildNodes()) return;
    Calendly.initInlineWidget({ url, parentElement: box.current });
    box.current.querySelector("iframe")?.addEventListener("load", () => setState("shown"));
  }, [url]);

  useEffect(() => {
    // Calendly says how tall its page is, each time it changes.
    const listen = ({ origin, data }: MessageEvent) => {
      const tall = origin === "https://calendly.com" && data?.event === "calendly.page_height" ? parseInt(data.payload?.height) : 0;
      if (tall > 0) setHeight(Math.min(Math.max(tall, 320), 1400));
    };
    window.addEventListener("message", listen);
    const giveUp = setTimeout(() => setState((now) => (now === "loading" ? "failed" : now)), PATIENCE);
    return () => {
      window.removeEventListener("message", listen);
      clearTimeout(giveUp);
    };
  }, []);

  return (
    <div className="calendar needs-script" data-state={state}>
      <div ref={box} className="calendar-page" style={{ height }} />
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
