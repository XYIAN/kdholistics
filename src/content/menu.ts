// The menu at the top of every page, and the slide-out menu on phones.
// `label` is the word people see; `path` is the page's address and must start with "/".
// There is room for five. A sixth is cut off on tablets unless the phone-style menu button takes over
// there: change 768px to 1023px in src/components/Navigation/Navigation.module.css.

export const menuItems = [
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Events", path: "/events" },
  { label: "Credentials", path: "/credentials" },
  { label: "Contact Kas", path: "/contact" },
];
