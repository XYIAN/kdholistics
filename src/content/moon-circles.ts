// Text for the Moon Circles service page (/services/moon-circles). The layout is src/features/services/ServicePage.tsx.
// `icon` is a PrimeIcons class. The Moon Circle event page (/events/moonCircles) is in moon-circle-event.ts.
import type { ServiceContent } from "@/content/services";

export const moonCircles: ServiceContent = {
  slug: "moon-circles",
  icon: "pi pi-moon",
  onHome: "Sacred gatherings for spiritual growth and connection",
  picture: "moon",
  title: "Moon Circles",
  tagline: "Connect with lunar wisdom and community in sacred gathering spaces",
  aboutHeading: "About Moon Circles",
  description:
    "Moon Circles at Holistic Kas are sacred gatherings that honor the lunar cycles and their influence on our lives. These intimate ceremonies provide a space for connection, reflection, and intentional manifestation work.",
  aboutExtra:
    "Each circle combines meditation, ritual, sharing, and energy work to create a powerful container for transformation and community connection.",
  approachesHeading: "Circle Elements",
  approaches: [
    { title: "Lunar Meditation", description: "Guided meditations aligned with moon phases", icon: "pi pi-moon" },
    { title: "Sacred Rituals", description: "Traditional ceremonies for healing and manifestation", icon: "pi pi-star" },
    { title: "Group Sharing", description: "Safe space for community connection and support", icon: "pi pi-users" },
    { title: "Energy Work", description: "Collective healing amplified by lunar energy", icon: "pi pi-heart" },
  ],
  benefits: [
    "Deep spiritual connection",
    "Community support and healing",
    "Monthly intention setting",
    "Enhanced self-discovery",
    "Lunar cycle awareness",
    "Sacred space experience",
    "Personal transformation",
  ],
  ctaHeading: "Join Our Next Circle",
  ctaText:
    "Ready to experience the magic of Moon Circles? Reserve your space for our next gathering.",
  ctaButton: "Reserve Your Space",
};

/** The older Moon Circles page (/services/mooncircles). Layout: src/features/services/OlderMoonCirclesPage.tsx. */
export const olderMoonCircles = {
  slug: "mooncircles",
  icon: "pi pi-moon",
  onServices: "Join our sacred moon circles for spiritual growth and connection",
  back: "Back to Our Services",
  title: "Moon Circles",
  tagline: "Connect with the lunar energy",
  aboutHeading: "About Moon Circles",
  about:
    "Moon Circles are sacred gatherings that honor the lunar cycles and provide a space for spiritual growth, connection, and healing. These intimate ceremonies combine ancient wisdom with modern practices to help you align with natural rhythms and tap into your inner power.",
  expectHeading: "What to Expect",
  expect: [
    "Guided meditation and breathwork",
    "Intention setting and manifestation practices",
    "Energy healing and chakra balancing",
    "Sacred sound healing",
    "Community sharing and support",
  ],
  benefitsHeading: "Benefits",
  benefits: [
    "Deep spiritual connection and growth",
    "Enhanced intuition and self-awareness",
    "Emotional healing and release",
    "Connection with like-minded individuals",
    "Regular practice for personal transformation",
  ],
  ctaHeading: "Join Our Next Circle",
  ctaText:
    "Experience the transformative power of Moon Circles. Our gatherings are held monthly, aligned with the lunar cycles.",
  ctaButton: "Reserve Your Space",
};
