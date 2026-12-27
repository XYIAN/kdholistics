// The pictures used across the site. To swap one, add the new file to public/images/ and change the address here.
// `alt` says what is in the picture, for people who cannot see it. Empty means it is only there to look nice.
// `logo` and `about` are shown as circles, so the middle is what counts. Keep pictures under 500 KB (300 KB or less is better): JPEG or WebP, not straight off a phone.

export const siteImages = {
  /** The large photo on the home page, cut twice: wide for computers, tall for phones. The title covers its lower third. */
  home: {
    wide: "/images/kas-reclining-wide.webp",
    tall: "/images/kas-reclining-tall.webp",
    alt: "Kas lying on a pale fur rug with her eyes closed, surrounded by cards, crystals, flowers and candles",
  },
  /** Beside "Heart Behind HolisticKas" on the home page. By Ingmar, https://unsplash.com/photos/DadxVNgdRSM, free to use. */
  heart: { src: "/images/forest-sun.webp", alt: "The sun shining low between the tall trees of a forest" },
  /** The row above the Social button on the home page. Upright, 640 by 800 pixels. */
  social: [
    { src: "/images/kas-portrait.webp", alt: "Kas smiling, in a dark red top" },
    { src: "/images/kas-in-the-hills.webp", alt: "Kas outdoors above a dry valley, in a patterned shawl" },
    { src: "/images/candles-on-tray.webp", alt: "Three twisted candles burning on a mirrored tray, in blue light" },
  ],
  /** Round Holistic Kas picture on the Links page. */
  logo: { src: "/images/logo-round.webp", alt: "Holistic Kas" },
  /** Picture at the top of the About page. */
  about: { src: "/images/lotus-round.webp", alt: "" },
};
