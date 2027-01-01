import Card, { Cards } from "@/components/Card";
import CheckList from "@/components/CheckList";
import PageTop from "@/components/PageTop";
import Section from "@/components/Section";
import {
  cards,
  commitment,
  commitmentHeading,
  ethicsHeading,
  ethicsItems,
  picture,
  tagline,
  title,
} from "@/content/credentials";

export default function CredentialsPage() {
  return (
    <>
      <PageTop title={title} lead={tagline} picture={picture} />
      <Section>
        <Cards layout="pairs">
          {cards.map((card) => (
            <Card key={card.title} level={2} title={card.title}>
              <CheckList items={card.items} />
            </Card>
          ))}
        </Cards>
      </Section>
      <Section band sideBySide heading={commitmentHeading} text={commitment} />
      <Section sideBySide heading={ethicsHeading}>
        <CheckList items={ethicsItems} />
      </Section>
    </>
  );
}
