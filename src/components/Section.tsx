import MoonPhases from "@/components/MoonPhases";

interface SectionProps {
  heading?: string;
  text?: string | string[];
  /** The slightly different background, to set a part apart from its neighbours. */
  band?: boolean;
  /** Heading on the left and the rest on the right, where there is room. */
  sideBySide?: boolean;
  /** In the middle, under a row of moons. For the last words on a page. */
  centred?: boolean;
  children?: React.ReactNode;
}

/** One part of a page. */
export default function Section({ heading, text = [], band, sideBySide, centred, children }: SectionProps) {
  return (
    <section className={band ? "section band" : "section"}>
      <div className={`inside rises ${sideBySide ? "side-by-side" : ""} ${centred ? "centred" : ""}`}>
        {centred && <MoonPhases />}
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
