import { channels } from "@/content/contact-details";

// `menuItems`: the menu at the top of every page, and behind the two lines on phones. Short on purpose.
// `footerItems`: the end of every page, which also leads to what is not in the menu.
// `label` is the word people see; `path` is the page's address and starts with "/".

export const menuItems = [
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export const footerItems = [
  ...menuItems,
  { label: "Services", path: "/services" },
  { label: channels.instagram.name, path: channels.instagram.link },
].filter(({ path }) => path);
