export interface SocialLink {
  title: string;
  icon: string;
  description: string;
  link: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    title: "LinkedIn",
    icon: "pi pi-linkedin",
    description:
      "Connect with Kas professionally and follow her career journey",
    link: "https://linkedin.com/in/kasdilbeck",
  },
  {
    title: "Instagram",
    icon: "pi pi-instagram",
    description: "Follow Kas for daily wellness tips and updates",
    link: "https://instagram.com/holistickas",
  },
  {
    title: "Etsy Shop",
    icon: "pi pi-shopping-bag",
    description: "Browse Kas's collection of holistic wellness products",
    link: "https://etsy.com/shop/holistickas",
  },
  {
    title: "YouTube",
    icon: "pi pi-youtube",
    description: "Watch Kas's wellness and meditation videos",
    link: "https://youtube.com/@holistickas",
  },
  {
    title: "Facebook",
    icon: "pi pi-facebook",
    description: "Join Kas's wellness community",
    link: "https://facebook.com/holistickas",
  },
  {
    title: "Spotify",
    icon: "pi pi-headphones",
    description: "Listen to Kas's wellness playlists and podcasts",
    link: "https://open.spotify.com/user/holistickas",
  },
];
