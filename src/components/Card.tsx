import { Children } from "react";
import Link from "next/link";
import { outsideLink } from "@/components/ButtonLink";

/** `fours`: 1, 2 or 4 beside each other, if that leaves none over. `pairs`: 1 or 2. Otherwise as many as fit. */
export function Cards({ layout, children }: { layout?: "pairs" | "fours"; children: React.ReactNode }) {
  const fits = layout !== "fours" || Children.count(children) % 4 === 0;
  return <ul className={`cards ${layout && fits ? `in-${layout}` : ""}`}>{children}</ul>;
}

interface CardProps {
  title: string;
  text?: string;
  /** A PrimeIcons class, such as "pi pi-heart". */
  icon?: string;
  /** Makes the whole card a link. */
  href?: string;
  /** Words that say what the link does, such as "Learn More". */
  action?: string;
  /** Icon, words and an arrow in one row. */
  row?: boolean;
  /** 2 when the card stands right under the title of the page, 3 under a heading. */
  level?: 2 | 3;
  children?: React.ReactNode;
}

/** One entry in <Cards>. */
export default function Card({ title, text, icon, href, action, row, level = 3, children }: CardProps) {
  const Heading = `h${level}` as const;
  const words = (
    <>
      <Heading>
        {href ? (
          <Link href={href} className="card-link" {...outsideLink(href)}>
            {title}
          </Link>
        ) : (
          title
        )}
      </Heading>
      {text && <p>{text}</p>}
      {children}
    </>
  );
  return (
    <li className={`card rises ${row ? "as-row" : ""}`}>
      {icon && <i className={`card-icon ${icon}`} aria-hidden="true" />}
      {row ? <div className="card-words">{words}</div> : words}
      {action && <span className="card-action">{action}</span>}
      {row && <i className="card-arrow pi pi-arrow-right" aria-hidden="true" />}
    </li>
  );
}
