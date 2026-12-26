// The Events page: the events, and the text around them. Layout lives in src/features/events/.

export interface Event {
  title: string;
  /** Year-month-day, such as "2027-01-03". The page writes it out as "January 3rd, 2027". */
  date: string;
  /** Only for an event of more than one day. */
  lastDay?: string;
  time: string;
  description: string;
  /** Where its button goes. Leave it out for the Contact page, with the booking calendar. */
  link?: string;
}

/** In any order: the page shows the soonest first, and moves an event to "Past events" the day after. */
export const events: Event[] = [
  {
    title: "Full Moon Circle",
    date: "2024-04-23",
    time: "7:00 PM - 9:30 PM PST",
    description:
      "Join us for a sacred gathering under the full moon. Experience deep connection, healing, and transformation through guided meditation, journaling, and sharing.",
  },
  {
    title: "Sound Healing Journey",
    date: "2024-05-15",
    time: "6:30 PM - 8:30 PM PST",
    description:
      "Immerse yourself in the healing vibrations of crystal bowls, gongs, and sacred instruments. A deeply restorative experience for mind, body, and spirit.",
  },
  {
    title: "New Moon Ceremony",
    date: "2024-05-08",
    time: "7:00 PM - 9:00 PM PST",
    description:
      "Set powerful intentions and plant seeds for your future during this new moon ceremony. Includes guided visualization, ritual work, and community support.",
  },
  {
    title: "Women's Sacred Circle",
    date: "2024-06-01",
    time: "2:00 PM - 5:00 PM PST",
    description:
      "A nurturing space for women to gather, share, and support one another. Experience the power of sisterhood through ritual, movement, and authentic connection.",
  },
];

export const eventsCopy = {
  title: "Upcoming Events",
  button: "Reserve Your Space",
  tagline: "Join our transformative gatherings and ceremonies",
  /** Shown while no event is planned. */
  noneTitle: "Nothing is planned just now",
  noneText: "New gatherings will appear here as soon as they have a date.",
  noneButton: "Schedule a Session",
  /** Above the events that are over. They move there by themselves the day after. */
  pastHeading: "Past events",
};
