import ButtonLink from "@/components/ButtonLink";
import Section from "@/components/Section";
import { homeCopy } from "@/content/home";
import { siteImages } from "@/content/images";
import { readingsCopy } from "@/content/readings";
import PhotoTop from "./PhotoTop";
import ReadingCards from "./ReadingCards";

export default function HomePage() {
  return (
    <>
      <PhotoTop title={homeCopy.title} photo={siteImages.home} />

      <Section id="readings" centred heading={readingsCopy.heading} text={readingsCopy.text}>
        <ReadingCards />
      </Section>

      <Section band sideBySide heading={homeCopy.aboutHeading} text={homeCopy.aboutText}>
        <div className="with-button">
          <ButtonLink quiet label={homeCopy.aboutButton} about={homeCopy.aboutHeading} href="/about" />
        </div>
      </Section>

      <Section centred heading={homeCopy.connectHeading} text={homeCopy.connectText}>
        <div className="with-button">
          <ButtonLink label={homeCopy.connectButton} href="/contact" />
        </div>
      </Section>
    </>
  );
}
