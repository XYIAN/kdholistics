// Text for the Contact page, in Kas's own words. Layout lives in src/features/contact/ContactPage.tsx.
// Where the button goes is in contact-details.ts: `waysToReach`.

export const contactCopy = {
  title: "Connect",
  /** The name of the page in search results and on the browser's tab, and the sentence under it there. */
  pageName: "Contact",
  summary:
    "Have a question, curiosity, or interest in working together? Feel free to reach out — I’m always happy to connect.",
  text: [
    "Have a question, curiosity, or interest in working together?",
    "Feel free to reach out — I’m always happy to connect.",
    "Whether you’re looking for guidance, learning more about numerology, or exploring holistic offerings, this space is open.",
  ],
};

/**
 * The photo beside the words. `alt` says what is in it, for people who cannot see it.
 * From https://unsplash.com/photos/Usy12zpjZ5Y, the same one as on her own Squarespace site.
 */
export const contactPhoto = {
  src: "/images/forest-road.webp",
  alt: "A road winding through a dense green forest, seen from high above",
};
