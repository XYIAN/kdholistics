import Card, { Cards } from "@/components/Card";
import PageTop from "@/components/PageTop";
import Section from "@/components/Section";
import { servicesOverview } from "@/content/services-overview";

export default function ServicesOverviewPage() {
  return (
    <>
      <PageTop title={servicesOverview.title} lead={servicesOverview.tagline} />
      <Section>
        <Cards layout="pairs">
          {servicesOverview.services.map(({ slug, title, tagline, onServices, icon }) => (
            <Card key={slug} level={2} title={title} text={onServices ?? tagline} icon={icon} href={`/services/${slug}`} action={servicesOverview.learnMore} />
          ))}
        </Cards>
      </Section>
    </>
  );
}
