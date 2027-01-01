const DAY = 24 * 60 * 60 * 1000;

/** One for each day of the visitor's calendar, in the order of the list, then from the start again. */
export function quoteFor<Quote>(quotes: Quote[], now: Date): Quote | undefined {
  // Counted in UTC, where every day has 24 hours.
  const day = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY;
  return quotes[day % quotes.length];
}

/** The lines of a verse, which are written with " / " between them. */
export const linesOf = (text: string) => text.split(" / ");
