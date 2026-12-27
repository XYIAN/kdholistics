import Image from "next/image";
import SiteLink from "@/components/SiteLink";
import type { ShownLink } from "@/lib/links";

/** The link that matters most, large, with a picture. The whole box can be pressed. */
export default function LinkFeature({ links }: { links: Pick<ShownLink, "label" | "link" | "text" | "picture">[] }) {
  return (
    <ul className="link-features">
      {links.map(({ label, link, text, picture }) => (
        <li key={link} className="card">
          {picture && <Image src={picture.src} alt={picture.alt} width={860} height={860} />}
          <div>
            <h3>
              <SiteLink href={link} className="card-link">
                {label}
              </SiteLink>
            </h3>
            {text && <p>{text}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
