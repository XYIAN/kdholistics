// Text for the home page. Layout lives in src/features/home/HomePage.tsx.
// The words of the services are in services.ts and moon-circles.ts.
import { moonCircles } from "@/content/moon-circles";
import { energyWork, holisticHealing, wellnessCoaching } from "@/content/services";

export const homeCopy = {
  /** On the photo. */
  title: "Reconnect With the Wisdom Within You.",
  /** The name of the page in search results and on the browser's tab. */
  pageName: "Holistic Health & Wellness",
  servicesHeading: "Our Services",
  learnMore: "Learn More",
  aboutHeading: "About Us",
  aboutText:
    "Dedicated to providing holistic wellness solutions that nurture your complete well-being. Our approach combines traditional wisdom with modern practices.",
  aboutButton: "Read More",
  connectHeading: "Connect with Kas",
  connectText: "Begin your wellness journey today",
  connectButton: "Contact Kas",
};

/** The cards on the home page, in this order. Four fill a row. */
export const homeServices = [holisticHealing, energyWork, moonCircles, wellnessCoaching];
