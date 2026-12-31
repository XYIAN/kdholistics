// The numerology readings: their cards on the home page, and a page for each at /readings/<slug>.
// People pay at the address in `shop`. A price that changes here has to change there too.

export interface Reading {
  /** Its address: /readings/<slug>. Small letters, numbers and dashes. */
  slug: string;
  title: string;
  price: string;
  /** On the card, and at the top of its page. */
  text: string;
  /** Only on its page, under the text. */
  more?: string;
  includes: string[];
  photo: { src: string; alt: string };
  /** Where people pay for it: a product in her Squarespace shop, or a payment link of Stripe or Square. Each reading can have another one. */
  shop: string;
}

export const readings: Reading[] = [
  {
    slug: "essentials",
    title: "Essentials Numerology Reading",
    price: "$44.40",
    text: "A grounding introduction to your personal numerology, designed to help you understand who you are and the cycles you’re currently moving through.",
    more: "This reading explores your Life Path and current timing, offering insight into how your core energy is expressing itself right now and how to consciously work with it in daily life.",
    includes: ["Life Path Number", "Personal Year", "Personal Month", "Guidance on how to integrate these insights"],
    photo: { src: "/images/crystal-in-hands.webp", alt: "Two hands holding a large blue crystal" },
    shop: "https://holistic-kas.squarespace.com/services-store/p/basic-service-fhhya",
  },
  {
    slug: "soul-path",
    title: "Soul Path Reading",
    price: "$111.00",
    text: "A comprehensive exploration of your numerological blueprint. This reading weaves together your purpose, patterns, challenges, and cycles to offer a deeper understanding of how you move through the world and where you’re being guided.",
    includes: [
      "Life Path Number",
      "Life Destiny / Expression Number",
      "Personal Year",
      "Personal Month",
      "Karmic Numbers",
      "Balance Numbers",
      "Practical guidance on how to integrate and apply this information",
    ],
    photo: { src: "/images/hands-with-rings.webp", alt: "Two open hands with rings, almost touching" },
    shop: "https://holistic-kas.squarespace.com/services-store/p/intermediate-service-6yhlp",
  },
  {
    slug: "karmic-patterns",
    title: "Karmic Patterns Reading",
    price: "$55.50",
    text: "A focused reading designed to illuminate karmic patterns and areas calling for healing, balance, and deeper awareness. This offering supports those feeling stuck in recurring themes or seeking clarity around emotional or energetic challenges.",
    includes: [
      "Karmic Numbers",
      "Balance Numbers",
      "Insight into how you respond to stress and conflict",
      "Guidance on integrating these lessons with compassion and intention",
    ],
    photo: { src: "/images/twisted-candles.webp", alt: "Three lit candles in glass holders on a mirrored tray" },
    shop: "https://holistic-kas.squarespace.com/services-store/p/advanced-service-xb8a9",
  },
];

export const readingsCopy = {
  heading: "Numerology Offerings",
  text: "Personalized numerology readings designed to support self-discovery, reflection, and alignment.",
  /** On the cards: leads to the page of the reading. */
  details: "Additional information",
  /** Leads to where people pay. */
  button: "Begin Your Reading",
  /** Heard by screen readers after the words on that button. */
  shopOpens: "opens Kas’s shop in a new tab",
  includes: "Includes",
  /** On the page of every reading, under the button. */
  delivery: [
    "Each numerology reading is fully personalized and intuitively crafted. Please allow up to 7 business days for your reading to be thoughtfully created and delivered via email. Be sure to use an email address you check regularly.",
    "If you’d like to explore your reading in more depth, an optional Zoom walkthrough is available for an additional fee.",
    "Once your purchase is complete, please fill out the intake form so I can begin your reading.",
  ],
};
