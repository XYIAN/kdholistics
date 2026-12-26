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
          {servicesOverview.items.map(({ title, description, icon, path }) => (
            <Card key={path} level={2} title={title} text={description} icon={icon} href={`/services/${path}`} action={servicesOverview.learnMore} />
          ))}
        </Cards>
      </Section>
    </>
  );
}
