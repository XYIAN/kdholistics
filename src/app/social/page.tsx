import { socialCopy } from "@/content/social";
import SocialPage from "@/features/social/SocialPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/social/", socialCopy.title, socialCopy.subtitle);

export default function Page() {
  return <SocialPage />;
}
