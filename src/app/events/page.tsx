import { eventsCopy } from "@/content/events-page";
import EventsPage from "@/features/events/EventsPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/events/", eventsCopy.title, eventsCopy.tagline);

export default function Page() {
  return <EventsPage />;
}
