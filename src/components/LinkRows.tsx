import SiteLink from "@/components/SiteLink";
import type { ShownLink } from "@/lib/links";

/** Many links in little room: one line for each. */
export default function LinkRows({ links }: { links: Pick<ShownLink, "label" | "link" | "icon">[] }) {
  return (
    <ul className="link-rows">
      {links.map(({ label, link, icon }) => (
        <li key={link}>
          <SiteLink href={link}>
            {icon && <i className={icon} aria-hidden="true" />}
            <span>{label}</span>
          </SiteLink>
        </li>
      ))}
    </ul>
  );
}
