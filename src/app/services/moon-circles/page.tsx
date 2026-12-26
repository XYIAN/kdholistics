import { moonCircles } from "@/content/moon-circles";
import MoonCirclesServicePage from "@/features/services/MoonCirclesServicePage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/services/moon-circles/", moonCircles.title, moonCircles.tagline);

export default function Page() {
  return <MoonCirclesServicePage />;
}
