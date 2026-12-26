import PageTop from "@/components/PageTop";
import { eventsCopy } from "@/content/events";
import { today } from "@/lib/events";
import EventLists from "./EventLists";

export default function EventsPage() {
  return (
    <>
      <PageTop title={eventsCopy.title} lead={eventsCopy.tagline} />
      <EventLists builtOn={today(new Date())} />
    </>
  );
}
