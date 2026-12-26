import { tagline, title } from "@/content/credentials";
import CredentialsPage from "@/features/credentials/CredentialsPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/credentials/", title, tagline);

export default function Page() {
  return <CredentialsPage />;
}
