"use client";

import { useSyncExternalStore } from "react";
import ButtonLink from "@/components/ButtonLink";
import Card, { Cards } from "@/components/Card";
import MoonPhases from "@/components/MoonPhases";
import Section from "@/components/Section";
import { events, eventsCopy, type Event } from "@/content/events";
import { dayInWords, sortEvents, today } from "@/lib/events";

const never = () => () => {};

const Facts = ({ date, lastDay, time }: Event) => (
  <ul className="card-facts">
    <li>
      <i className="pi pi-calendar" aria-hidden="true" />
      {dayInWords(date, lastDay)}
    </li>
    <li>
      <i className="pi pi-clock" aria-hidden="true" />
      {time}
    </li>
  </ul>
);

/** The page is built once and visited for months, so the visitor's browser looks at the date again. */
export default function EventLists({ builtOn }: { builtOn: string }) {
  const now = useSyncExternalStore(
    never,
    () => today(new Date()),
    () => builtOn,
  );
  const { upcoming, past } = sortEvents(events, now);
  return (
    <>
      <Section>
        {upcoming.length ? (
          <Cards layout="pairs">
            {upcoming.map((event) => (
              <Card key={event.date + event.title} level={2} title={event.title}>
                <Facts {...event} />
                <p>{event.description}</p>
                <ButtonLink
                  label={eventsCopy.button}
                  about={event.title}
                  icon="pi pi-calendar-plus"
                  href={event.link ?? "/contact"}
                />
              </Card>
            ))}
          </Cards>
        ) : (
          <div className="nothing-yet">
            <MoonPhases />
            <h2>{eventsCopy.noneTitle}</h2>
            <p>{eventsCopy.noneText}</p>
            <ButtonLink label={eventsCopy.noneButton} icon="pi pi-calendar-plus" href="/contact" />
          </div>
        )}
      </Section>
      {past.length > 0 && (
        <Section band heading={eventsCopy.pastHeading}>
          <Cards layout="pairs">
            {past.map((event) => (
              <Card key={event.date + event.title} title={event.title}>
                <Facts {...event} />
                <p>{event.description}</p>
              </Card>
            ))}
          </Cards>
        </Section>
      )}
    </>
  );
}
