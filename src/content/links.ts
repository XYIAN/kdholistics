// Text for the Links page (/links). Layout lives in src/features/links/LinksPage.tsx.
import type { ChannelName } from "@/content/contact-details";
import { siteName } from "@/content/every-page";

export const linksCopy = {
  title: siteName,
  tagline: "Connect with me across all platforms",
};

/** The cards, in this order. `channel` is a name in contact-details.ts, where the addresses are. */
export const linkCards: { channel: ChannelName; text: string }[] = [
  { channel: "linkedin", text: "Connect with me professionally and follow my career journey" },
  { channel: "instagram", text: "Follow me for daily wellness tips and updates" },
  { channel: "etsy", text: "Browse my collection of holistic wellness products" },
  { channel: "youtube", text: "Watch my wellness and meditation videos" },
  { channel: "facebook", text: "Join my wellness community" },
  { channel: "spotify", text: "Listen to my wellness playlists and podcasts" },
];
