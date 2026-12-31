"use client";

import { Fragment, useRef, useState } from "react";
import Butterfly from "@/components/Butterfly";
import { type Quote, quotes, quotesCopy } from "@/content/quotes";
import { linesOf, quoteFor } from "@/lib/quotes";

/** A button, and a butterfly somewhere on the page, that both open the quote of the day. The button is there because a moving thing is hard to press. */
export default function QuoteOfTheDay() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [quote, setQuote] = useState<Quote>();
  if (!quotes.length) return null;

  const open = (button: HTMLButtonElement) => {
    opener.current = button;
    setQuote(quoteFor(quotes, new Date()));
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  /** Browsers say this late. By then the visitor may have gone on. In Safari the focus may still be in the closed quote. */
  const closed = () => {
    const at = document.activeElement;
    if (!at || at === document.body || dialog.current?.contains(at)) opener.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <button type="button" className="button-quiet needs-script" onClick={(event) => open(event.currentTarget)}>
        {quotesCopy.title}
      </button>
      <Butterfly label={quotesCopy.title} onPress={open} />
      {/* The browser's own dialog keeps the focus inside, and closes with Escape or a click beside it. Some browsers do not give the focus back. */}
      <dialog ref={dialog} className="quote" aria-labelledby="quote-title" onClose={closed} closedby="any">
        <div className="paper">
          <button type="button" className="button-icon" onClick={close}>
            <i className="pi pi-times" aria-hidden="true" />
            <span className="only-heard">{quotesCopy.close}</span>
          </button>
          <h2 id="quote-title">{quotesCopy.title}</h2>
          <blockquote>
            {linesOf(quote?.text ?? "").map((line, i) => (
              <Fragment key={line}>
                {i > 0 && <br />}
                {line}
              </Fragment>
            ))}
          </blockquote>
          <p className="by">
            {quote?.by}
            {quote?.from && <span>{quote.from}</span>}
          </p>
        </div>
      </dialog>
    </>
  );
}
