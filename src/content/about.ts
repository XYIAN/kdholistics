// Text for the About page, in Kas's own words. Layout lives in src/features/about/AboutPage.tsx.
// *Stars* around a word make it slanted.

export const aboutCopy = {
  title: "Heart of HolisticKas",
  /** The name of the page in search results and on the browser's tab, and the sentence under it there. */
  pageName: "About",
  summary:
    "My mission is to empower others to embrace their authentic selves through holistic healing, education, and community.",
};

/** The photo beside the words. `alt` says what is in it, for people who cannot see it. */
export const aboutPhoto = {
  src: "/images/kas-hills.webp",
  alt: "Kas smiling over her shoulder, with long blond hair and a patterned red and blue wrap, in front of dry hills in the sun",
};

interface AboutPart {
  heading: string;
  text: string[];
  /** Optional: stands beside the second paragraph, on phones above it. Upright, 4 by 5. */
  photo?: { src: string; alt: string };
}

export const aboutParts: AboutPart[] = [
  {
    heading: "Who I Am",
    photo: {
      src: "/images/kas-white-coat.webp",
      alt: "Kas smiling, in a white coat with a stethoscope around her neck",
    },
    text: [
      "I’m Kasaundra, a Doctor of Naturopathic Medicine in training, holistic practitioner, and intuitive guide devoted to empowering authentic self-care.",
      "My work bridges modern medical education with ancient healing wisdom, blending science, energetics, and self-reflection. I’m certified in Craniosacral Therapy (CST) and Reiki, and I’m a trained numerologist, having completed multiple courses in numerology and cyclical timing.",
      "At the heart of everything I do is the belief that healing happens when we understand ourselves — our patterns, our cycles, and our inner wisdom — and learn how to work *with* them rather than against them.",
      "HolisticKas is where curiosity meets intention, and where self-care becomes a conscious, empowering practice.",
    ],
  },
  {
    heading: "My Mission",
    text: [
      "My mission is to empower others to embrace their authentic selves through holistic healing, education, and community.",
      "I created HolisticKas as a safe and supportive space for personal and spiritual growth — a place where self-discovery is encouraged, intuition is honored, and healing is approached with compassion rather than pressure.",
      "With a passion for both modern medicine and ancient healing practices, I integrate evidence-based knowledge with intuitive tools like numerology and energy work to help others better understand their inner landscape, navigate life’s cycles, and cultivate sustainable wellness.",
      "This work is an invitation to reconnect with yourself — and to plan, heal, and live in alignment with who you truly are.",
    ],
  },
];

/** The darker band at the end. Where the button under it goes is in contact-details.ts: `waysToReach`. */
export const aboutContact = {
  heading: "Contact us",
  text: ["Interested in working together?", "We can’t wait to hear from you!"],
};
