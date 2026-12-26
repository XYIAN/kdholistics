import { servicesOverview } from "@/content/services-overview";
import ServicesOverviewPage from "@/features/services/ServicesOverviewPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/services/", servicesOverview.title, servicesOverview.tagline);

export default function Page() {
  return <ServicesOverviewPage />;
}
