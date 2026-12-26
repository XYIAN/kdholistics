import { homeCopy } from "@/content/home";
import HomePage from "@/features/home/HomePage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/", homeCopy.pageName, homeCopy.pageText);

export default function Page() {
  return <HomePage />;
}
