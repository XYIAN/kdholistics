// Text and links for the Get in Touch page (/social). Layout lives in src/features/social/SocialPage.tsx.
// `icon` is a PrimeIcons class.

export interface SocialItem {
  platform: string;
  icon: string;
  url: string;
  details?: string;
  image?: string;
}

export const socialCopy = {
  title: "Connect with Kas",
  subtitle: "Follow for holistic health insights, healing tips, and more.",
};

export const socialItems: SocialItem[] = [
  {
    platform: "Etsy",
    icon: "pi pi-shopping-bag",
    url: "https://kdsholisticgoods.etsy.com",
    details: "Shop for Holistic Goods",
  },
  {
    platform: "Instagram",
    icon: "pi pi-instagram",
    url: "https://instagram.com/holistickas",
    details: "Follow for Holistic Health & Healing",
  },
  {
    platform: "Email",
    icon: "pi pi-envelope",
    url: "mailto:holistickas@gmail.com",
    details: "Send us an email",
  },
];
