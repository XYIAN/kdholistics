// Text for the Get in Touch page (/social). Layout lives in src/features/social/SocialPage.tsx.
import type { ChannelName } from "@/content/contact-details";

export const socialCopy = {
  title: "Connect with Kas",
  subtitle: "Follow for holistic health insights, healing tips, and more.",
};

/** The cards, in this order. `channel` is a name in contact-details.ts, where the addresses are. */
export const socialCards: { channel: ChannelName; text: string }[] = [
  { channel: "etsyOnSocial", text: "Shop for Holistic Goods" },
  { channel: "instagram", text: "Follow for Holistic Health & Healing" },
  { channel: "emailOnSocial", text: "Send us an email" },
];
