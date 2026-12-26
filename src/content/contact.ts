// Text for the Contact page, in Kas's own words. Layout lives in src/features/contact/ContactPage.tsx.
// The buttons go to her email address and her Instagram account, which are in contact-details.ts.

export const contactCopy = {
  title: "Connect",
  /** The name of the page in search results and on the browser's tab, and the sentence under it there. */
  pageName: "Contact",
  summary: "Have a question, curiosity, or interest in working together? Feel free to reach out — I’m always happy to connect.",
  text: [
    "Have a question, curiosity, or interest in working together?",
    "Feel free to reach out — I’m always happy to connect.",
    "Whether you’re looking for guidance, learning more about numerology, or exploring holistic offerings, this space is open.",
  ],
  /** On the button to Instagram. */
  instagramName: "@holistickas",
};

/** The photo beside the words. `alt` says what is in it, for people who cannot see it. */
export const contactPhoto = {
  src: "/images/forest-road.webp",
  alt: "A road winding through a dense green forest, seen from high above",
};
