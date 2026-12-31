import ButtonLink from "@/components/ButtonLink";
import Card, { Cards } from "@/components/Card";
import CheckList from "@/components/CheckList";
import PageTop from "@/components/PageTop";
import Section from "@/components/Section";
import { benefitsHeading, type ServiceContent } from "@/content/services";

/** The layout of every service page. The words come from src/content/. */
export default function ServicePage({ content }: { content: ServiceContent }) {
  const bookButton = <ButtonLink label={content.ctaButton} icon="pi pi-calendar" href="/contact" />;
  return (
    <>
      <PageTop title={content.title} lead={content.tagline} picture={content.picture} />
      <Section
        band
        sideBySide
        heading={content.aboutHeading}
        text={[content.description, content.aboutExtra ?? []].flat()}
      />
      <Section heading={content.approachesHeading}>
        <Cards layout="fours">
          {content.approaches.map(({ title, description, icon }) => (
            <Card key={title} title={title} text={description} icon={icon} />
          ))}
        </Cards>
      </Section>
      <Section sideBySide heading={benefitsHeading}>
        <CheckList items={content.benefits} />
      </Section>
      <Section band centred heading={content.ctaHeading} text={content.ctaText}>
        <div className={content.ctaHeading || content.ctaText ? "with-button" : undefined}>{bookButton}</div>
      </Section>
    </>
  );
}
