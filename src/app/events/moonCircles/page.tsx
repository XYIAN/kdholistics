import { moonCircleCeremonies } from "@/content/moon-circles";
import { MoonCirclesPage } from "@/features/events/moonCircles/MoonCirclesPage";
import { pageMetadata } from "@/lib/metadata";

// Lower case here: the live site sends /events/moonCircles/ on to this address.
export const metadata = pageMetadata("/events/mooncircles/", moonCircleCeremonies.title, moonCircleCeremonies.intro);

export default function Page() {
  return <MoonCirclesPage />;
}
