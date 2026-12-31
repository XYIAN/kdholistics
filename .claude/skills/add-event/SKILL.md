---
name: add-event
description: Add, change or remove an event on this site's Events page. Use for "add a moon circle on January 3rd", "the date changed", "that event is over", "take the old events down" or "the class is full".
---

# Change the events

The list is `src/content/events.ts`, and the recipe is "Add an event" in [AGENTS.md](../../../AGENTS.md).

1. **Needed:** title, date with the year, start and end time, and a description. Ask for what is missing, in one message.
2. **Check the date.** If she gives a weekday, see that it fits the date. If the date has passed, ask.
3. **Order and old events** take care of themselves: the page sorts by date and moves an event to "Past events" the day after. Remove one only if she asks.
4. **More than one day,** such as a weekend retreat, is one entry with `lastDay`. **A date that repeats,** such as every full moon, needs one entry for each day.
5. **The Moon Circle event page** has its own date and place in `src/content/moon-circle-event.ts`. If the new event is a moon circle, ask whether that page should show the new date too.
6. **Check:** `npm run format && npm run lint && npm run typecheck && npm test && npm run build && node scripts/check-site.mjs`.
