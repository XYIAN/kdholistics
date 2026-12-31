// The Links page (/links), the one for an Instagram profile: its words, and every link on it.
// How to add, change, hide or move one: docs/how-to/links.md. Layout lives in src/features/links/LinksPage.tsx.
import { bookingCalendar, type ChannelName } from "@/content/contact-details";
import { siteName } from "@/content/every-page";

export const linksCopy = {
  title: siteName,
  tagline: "Connect with Kas across all platforms",
};

/**
 * The large buttons, in this order. The first one that is shown is the filled one.
 * One link is one line. `text` and `icon` are optional. `hidden: true` keeps a link here and off the page.
 *   { label: "My playlist for a new moon", link: "https://...", text: "An hour of calm", icon: "pi pi-headphones" },
 * An account that is in contact-details.ts is written by its name: { channel: "youtube" }.
 */
export const pageLinks: OwnLink[] = [
  {
    label: "Numerology Readings",
    link: "https://holistic-kas.squarespace.com/services-store",
    text: "Designed to support self-discovery, reflection, and alignment",
    icon: "pi pi-sparkles",
  },
  { channel: "instagram", text: "Follow Kas for daily wellness tips and updates" },
  { channel: "youtube", text: "Watch Kas's wellness and meditation videos" },
  {
    label: "Contact",
    link: "/contact",
    text: "Have a question, curiosity, or interest in working together?",
    icon: "pi pi-envelope",
  },

  // QUESTIONS FOR KAS (issue #152): is each of these yours, and in use? Until she says so they are hidden. Do not guess.
  { label: "Schedule a Session", link: bookingCalendar, icon: "pi pi-calendar", hidden: true },
  { channel: "etsyOnSocial", text: "Browse Kas's collection of holistic wellness products", hidden: true },
  { channel: "linkedin", text: "Connect with Kas professionally and follow her career journey", hidden: true },
  { channel: "facebook", text: "Join Kas's wellness community", hidden: true },
  { channel: "spotify", text: "Listen to Kas's wellness playlists and podcasts", hidden: true },
];

/** The looks a group can have, and what each shows beside the words of a link. Pictures of them: docs/components.md, "LinkGroups". */
export const linkLooks = {
  buttons: ["text", "icon"],
  cards: ["text", "icon"],
  rows: ["icon"],
  icons: ["icon"],
  featured: ["text", "picture"],
  folded: ["icon"],
} satisfies Record<string, ("text" | "icon" | "picture")[]>;

export type LinkLook = keyof typeof linkLooks;

/** Any link: words and an address. An account that is in contact-details.ts is written by its name instead. */
export type OwnLink = ({ label: string; link: string; icon?: string } | { channel: ChannelName }) & {
  text?: string;
  picture?: { src: string; alt: string };
  hidden?: boolean;
};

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
 * More links, in groups with a heading, under the buttons. None is needed: while this is empty, nothing of it is on the page.
 *
 * A link is one line, as above. It can also have a `picture`, and each look shows only some of these.
 *
 * A group is one block. To take a group away, take out its block.
 *   { heading: "Listen", look: "rows", links: [ ...its links, one on each line ] },
 */
export const linkGroups: LinkGroup[] = [];
