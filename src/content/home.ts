// Text for the home page. Layout lives in src/features/home/HomePage.tsx.
// The words of the services are in services.ts and moon-circles.ts.
import { siteLine, siteName } from "@/content/every-page";
import { moonCircles } from "@/content/moon-circles";
import { energyWork, holisticHealing, wellnessCoaching } from "@/content/services";

export const homeCopy = {
  title: siteName,
  line1: "Holistic Health & Wellness",
  line2: siteLine,
  heroButton: "Schedule a Session",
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
