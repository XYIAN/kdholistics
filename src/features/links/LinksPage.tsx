import Image from "next/image";
import LinkButtons from "@/components/LinkButtons";
import LinkGroups from "@/components/LinkGroups";
import { channels } from "@/content/contact-details";
import { siteImages } from "@/content/images";
import { linkGroups, linksCopy, pageLinks } from "@/content/links";
import { withAddress } from "@/lib/links";

/** One column, as on a phone, because that is where people open it. */
export default function LinksPage() {
  return (
    <>
      <div className="links-page">
        <header>
          <Image src={siteImages.logo.src} alt={siteImages.logo.alt} width={860} height={860} priority />
          <h1>{linksCopy.title}</h1>
          <p className="lead">{linksCopy.tagline}</p>
        </header>
        <LinkButtons links={withAddress(pageLinks, channels)} />
      </div>
      <LinkGroups groups={linkGroups} />
    </>
  );
}
