import ButtonLink from "@/components/ButtonLink";
import Card, { Cards } from "@/components/Card";
import PageTop from "@/components/PageTop";
import Section from "@/components/Section";
import { homeCopy, homeServices } from "@/content/home";
import { siteImages } from "@/content/images";

export default function HomePage() {
  return (
    <>
      <PageTop title={homeCopy.title} lead={[homeCopy.line1, homeCopy.line2]} picture={{ src: siteImages.logo, alt: "Holistic Kas Icon" }}>
        <ButtonLink label={homeCopy.heroButton} icon="pi pi-calendar-plus" href="/contact" />
      </PageTop>

      <Section heading={homeCopy.servicesHeading}>
        <Cards layout="fours">
          {homeServices.map(({ title, description, icon, path }) => (
            <Card key={path} title={title} text={description} icon={icon} href={`/services/${path}`} action={homeCopy.learnMore} />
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
