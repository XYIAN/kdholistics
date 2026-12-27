import SiteLink from "@/components/SiteLink";

interface ButtonLinkProps {
  href: string;
  label: string;
  /** Only heard by screen readers, where several buttons on a page have the same words: "Reserve Your Space: Full Moon Circle". */
  about?: string;
  /** A PrimeIcons class, such as "pi pi-calendar". */
  icon?: string;
  /** An outline instead of a filled button, for what is not the main thing to do on a page. */
  quiet?: boolean;
  /** Heard at the end, for a button to another website: "opens Kas’s shop in a new tab". Has words of its own without it. */
  opens?: string;
}

/** Goes somewhere, and looks like a button. */
export default function ButtonLink({ href, label, about, icon, quiet, opens }: ButtonLinkProps) {
  return (
    <SiteLink href={href} opens={opens} className={quiet ? "button-quiet" : "button"}>
      {icon && <i className={icon} aria-hidden="true" />}
      <span>
        {label}
        {about && <span className="only-heard">: {about}</span>}
      </span>
    </SiteLink>
  );
}
