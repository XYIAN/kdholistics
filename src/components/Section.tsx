interface SectionProps {
  heading?: string;
  text?: string | string[];
  /** The slightly different background, to set a part apart from its neighbours. */
  band?: boolean;
  /** Heading on the left and the rest on the right, where there is room. */
  sideBySide?: boolean;
  children?: React.ReactNode;
}

/** One part of a page. */
export default function Section({ heading, text = [], band, sideBySide, children }: SectionProps) {
  return (
    <section className={band ? "section band" : "section"}>
      <div className={`inside rises ${sideBySide ? "side-by-side" : ""}`}>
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
