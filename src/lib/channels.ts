import type { Channel } from "@/content/contact-details";

/** The ways to reach Kas that a page lists, each with its address. One whose address is not known yet is left out. */
export const reachable = <Name extends string, Item extends { channel: Name }>(
  items: Item[],
  channels: Record<Name, Channel>,
) => items.map((item) => ({ ...item, ...channels[item.channel] })).filter(({ link }) => link !== "");
