"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";
import { contactCopy } from "@/content/contact";
import { log } from "@/lib/log";

type Calendly = { initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void };

const PATIENCE = 12_000;

/** The Calendly booking calendar. The only outside script on the site, loaded on this page alone. */
export default function BookingCalendar({ url }: { url: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "shown" | "failed">("loading");
  const [height, setHeight] = useState<number>();

  // onReady and onLoad both call this: next/script leaves one of them out when a visitor comes back to this page.
  const show = useCallback(() => {
    const { Calendly } = window as typeof window & { Calendly?: Calendly };
    if (box.current && Calendly && !box.current.hasChildNodes()) Calendly.initInlineWidget({ url, parentElement: box.current });
  }, [url]);

  const fail = () => {
    log("calendar script missing");
    setState("failed");
  };

  useEffect(() => {
    // Calendly says how tall its page is, each time it changes. Only then is it really there:
    // a frame also counts as loaded when all it shows is an error.
    let heard = false;
    let shown = false;
    const listen = ({ origin, data }: MessageEvent) => {
      if (origin !== "https://calendly.com" || !String(data?.event).startsWith("calendly.")) return;
      heard = true;
      const tall = data.event === "calendly.page_height" ? parseInt(data.payload?.height) : 0;
      if (!(tall > 0)) return;
      if (!shown) log("calendar shown", { height: tall });
      shown = true;
      setHeight(Math.min(Math.max(tall, 320), 1400));
      setState("shown");
    };
    window.addEventListener("message", listen);
    const giveUp = setTimeout(() => {
      if (shown) return;
      log("calendar gave up", { heard });
      setState(heard ? "shown" : "failed");
    }, PATIENCE);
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
      <Script src="https://assets.calendly.com/assets/external/widget.js" onReady={show} onLoad={show} onError={fail} />
    </div>
  );
}
