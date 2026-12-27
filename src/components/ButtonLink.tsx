import Link from "next/link";

/** Attributes for a link that leaves the site: it opens in a new tab. Pages here, mail and phone links do not. */
export const outsideLink = (href: string) => (/^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});

interface ButtonLinkProps {
  href: string;
  label: string;
  /** Only heard by screen readers, where several buttons on a page have the same words: "Reserve Your Space: Full Moon Circle". */
  about?: string;
  /** A PrimeIcons class, such as "pi pi-calendar". */
  icon?: string;
  /** An outline instead of a filled button, for what is not the main thing to do on a page. */
  quiet?: boolean;
}

/** Goes somewhere, and looks like a button. */
export default function ButtonLink({ href, label, about, icon, quiet }: ButtonLinkProps) {
  return (
    <Link href={href} className={quiet ? "button-quiet" : "button"} {...outsideLink(href)}>
      {icon && <i className={icon} aria-hidden="true" />}
      <span>
        {label}
        {about && <span className="only-heard">: {about}</span>}
      </span>
    </Link>
  );
}
