// Text and links for the Contact page. Layout lives in src/features/contact/ContactPage.tsx.

export const contactCopy = {
  title: "Schedule with Kas",
  intro:
    "Book your transformative wellness journey with Kas or connect through various channels.",
  socialLinksButton: "View All Social Links",
  /** The booking calendar embedded on the page. */
  calendlyUrl:
    "https://calendly.com/holistickas?hide_landing_page_details=1&hide_gdpr_banner=1",
};

/** The cards under the calendar. `color` is the circle behind the icon. */
export const contactLinks = [
  {
    title: "Instagram",
    icon: "pi pi-instagram",
    description: "Follow Kas for daily wellness tips and updates",
    link: "https://instagram.com/holistickas",
    color: "#E1306C",
  },
  {
    title: "Etsy Shop",
    icon: "pi pi-shopping-bag",
    description: "Browse Kas's collection of holistic wellness products",
    link: "https://etsy.com/shop/holistickas",
    color: "#F56400",
  },
  {
    title: "Email",
    icon: "pi pi-envelope",
    description: "Get in touch with Kas for inquiries and collaborations",
    link: "mailto:contact@kdholistics.com",
    color: "#4CAF50",
  },
  {
    title: "Phone",
    icon: "pi pi-phone",
    description: "Call Kas for immediate assistance",
    // NOTE: this looks like a placeholder number; kept as it was. Ask the owner.
    link: "tel:+1234567890",
    color: "#2196F3",
  },
  {
    title: "Facebook",
    icon: "pi pi-facebook",
    description: "Join Kas's wellness community",
    link: "https://facebook.com/holistickas",
    color: "#1877F2",
  },
  {
    title: "YouTube",
    icon: "pi pi-youtube",
    description: "Watch Kas's wellness and meditation videos",
    link: "https://youtube.com/@holistickas",
    color: "#FF0000",
  },
];
