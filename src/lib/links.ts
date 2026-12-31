import type { Channel, ChannelName } from "@/content/contact-details";
import type { OwnLink } from "@/content/links";

/** A link as a page shows it, whether it was written out or named an account. */
export interface ShownLink {
  label: string;
  link: string;
  text?: string;
  icon?: string;
  picture?: { src: string; alt: string };
}

/** Gives the links that name an account its name, icon and address. One that is hidden, or whose address is not known yet, is left out. */
export const withAddress = (links: OwnLink[], channels: Record<ChannelName, Channel>): ShownLink[] =>
  links
    .filter(({ hidden }) => !hidden)
    .map((one) => {
      if (!("channel" in one)) return one;
      const { name, icon, link } = channels[one.channel];
      return { ...one, label: name, icon, link };
    })
    .filter(({ link }) => link !== "");
