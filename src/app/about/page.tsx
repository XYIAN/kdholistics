import { aboutCopy } from "@/content/about";
import AboutPage from "@/features/about/AboutPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/about/", aboutCopy.pageName, aboutCopy.summary);

export default function Page() {
  return <AboutPage />;
}
