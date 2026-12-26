import { energyWork } from "@/content/services";
import EnergyWorkPage from "@/features/services/EnergyWorkPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/services/energy-work/", energyWork.title, energyWork.tagline);

export default function Page() {
  return <EnergyWorkPage />;
}
