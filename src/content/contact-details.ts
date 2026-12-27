// Every address, number and account of Holistic Kas. This is the only place they are written:
// the Contact, Links and Get in Touch pages pick from this list by name.
// `icon` is a PrimeIcons class. `link` starts with https://, mailto: or tel:.
// With link: "" it is shown nowhere, until an address is written there.

export interface Channel {
  name: string;
  icon: string;
  link: string;
}

/** Kas's own choice, 2026-12-26 (issue #52). Change it here, and every page follows. */
const email = "holistickas@gmail.com";

export const channels = {
  instagram: { name: "Instagram", icon: "pi pi-instagram", link: "https://instagram.com/holistickas" },
  facebook: { name: "Facebook", icon: "pi pi-facebook", link: "https://facebook.com/holistickas" },
  youtube: { name: "YouTube", icon: "pi pi-youtube", link: "https://youtube.com/@holistickas" },
  linkedin: { name: "LinkedIn", icon: "pi pi-linkedin", link: "https://linkedin.com/in/kasdilbeck" },
  spotify: { name: "Spotify", icon: "pi pi-headphones", link: "https://open.spotify.com/user/holistickas" },
  email: { name: "Email", icon: "pi pi-envelope", link: `mailto:${email}` },

  // QUESTIONS FOR KAS (issue #52). Until she answers, there is no phone number, and the shops are as they always were. Do not guess.
  // 1. What is the phone number, or should there be none? Written here as "tel:+1..." it can be shown: see `waysToReach` below.
  phone: { name: "Phone", icon: "pi pi-phone", link: "" },
  // 2. Which shop is right? Then keep `etsy`, and remove `etsyOnSocial` here and in social.ts.
  etsy: { name: "Etsy Shop", icon: "pi pi-shopping-bag", link: "https://etsy.com/shop/holistickas" },
  etsyOnSocial: { name: "Etsy", icon: "pi pi-shopping-bag", link: "https://kdsholisticgoods.etsy.com" },
} satisfies Record<string, Channel>;

export type ChannelName = keyof typeof channels;

/**
 * The buttons on the Contact page and in the darker band on the About page. The first one is the filled one.
 * Another way to reach her is another line, such as { channel: "phone", label: "Call me" }.
 */
export const waysToReach: { channel: ChannelName; label: string }[] = [
  { channel: "instagram", label: "@holistickas" },
  { channel: "email", label: email },
];

/** The booking calendar. Shown nowhere for now: the Contact page leads to Instagram and her email (issue #114). Kept here for when it comes back. */
export const bookingCalendar = "https://calendly.com/holistickas";
