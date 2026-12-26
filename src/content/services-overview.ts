// Text for the Services page (/services), and which services it shows. Their words are in services.ts and moon-circles.ts.
import { olderMoonCircles } from "@/content/moon-circles";
import { energyWork, holisticHealing, wellnessCoaching } from "@/content/services";

export const servicesOverview = {
  title: "Our Services",
  tagline: "Discover our range of holistic wellness services",
  learnMore: "Learn More",
  /** The cards, in this order. */
  services: [olderMoonCircles, energyWork, holisticHealing, wellnessCoaching],
};
