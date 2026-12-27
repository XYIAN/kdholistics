import SiteLink from "@/components/SiteLink";
import type { ShownLink } from "@/lib/links";

/** A few well-known places: round buttons beside each other, with a word under each. */
export default function LinkIcons({ links }: { links: Pick<ShownLink, "label" | "link" | "icon">[] }) {
  return (
    <ul className="link-icons">
      {links.map(({ label, link, icon }) => (
        <li key={link}>
          <SiteLink href={link}>
            <i className={`round ${icon}`} aria-hidden="true" />
            <span>{label}</span>
          </SiteLink>
        </li>
      ))}
    </ul>
  );
}
