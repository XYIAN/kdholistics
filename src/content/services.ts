// Text for the service pages. Edit the words here; the layout, one for all of them, is src/features/services/ServicePage.tsx.

import { moonCircles } from "@/content/moon-circles";

export interface ServiceContent {
  /** The address of the page: "energy-work" is holistickas.com/services/energy-work. Small letters, numbers and dashes. */
  slug: string;
  /** The icon and the sentence on its cards. Without a sentence a card shows the line under the title. */
  icon: string;
  onServices?: string;
  title: string;
  tagline: string;
  aboutHeading: string;
  description: string;
  /** Optional: a second paragraph. */
  aboutExtra?: string;
  approachesHeading: string;
  /** `icon` is a PrimeIcons class, see node_modules/primeicons/primeicons.css for the names this version has */
  approaches: { title: string; description: string; icon: string }[];
  benefits: string[];
  /** Optional: a heading and a sentence above the button. Leave them out rather than inventing words. */
  ctaHeading?: string;
  ctaText?: string;
  ctaButton: string;
  /** Optional: a photo beside the title, square or upright, or "moon" for a drawn one. `alt` says what is in it, for people who cannot see it. */
  picture?: { src: string; alt: string } | "moon";
}

/** The same on every service page. */
export const benefitsHeading = "Benefits";

export const energyWork: ServiceContent = {
  slug: "energy-work",
  icon: "pi pi-sun",
  picture: { src: "/images/crystal-in-hands.webp", alt: "Two hands holding a large blue crystal" },
  onServices: "Experience transformative Reiki and energy healing sessions",
  title: "Energy Work",
  tagline: "Restore balance and vitality through powerful energy healing practices",
  aboutHeading: "About Energy Work",
  description:
    "Energy work at HolisticKas focuses on restoring and maintaining your body's natural energy flow. Through various modalities including Reiki, chakra balancing, and energy healing, we help clear blockages and promote harmony in your energetic system.",
  approachesHeading: "Our Approaches",
  approaches: [
    {
      title: "Reiki Healing",
      description: "Traditional Japanese energy healing for balance and wellness",
      icon: "pi pi-heart",
    },
    {
      title: "Chakra Balancing",
      description: "Aligning and harmonizing your body's energy centers",
      icon: "pi pi-circle",
    },
    { title: "Aura Cleansing", description: "Purifying and strengthening your energetic field", icon: "pi pi-star" },
    { title: "Distance Healing", description: "Remote energy work for healing anywhere", icon: "pi pi-globe" },
  ],
  benefits: [
    "Deep relaxation and stress relief",
    "Emotional healing and balance",
    "Enhanced energy flow",
    "Chakra balancing and alignment",
    "Relief from physical discomfort",
    "Improved mental clarity",
    "Greater sense of well-being",
  ],
  ctaHeading: "Experience Energy Healing",
  ctaText: "Ready to restore your energy balance? Book a session to begin your healing journey.",
  ctaButton: "Schedule a Session",
};

export const holisticHealing: ServiceContent = {
  slug: "holistic-healing",
  icon: "pi pi-heart-fill",
  picture: {
    src: "/images/twisted-candles.webp",
    alt: "Three burning candles on a mirrored tray, two of them twisted",
  },
  onServices: "Comprehensive wellness approaches for mind-body balance",
  title: "Holistic Healing",
  tagline: "Experience comprehensive wellness through natural healing practices",
  aboutHeading: "About Holistic Healing",
  description:
    "At HolisticKas, we embrace a comprehensive approach to healing that addresses the physical, emotional, mental, and spiritual aspects of well-being. Our holistic healing services are designed to support your body's natural healing abilities while promoting balance and harmony in all areas of your life.",
  approachesHeading: "Our Approaches",
  approaches: [
    {
      title: "Natural Remedies",
      description: "Using nature's healing power for optimal wellness",
      icon: "pi pi-sparkles",
    },
    { title: "Mind-Body Connection", description: "Integrating mental and physical well-being", icon: "pi pi-heart" },
    { title: "Energy Balance", description: "Harmonizing your body's energy systems", icon: "pi pi-sun" },
    { title: "Lifestyle Support", description: "Creating sustainable healthy habits", icon: "pi pi-compass" },
  ],
  benefits: [
    "Comprehensive wellness assessment",
    "Natural healing techniques",
    "Stress reduction and management",
    "Improved sleep quality",
    "Enhanced immune function",
    "Better digestive health",
    "Emotional balance and clarity",
  ],
  ctaHeading: "Begin Your Healing Journey",
  ctaText: "Ready to experience holistic healing? Schedule a consultation to start your wellness journey.",
  ctaButton: "Schedule a Consultation",
};

export const wellnessCoaching: ServiceContent = {
  slug: "wellness-coaching",
  icon: "pi pi-users",
  picture: { src: "/images/kas-in-the-hills.webp", alt: "Kas outdoors above a dry valley, in a patterned shawl" },
  onServices: "Personalized guidance for optimal health and well-being",
  title: "Wellness Coaching",
  tagline: "Achieve your wellness goals with personalized guidance and support",
  aboutHeading: "About Wellness Coaching",
  description:
    "Wellness coaching at HolisticKas is a collaborative journey that empowers you to achieve your optimal health and well-being. Through personalized guidance and support, we help you develop sustainable lifestyle practices that align with your unique needs and goals.",
  approachesHeading: "Our Approach",
  approaches: [
    {
      title: "Holistic Assessment",
      description: "Comprehensive evaluation of your wellness needs and goals",
      icon: "pi pi-chart-line",
    },
    {
      title: "Custom Planning",
      description: "Tailored strategies for your unique wellness journey",
      icon: "pi pi-pencil",
    },
    {
      title: "Ongoing Support",
      description: "Regular check-ins and adjustments to your wellness plan",
      icon: "pi pi-users",
    },
    {
      title: "Progress Tracking",
      description: "Measuring and celebrating your wellness achievements",
      icon: "pi pi-chart-bar",
    },
  ],
  benefits: [
    "Personalized wellness strategy",
    "Sustainable lifestyle changes",
    "Increased self-awareness",
    "Better health habits",
    "Improved work-life balance",
    "Enhanced personal growth",
    "Greater life satisfaction",
  ],
  ctaHeading: "Start Your Wellness Journey",
  ctaText: "Ready to transform your life? Schedule a consultation to begin your personalized wellness journey.",
  ctaButton: "Schedule a Consultation",
};

/** Every service page there is. A service that is not in this list has no page. */
export const servicePages = [energyWork, holisticHealing, moonCircles, wellnessCoaching];
