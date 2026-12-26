import { aboutCopy } from "@/content/about";
import AboutPage from "@/features/about/AboutPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/about/", aboutCopy.title, aboutCopy.tagline);

export default function Page() {
  return <AboutPage />;
}
