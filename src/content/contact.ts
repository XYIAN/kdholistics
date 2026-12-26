// Text for the Contact page. Layout lives in src/features/contact/ContactPage.tsx.
// The addresses, the phone number and the booking calendar are in contact-details.ts.
import type { ChannelName } from "@/content/contact-details";

export const contactCopy = {
  title: "Schedule with Kas",
  intro:
    "Book your transformative wellness journey with Kas or connect through various channels.",
  socialLinksButton: "View All Social Links",
  /** The button under the booking calendar, for visitors who do not see it or want more room. */
  calendarLink: "Open the booking calendar in a new tab",
  calendarLoading: "Loading the booking calendar",
  calendarFailed: "The booking calendar does not show here. The button below opens it.",
  linksHeading: "Connect with Kas",
};

/** The row of links under the calendar, in this order. `channel` is a name in contact-details.ts, where the addresses are. */
export const contactChannels: { channel: ChannelName }[] = [
  { channel: "instagram" },
  { channel: "etsy" },
  { channel: "email" },
  { channel: "phone" },
  { channel: "facebook" },
  { channel: "youtube" },
];
