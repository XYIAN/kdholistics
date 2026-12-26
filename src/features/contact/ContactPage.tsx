import Link from "next/link";
import ButtonLink from "@/components/ButtonLink";
import IconLinks from "@/components/IconLinks";
import PageTop from "@/components/PageTop";
import Section from "@/components/Section";
import { contactCopy, contactLinks } from "@/content/contact";
import BookingCalendar from "./BookingCalendar";

export default function ContactPage() {
  return (
    <>
      <PageTop title={contactCopy.title} lead={contactCopy.intro} />
      <Section>
        <BookingCalendar url={contactCopy.calendlyUrl} />
        <div className="with-button">
          <ButtonLink quiet label={contactCopy.calendarLink} icon="pi pi-external-link" href={contactCopy.calendlyUrl.split("?")[0]} />
        </div>
      </Section>
      <Section band heading={contactCopy.linksHeading}>
        <IconLinks links={contactLinks} />
        <p>
          <Link href="/links">{contactCopy.socialLinksButton}</Link>
        </p>
      </Section>
    </>
  );
}
