import Card, { Cards } from "@/components/Card";
import PageTop from "@/components/PageTop";
import Section from "@/components/Section";
import { SOCIAL_LINKS } from "@/constants/socialLinks";
import { siteImages } from "@/content/images";
import { tagline, title } from "@/content/links";

export default function LinksPage() {
  return (
    <>
      <PageTop title={title} lead={tagline} picture={{ src: siteImages.logo, alt: "Holistic Kas" }} />
      <Section>
        <Cards layout="pairs">
          {SOCIAL_LINKS.map((item) => (
            <Card key={item.title} row level={2} title={item.title} text={item.description} icon={item.icon} href={item.link} />
          ))}
        </Cards>
      </Section>
    </>
  );
}
