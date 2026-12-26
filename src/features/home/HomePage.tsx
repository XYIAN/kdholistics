import ButtonLink from "@/components/ButtonLink";
import Section from "@/components/Section";
import { homeCopy } from "@/content/home";
import { siteImages } from "@/content/images";
import { readingsCopy } from "@/content/readings";
import HeartBehind from "./HeartBehind";
import PhotoTop from "./PhotoTop";
import ReadingCards from "./ReadingCards";
import SocialPhotos from "./SocialPhotos";

export default function HomePage() {
  return (
    <>
      <PhotoTop title={homeCopy.title} photo={siteImages.home} />

      <Section id="readings" centred heading={readingsCopy.heading} text={readingsCopy.text}>
        <ReadingCards />
      </Section>

      <HeartBehind />
      <SocialPhotos />

      <Section centred heading={homeCopy.connectHeading} text={homeCopy.connectText}>
        <div className="with-button">
          <ButtonLink label={homeCopy.connectButton} href="/contact" />
        </div>
      </Section>
    </>
  );
}
