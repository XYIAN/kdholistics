// The pictures used across the site. To swap one, add the new file to public/images/ and change the address here.
// `alt` says what is in the picture, for people who cannot see it. Empty means it is only there to look nice.
// All but the photo on the home page are shown as circles, so the middle is what counts. Keep pictures under 500 KB (300 KB or less is better): JPEG or WebP, not straight off a phone.

export const siteImages = {
  /** The large photo on the home page, cut twice: wide for computers, tall for phones. The title covers its lower third. */
  home: {
    wide: "/images/kas-reclining-wide.webp",
    tall: "/images/kas-reclining-tall.webp",
    alt: "Kas lying on a pale fur rug with her eyes closed, surrounded by cards, crystals, flowers and candles",
  },
  /** Round Holistic Kas picture on the Links page. */
  logo: { src: "/images/logo-round.webp", alt: "Holistic Kas" },
  /** Picture at the top of the About page. */
  about: { src: "/images/lotus-round.webp", alt: "" },
};
