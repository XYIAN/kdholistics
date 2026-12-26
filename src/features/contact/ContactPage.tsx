import Link from "next/link";
import ButtonLink from "@/components/ButtonLink";
import IconLinks from "@/components/IconLinks";
import PageTop from "@/components/PageTop";
import Section from "@/components/Section";
import { contactChannels, contactCopy } from "@/content/contact";
import { bookingCalendar, channels } from "@/content/contact-details";
import { reachable } from "@/lib/channels";
import BookingCalendar from "./BookingCalendar";

export default function ContactPage() {
  return (
    <>
      <PageTop title={contactCopy.title} lead={contactCopy.intro} />
      <Section>
        <BookingCalendar url={`${bookingCalendar}?hide_landing_page_details=1&hide_gdpr_banner=1`} />
        <div className="with-button">
          <ButtonLink quiet label={contactCopy.calendarLink} icon="pi pi-external-link" href={bookingCalendar} />
        </div>
      </Section>
      <Section band heading={contactCopy.linksHeading}>
        <IconLinks links={reachable(contactChannels, channels)} />
        <p>
          <Link href="/links">{contactCopy.socialLinksButton}</Link>
        </p>
      </Section>
    </>
  );
}
