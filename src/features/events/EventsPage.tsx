import ButtonLink from "@/components/ButtonLink";
import Card, { Cards } from "@/components/Card";
import PageTop from "@/components/PageTop";
import Section from "@/components/Section";
import { EVENTS_LIST } from "@/constants/events";
import { eventsCopy } from "@/content/events-page";

export default function EventsPage() {
  return (
    <>
      <PageTop title={eventsCopy.title} lead={eventsCopy.tagline} />
      <Section>
        <Cards layout="pairs">
          {EVENTS_LIST.map((event) => (
            <Card key={event.eventId} level={2} title={event.title}>
              <ul className="card-facts">
                <li>
                  <i className="pi pi-calendar" aria-hidden="true" />
                  {event.date}
                </li>
                <li>
                  <i className="pi pi-clock" aria-hidden="true" />
                  {event.time}
                </li>
              </ul>
              <p>{event.description}</p>
              <ButtonLink label={eventsCopy.button} about={event.title} icon="pi pi-calendar-plus" href={event.link} />
            </Card>
          ))}
        </Cards>
      </Section>
    </>
  );
}
