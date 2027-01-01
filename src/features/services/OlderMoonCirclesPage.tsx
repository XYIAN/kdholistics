import ButtonLink from "@/components/ButtonLink";
import CheckList from "@/components/CheckList";
import PageTop from "@/components/PageTop";
import Section from "@/components/Section";
import { olderMoonCircles as content } from "@/content/moon-circles";

export default function OlderMoonCirclesPage() {
  return (
    <>
      <PageTop
        title={content.title}
        lead={content.tagline}
        picture="moon"
        back={{ href: "/services", label: content.back }}
      />
      <Section band sideBySide heading={content.aboutHeading} text={content.about} />
      <Section sideBySide heading={content.expectHeading}>
        <CheckList items={content.expect} />
      </Section>
      <Section sideBySide heading={content.benefitsHeading}>
        <CheckList items={content.benefits} />
      </Section>
      <Section band centred heading={content.ctaHeading} text={content.ctaText}>
        <div className="with-button">
          <ButtonLink label={content.ctaButton} icon="pi pi-calendar" href="/contact" />
        </div>
      </Section>
    </>
  );
}
