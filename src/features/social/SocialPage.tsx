import Card, { Cards } from "@/components/Card";
import PageTop from "@/components/PageTop";
import Section from "@/components/Section";
import { socialCopy, socialItems } from "@/content/social";

export default function SocialPage() {
  return (
    <>
      <PageTop title={socialCopy.title} lead={socialCopy.subtitle} />
      <Section>
        <Cards>
          {socialItems.map((item) => (
            <Card key={item.platform} row level={2} title={item.platform} text={item.details} icon={item.icon} href={item.url} />
          ))}
        </Cards>
      </Section>
    </>
  );
}
