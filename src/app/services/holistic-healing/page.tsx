import { holisticHealing as content } from "@/content/services";
import ServicePage from "@/features/services/ServicePage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/services/holistic-healing/", content.title, content.tagline);

export default function Page() {
  return <ServicePage content={content} />;
}
