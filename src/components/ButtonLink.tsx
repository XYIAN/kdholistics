import type { CSSProperties } from "react";
import Link from "next/link";

interface ButtonLookProps {
  label?: string;
  /** A PrimeIcons class, such as "pi pi-calendar". */
  icon?: string;
  /** No background, only the words. */
  text?: boolean;
  outlined?: boolean;
  className?: string;
  style?: CSSProperties;
}

interface ButtonLinkProps extends ButtonLookProps {
  href: string;
  /** Needed when there is an icon and no label. */
  "aria-label"?: string;
}

const isOutside = (href: string) => /^https?:/.test(href);

/** Attributes for a link that leaves the site: it opens in a new tab. Pages here, mail and phone links do not. */
export const outsideLink = (href: string) => (isOutside(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});

const lookClass = ({ label, text, outlined, className }: ButtonLookProps) =>
  ["p-button p-component", !label && "p-button-icon-only", text && "p-button-text", outlined && "p-button-outlined", className]
    .filter(Boolean)
    .join(" ");

const Inside = ({ label, icon }: ButtonLookProps) => (
  <>
    {icon && <span className={`p-button-icon p-c ${label ? "p-button-icon-left " : ""}${icon}`} aria-hidden="true" />}
    {label && <span className="p-button-label p-c">{label}</span>}
  </>
);

/** Goes somewhere, and looks like a PrimeReact button. Use PrimeReact's own Button only for things that act on the page. */
export default function ButtonLink({ href, style, "aria-label": ariaLabel, ...look }: ButtonLinkProps) {
  return (
    <Link href={href} className={lookClass(look)} style={style} aria-label={ariaLabel} {...outsideLink(href)}>
      <Inside {...look} />
    </Link>
  );
}

/** The same look inside a card that is a link as a whole. */
export const ButtonLook = ({ style, ...look }: ButtonLookProps) => (
  <span className={lookClass(look)} style={style}>
    <Inside {...look} />
  </span>
);
