interface SectionProps {
  /** For links that lead to this part of the page: "/#readings". */
  id?: string;
  heading?: string;
  text?: string | string[];
  /** The slightly different background, to set a part apart from its neighbours. */
  band?: boolean;
  /** Heading on the left and the rest on the right, where there is room. */
  sideBySide?: boolean;
  /** In the middle of the page. */
  centred?: boolean;
  children?: React.ReactNode;
}

/** One part of a page. */
export default function Section({ id, heading, text = [], band, sideBySide, centred, children }: SectionProps) {
  return (
    <section id={id} className={band ? "section band" : "section"}>
      <div className={`inside rises ${sideBySide ? "side-by-side" : ""} ${centred ? "centred" : ""}`}>
        {heading && <h2>{heading}</h2>}
        <div>
          {[text].flat().map((paragraph) => (
            <p key={paragraph} className="lead">
              {paragraph}
            </p>
          ))}
          {children}
        </div>
      </div>
    </section>
  );
}
