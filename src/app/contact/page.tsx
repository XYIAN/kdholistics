import { contactCopy } from "@/content/contact";
import ContactPage from "@/features/contact/ContactPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/contact/", contactCopy.title, contactCopy.intro);

export default function Page() {
  return <ContactPage />;
}
