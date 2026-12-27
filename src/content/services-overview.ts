// Text for the Services page (/services), and which services it shows. Their words are in services.ts and moon-circles.ts.
import { olderMoonCircles } from "@/content/moon-circles";
import { energyWork, holisticHealing, wellnessCoaching } from "@/content/services";

export const servicesOverview = {
  title: "Our Services",
  tagline: "Discover our range of holistic wellness services",
  picture: { src: "/images/hands-with-rings.webp", alt: "Two open hands with rings, almost touching" },
  learnMore: "Learn More",
  /** Pages that are not in the menu. */
  more: [
    { label: "Events", path: "/events" },
    { label: "Credentials", path: "/credentials" },
  ],
  /** The cards, in this order. */
  services: [olderMoonCircles, energyWork, holisticHealing, wellnessCoaching],
};
