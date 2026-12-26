import ButtonLink from "@/components/ButtonLink";
import Card, { Cards } from "@/components/Card";
import Section from "@/components/Section";
import { homeCopy, homeServices } from "@/content/home";
import { siteImages } from "@/content/images";
import PhotoTop from "./PhotoTop";

export default function HomePage() {
  return (
    <>
      <PhotoTop title={homeCopy.title} photo={siteImages.home} />

      <Section heading={homeCopy.servicesHeading}>
        <Cards layout="fours">
          {homeServices.map(({ slug, title, tagline, onHome, icon }) => (
            <Card key={slug} title={title} text={onHome ?? tagline} icon={icon} href={`/services/${slug}`} action={homeCopy.learnMore} />
          ))}
        </Cards>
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
