import { tagline, title } from "@/content/links";
import LinksPage from "@/features/links/LinksPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/links/", title, tagline);

export default function Page() {
  return <LinksPage />;
}
