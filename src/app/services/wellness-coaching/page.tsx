import { wellnessCoaching } from "@/content/services";
import WellnessCoachingPage from "@/features/services/WellnessCoachingPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/services/wellness-coaching/", wellnessCoaching.title, wellnessCoaching.tagline);

export default function Page() {
  return <WellnessCoachingPage />;
}
