// Text for the Links page (/links). Layout lives in src/features/links/LinksPage.tsx.
import type { ChannelName } from "@/content/contact-details";
import { siteName } from "@/content/every-page";

export const linksCopy = {
  title: siteName,
  tagline: "Connect with Kas across all platforms",
};

/** The cards, in this order. `channel` is a name in contact-details.ts, where the addresses are. */
export const linkCards: { channel: ChannelName; text: string }[] = [
  { channel: "linkedin", text: "Connect with Kas professionally and follow her career journey" },
  { channel: "instagram", text: "Follow Kas for daily wellness tips and updates" },
  { channel: "etsy", text: "Browse Kas's collection of holistic wellness products" },
  { channel: "youtube", text: "Watch Kas's wellness and meditation videos" },
  { channel: "facebook", text: "Join Kas's wellness community" },
  { channel: "spotify", text: "Listen to Kas's wellness playlists and podcasts" },
];
