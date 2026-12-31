import SiteLink from "@/components/SiteLink";
import type { ShownLink } from "@/lib/links";

/** Large buttons under each other, easy to press with a thumb. The first one is filled. */
export default function LinkButtons({ links }: { links: Pick<ShownLink, "label" | "link" | "text" | "icon">[] }) {
  return (
    <ul className="link-buttons">
      {links.map(({ label, link, text, icon }) => (
        <li key={link} className="rises">
          <SiteLink href={link}>
            {icon && <i className={icon} aria-hidden="true" />}
            <span className="words">
              <span>{label}</span>
              {text && <span className="only-heard">: </span>}
              {text && <small>{text}</small>}
            </span>
          </SiteLink>
        </li>
      ))}
    </ul>
  );
}
