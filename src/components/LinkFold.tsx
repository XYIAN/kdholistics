"use client";

import { lazy, Suspense, useId } from "react";
import LinkRows from "@/components/LinkRows";
import type { ShownLink } from "@/lib/links";

interface LinkFoldProps {
  heading: string;
  text?: string;
  links: Pick<ShownLink, "label" | "link" | "icon">[];
}

const asInOtherGroups = {
  // The heading of a group is one for screen readers too, as the h2 of the other looks is.
  header: { role: "heading", "aria-level": 2 },
  // PrimeReact takes a closed part out of the page. It stays, hidden by _accordion.scss, so that search engines read it.
  transition: { unmountOnExit: false, timeout: 300 },
};

/** The Accordion comes with the first group that folds, not with every page that could have one. */
const Fold = lazy(async () => {
  const { Accordion, AccordionTab } = await import("primereact/accordion");
  return {
    default: function Fold({ id, heading, text, links }: LinkFoldProps & { id: string }) {
      return (
        <Accordion id={id} className="link-fold">
          <AccordionTab header={heading} pt={asInOtherGroups}>
            {text && <p>{text}</p>}
            <LinkRows links={links} />
          </AccordionTab>
        </Accordion>
      );
    },
  };
});

/** A heading that opens, with links under it. */
export default function LinkFold(props: LinkFoldProps) {
  // Without an id PrimeReact makes one up in the browser, and leaves the links out of the page until then.
  const id = useId();
  return (
    <Suspense>
      <Fold id={id} {...props} />
    </Suspense>
  );
}
