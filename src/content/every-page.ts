// Words that are on every page: the name, the buttons at the top and bottom, and the page for a wrong address.
// The entries of the menu are in menu.ts.

export const siteName = "HolisticKas";

export const controls = {
  stopMotion: "Stop all motion",
  allowMotion: "Turn motion on",
  // Only heard by screen readers, for buttons that are just an icon.
  toLight: "Switch to light colors",
  toDark: "Switch to dark colors",
  menu: "Menu",
};

/** Heard by screen readers after every link to another website. Others see a small mark: a square with an arrow. */
export const leavesText = "opens in a new tab";

export const notFoundCopy = {
  title: "Page Not Found",
  text: "The page you are looking for does not exist or has been moved.",
  button: "Return Home",
};

/** Shown in place of a page that breaks. */
export const brokenPageCopy = {
  title: "Something Went Wrong",
  text: "This page could not be shown. Trying again often helps.",
  button: "Try again",
};
