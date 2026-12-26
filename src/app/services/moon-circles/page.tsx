import { moonCircles as content } from "@/content/moon-circles";
import ServicePage from "@/features/services/ServicePage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/services/moon-circles/", content.title, content.tagline);

export default function Page() {
  return <ServicePage content={content} moon />;
}
