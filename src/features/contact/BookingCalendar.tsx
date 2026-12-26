"use client";

import { useRef } from "react";
import Script from "next/script";

type Calendly = { initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void };

/** The Calendly booking calendar. The only outside script on the site, loaded on this page alone. */
export default function BookingCalendar({ url }: { url: string }) {
  const box = useRef<HTMLDivElement>(null);
  // onReady also runs when a visitor comes back to this page, when the script itself does nothing any more.
  const show = () => {
    const { Calendly } = window as typeof window & { Calendly?: Calendly };
    if (box.current && !box.current.hasChildNodes()) Calendly?.initInlineWidget({ url, parentElement: box.current });
  };
  return (
    <>
      <div ref={box} className="calendar" />
      <Script src="https://assets.calendly.com/assets/external/widget.js" onReady={show} />
    </>
  );
}
