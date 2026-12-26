import Card, { Cards } from "@/components/Card";
import ButtonLink from "@/components/ButtonLink";
import PageTop from "@/components/PageTop";
import Section from "@/components/Section";
import { contactCopy, contactLinks } from "@/content/contact";
import BookingCalendar from "./BookingCalendar";

export default function ContactPage() {
  return (
    <>
      <PageTop title={contactCopy.title} lead={contactCopy.intro}>
        <ButtonLink quiet label={contactCopy.socialLinksButton} icon="pi pi-share-alt" href="/links" />
      </PageTop>
      <Section>
        <BookingCalendar url={contactCopy.calendlyUrl} />
        <p>
          <a href={contactCopy.calendlyUrl.split("?")[0]} target="_blank" rel="noopener noreferrer">
            {contactCopy.calendarLink}
          </a>
        </p>
      </Section>
      <Section>
        <Cards>
          {contactLinks.map(({ title, description, icon, link, action }) => (
            <Card key={title} level={2} title={title} text={description} icon={icon} href={link} action={action} />
          ))}
        </Cards>
      </Section>
    </>
  );
}
