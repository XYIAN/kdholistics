import Link from "next/link";
import { outsideLink } from "@/components/ButtonLink";
import type { Channel } from "@/content/contact-details";

/** Short links with an icon, side by side. For ways to reach Kas; use <Cards> where each needs a sentence. */
export default function IconLinks({ links }: { links: Channel[] }) {
  return (
    <ul className="icon-links">
      {links.map(({ name, icon, link }) => (
        <li key={name}>
          <Link href={link} className="button-quiet" {...outsideLink(link)}>
            <i className={icon} aria-hidden="true" />
            <span>{name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
