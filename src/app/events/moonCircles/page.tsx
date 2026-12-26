import { moonCircleCeremonies } from "@/content/moon-circles";
import { MoonCirclesPage } from "@/features/events/moonCircles/MoonCirclesPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/events/moonCircles/", moonCircleCeremonies.title, moonCircleCeremonies.intro);

export default function Page() {
  return <MoonCirclesPage />;
}
