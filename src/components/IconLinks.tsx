import Link from "next/link";
import { outsideLink } from "@/components/ButtonLink";

/** Short links with an icon, side by side. For ways to reach Kas; use <Cards> where each needs a sentence. */
export default function IconLinks({ links }: { links: { title: string; icon: string; link: string }[] }) {
  return (
    <ul className="icon-links">
      {links.map(({ title, icon, link }) => (
        <li key={title}>
          <Link href={link} className="button-quiet" {...outsideLink(link)}>
            <i className={icon} aria-hidden="true" />
            <span>{title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
