// Text for the Links page (/links), and which links it shows. Layout lives in src/features/links/LinksPage.tsx.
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

/** The looks a group can have, and what each shows beside the words of a link. Pictures of them: docs/components.md, "LinkGroups". */
export const linkLooks = {
  cards: ["text", "icon"],
  rows: ["icon"],
  icons: ["icon"],
  featured: ["text", "picture"],
  folded: ["icon"],
} satisfies Record<string, ("text" | "icon" | "picture")[]>;

export type LinkLook = keyof typeof linkLooks;

/** Any link: words and an address. An account that is in contact-details.ts is written by its name instead. */
export type OwnLink = ({ label: string; link: string; icon?: string } | { channel: ChannelName }) & { text?: string; picture?: { src: string; alt: string } };

export interface LinkGroup {
  heading: string;
  look: LinkLook;
  /** Optional: a sentence under the heading. */
  text?: string;
  /** Optional: a darker band behind the group. */
  band?: boolean;
  links: OwnLink[];
}

/**
 * Links of Kas's own, in groups, under the cards. None is needed: while this is empty, nothing of it is on the page.
 *
 * A link is one line. `text`, `icon` and `picture` are optional, and each look shows only some of them:
 *   { label: "My playlist for a new moon", link: "https://...", text: "An hour of calm", icon: "pi pi-headphones" },
 *   { channel: "spotify" },
 *
 * A group is one block. To take a group away, take out its block.
 *   { heading: "Listen", look: "rows", links: [ ...its links, one on each line ] },
 */
export const linkGroups: LinkGroup[] = [];
