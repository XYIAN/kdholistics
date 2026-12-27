import Link from "next/link";
import { leavesText } from "@/content/every-page";

interface SiteLinkProps extends Omit<React.ComponentProps<typeof Link>, "href"> {
  href: string;
  /** Heard after the words of a link that leaves the site, when there is more to say than "opens in a new tab". */
  opens?: string;
}

/**
 * Every link that is not certain to stay on this site. One to another website opens in a new tab, and says so
 * before the click: with a mark, and in words for screen readers. Pages here, mail and phone links stay as they are.
 */
export default function SiteLink({ href, opens = leavesText, children, ...rest }: SiteLinkProps) {
  if (!/^https?:/.test(href))
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  return (
    <Link href={href} {...rest} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="only-heard">, {opens}</span>
      <i className="leaves pi pi-external-link" aria-hidden="true" />
    </Link>
  );
}
