import { olderMoonCircles } from "@/content/moon-circles";
import OlderMoonCirclesPage from "@/features/services/OlderMoonCirclesPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/services/mooncircles/", olderMoonCircles.title, olderMoonCircles.tagline);

export default function Page() {
  return <OlderMoonCirclesPage />;
}
