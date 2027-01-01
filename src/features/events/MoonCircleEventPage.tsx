import ButtonLink from "@/components/ButtonLink";
import Card, { Cards } from "@/components/Card";
import PageTop from "@/components/PageTop";
import Section from "@/components/Section";
import { moonCircleEvent as content } from "@/content/moon-circle-event";
import JournalingTopics from "./JournalingTopics";

/** What happens one after the other. */
const Steps = ({ steps }: { steps: { title: string; text?: string }[] }) => (
  <ol className="steps">
    {steps.map(({ title, text }) => (
      <li key={title} className="step">
        <h3>{title}</h3>
        {text && <p>{text}</p>}
      </li>
    ))}
  </ol>
);

export default function MoonCircleEventPage() {
  const { opening, checkIn, journaling, sharing, closing, after } = content;
  return (
    <>
      <PageTop
        title={content.title}
        lead={content.intro}
        picture="moon"
        back={{ href: "/events", label: content.back }}
      >
        <ButtonLink label={content.button} icon="pi pi-calendar-plus" href="/contact" />
      </PageTop>
      <Section>
        <Cards layout="fours">
          {content.details.map((detail) => (
            <Card key={detail.title} level={2} {...detail} />
          ))}
        </Cards>
      </Section>
      <Section band heading={opening.heading}>
        <Cards>
          {opening.parts.map((part) => (
            <Card key={part.title} {...part} />
          ))}
        </Cards>
      </Section>
      <Section heading={checkIn.heading} text={checkIn.text}>
        <Steps steps={checkIn.steps} />
      </Section>
      <Section band heading={journaling.heading} text={journaling.text}>
        <JournalingTopics topics={journaling.topics} />
      </Section>
      <Section heading={sharing.heading} text={sharing.text}>
        <Cards layout="pairs">
          {sharing.guidelines.map((guideline) => (
            <Card key={guideline.title} {...guideline} />
          ))}
        </Cards>
        <h3>{sharing.formatHeading}</h3>
        <p>{sharing.format}</p>
      </Section>
      <Section band heading={closing.heading} text={closing.text}>
        <Steps steps={closing.steps} />
        <Cards layout="pairs">
          {closing.parts.map((part) => (
            <Card key={part.title} {...part} />
          ))}
        </Cards>
      </Section>
      <Section heading={after.heading} text={after.text}>
        <Cards layout="fours">
          {after.resources.map(({ link, ...resource }) => (
            <Card key={resource.title} {...resource} href={link} action={link && after.action} />
          ))}
        </Cards>
      </Section>
    </>
  );
}
