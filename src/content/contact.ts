// Text and links for the Contact page. Layout lives in src/features/contact/ContactPage.tsx.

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
  /** The booking calendar embedded on the page. */
  calendlyUrl:
    "https://calendly.com/holistickas?hide_landing_page_details=1&hide_gdpr_banner=1",
};

/** The row of links under the calendar. */
export const contactLinks = [
  {
    title: "Instagram",
    icon: "pi pi-instagram",
    link: "https://instagram.com/holistickas",
  },
  {
    title: "Etsy Shop",
    icon: "pi pi-shopping-bag",
    link: "https://etsy.com/shop/holistickas",
  },
  {
    title: "Email",
    icon: "pi pi-envelope",
    link: "mailto:contact@kdholistics.com",
  },
  {
    title: "Phone",
    icon: "pi pi-phone",
    // NOTE: this looks like a placeholder number; kept as it was. Ask the owner.
    link: "tel:+1234567890",
  },
  {
    title: "Facebook",
    icon: "pi pi-facebook",
    link: "https://facebook.com/holistickas",
  },
  {
    title: "YouTube",
    icon: "pi pi-youtube",
    link: "https://youtube.com/@holistickas",
  },
];
