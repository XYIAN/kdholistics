import { holisticHealing } from "@/content/services";
import HolisticHealingPage from "@/features/services/HolisticHealingPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/services/holistic-healing/", holisticHealing.title, holisticHealing.tagline);

export default function Page() {
  return <HolisticHealingPage />;
}
