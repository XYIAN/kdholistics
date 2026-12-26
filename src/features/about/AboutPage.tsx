import Card, { Cards } from "@/components/Card";
import PageTop from "@/components/PageTop";
import Section from "@/components/Section";
import { aboutCopy, aboutSections } from "@/content/about";
import { siteImages } from "@/content/images";

export default function AboutPage() {
  return (
    <>
      <PageTop title={aboutCopy.title} lead={aboutCopy.tagline} picture={{ src: siteImages.about, alt: "" }} />
      <Section>
        <Cards layout="pairs">
          {aboutSections.map(({ title, content, icon }) => (
            <Card key={title} level={2} title={title} text={content} icon={icon} />
          ))}
        </Cards>
      </Section>
    </>
  );
}
