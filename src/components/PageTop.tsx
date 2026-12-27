import Image from "next/image";
import Link from "next/link";

interface PageTopProps {
  title: string;
  /** The line or lines under the title. */
  lead: string | string[];
  /** A round picture beside the title, from src/content/images.ts; "moon" draws a moon in the colours of the theme. */
  picture?: { src: string; alt: string } | "moon";
  /** A way back to the page this one belongs to. */
  back?: { href: string; label: string };
  /** What comes under the words, such as a button. */
  children?: React.ReactNode;
}

/** The first thing on every page. */
export default function PageTop({ title, lead, picture, back, children }: PageTopProps) {
  return (
    <header className={`page-top ${picture ? "with-picture" : ""}`}>
      <div className="inside">
        <div>
          {back && (
            <Link href={back.href} className="back">
              <i className="pi pi-arrow-left" aria-hidden="true" />
              {back.label}
            </Link>
          )}
          <h1>{title}</h1>
          {[lead].flat().map((line) => (
            <p key={line} className="lead">
              {line}
            </p>
          ))}
          {children && <div className="with-button">{children}</div>}
        </div>
        {picture && (
          <div className="moon">{picture === "moon" ? <div className="drawn-moon" /> : <Image src={picture.src} alt={picture.alt} width={352} height={352} priority />}</div>
        )}
      </div>
    </header>
  );
}
