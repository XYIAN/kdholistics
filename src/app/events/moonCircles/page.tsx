import { moonCircleEvent } from "@/content/moon-circle-event";
import MoonCircleEventPage from "@/features/events/MoonCircleEventPage";
import { pageMetadata } from "@/lib/metadata";

// Lower case here: the live site sends /events/moonCircles/ on to this address.
export const metadata = pageMetadata("/events/mooncircles/", moonCircleEvent.title, moonCircleEvent.intro);

export default function Page() {
  return <MoonCircleEventPage />;
}
