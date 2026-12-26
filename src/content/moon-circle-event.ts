// Text for the Moon Circle event page (/events/moonCircles). Layout lives in src/features/events/MoonCircleEventPage.tsx.
// `icon` is a PrimeIcons class.

export const moonCircleEvent = {
  back: "Back to Events",
  title: "Moon Circle Ceremonies",
  intro:
    "Join us for a sacred gathering where we honor the lunar cycles, connect with our inner wisdom, and share in the collective energy of community healing and transformation.",
  button: "Reserve Your Space",

  details: [
    { title: "Next Ceremony", text: "Full Moon - April 23rd, 2024", icon: "pi pi-calendar" },
    { title: "Duration", text: "2.5 Hours (7:00 PM - 9:30 PM PST)", icon: "pi pi-clock" },
    { title: "Location", text: "Sacred Space Studio, Portland OR", icon: "pi pi-map-marker" },
    { title: "Group Size", text: "Limited to 12 participants", icon: "pi pi-users" },
  ],

  opening: {
    heading: "Opening Ritual",
    parts: [
      {
        title: "Sacred Space Creation",
        text: "We begin by creating a sacred container through gentle meditation, intention setting, and the ritual of calling in the four directions. This practice helps ground our energy and create a safe space for deep connection.",
      },
      {
        title: "Lunar Wisdom",
        text: "Together, we explore the current moon phase and its unique energetic qualities. Understanding these cosmic influences helps us align our intentions and work with the natural rhythms of the lunar cycle.",
      },
      {
        title: "Group Agreements",
        text: "We establish sacred agreements for our circle, ensuring everyone feels safe to share authentically. These include confidentiality, non-judgment, and honoring each person's unique journey.",
      },
    ],
  },

  checkIn: {
    heading: "Energy Check-in",
    text: "This gentle practice helps us arrive fully in the present moment and connect with our inner landscape. Through mindful awareness, we create space to honor where we are in this moment.",
    steps: [
      { title: "Centering", text: "Ground yourself through guided breath work and meditation." },
      { title: "Body Scan", text: "Tune into your physical sensations and emotional landscape." },
      { title: "Energy Assessment", text: "Notice where you feel expansion or contraction in your body." },
      { title: "Emotional Check-in", text: "Acknowledge and name your current emotional state." },
    ],
  },

  journaling: {
    heading: "Sacred Journaling",
    text: "Through the practice of sacred journaling, we create space for deep reflection and inner wisdom to emerge. Take your time with these prompts, allowing your intuition to guide your exploration.",
    topics: [
      {
        title: "Self-Discovery",
        text: "Explore your inner landscape and current state of being through these reflective prompts:",
        prompts: [
          "What emotions are present for you in this moment?",
          "What patterns or themes have you noticed in your life lately?",
          "What wisdom is your body trying to share with you?",
        ],
      },
      {
        title: "Lunar Connection",
        text: "Connect with the current phase of the moon and its influence on your journey:",
        prompts: [
          "How does this moon phase resonate with your current life situation?",
          "What are you ready to release or call in during this lunar cycle?",
          "What intentions would you like to set for this moon phase?",
        ],
      },
      {
        title: "Shadow Work",
        text: "Gently explore the aspects of yourself that may need acknowledgment and integration:",
        prompts: [
          "What parts of yourself are you struggling to accept?",
          "What limiting beliefs are ready to be transformed?",
          "What would your highest self say to you right now?",
        ],
      },
    ],
  },

  sharing: {
    heading: "Community Sharing",
    text: "The sharing circle is a sacred space where we come together to witness and support one another. Through mindful sharing and listening, we strengthen our connections and honor our collective wisdom.",
    guidelines: [
      { title: "Speak from the Heart", text: "Share authentically and vulnerably, allowing your truth to emerge naturally.", icon: "pi pi-heart-fill" },
      { title: "Listen with Presence", text: "Offer your full attention and hold space without judgment or advice-giving.", icon: "pi pi-volume-up" },
      { title: "Honor Confidentiality", text: "What is shared in the circle stays in the circle, creating a safe container for all.", icon: "pi pi-lock" },
      { title: "Practice Compassion", text: "Approach yourself and others with gentleness, understanding, and acceptance.", icon: "pi pi-heart" },
    ],
    formatHeading: "Sharing Format",
    format:
      "Each person will have sacred time to share their reflections, insights, or experiences. There is no pressure to share - you may pass if you wish to simply hold space for others. We use a talking piece to ensure each voice is heard fully.",
  },

  closing: {
    heading: "Closing Ritual",
    text: "As we prepare to close our sacred circle, we take time to integrate our experiences and anchor the wisdom we've gathered. This closing ritual helps us transition mindfully back into our daily lives while carrying forward the insights and connections we've made.",
    steps: [{ title: "Gratitude Circle" }, { title: "Integration" }, { title: "Blessing" }, { title: "Closing Prayer" }],
    parts: [
      {
        title: "Sacred Integration",
        text: "Take a moment to reflect on the insights, emotions, and connections you've experienced during our time together. Allow these experiences to settle into your being, knowing they will continue to unfold in the days ahead.",
      },
      {
        title: "Collective Blessing",
        text: "Together, we offer a blessing for each participant's journey, acknowledging the sacred container we've created and the wisdom we've shared. We close with a moment of silence, honoring the transformative power of community.",
      },
    ],
  },

  after: {
    heading: "Continue Your Journey",
    text: "The energy and insights from our moon circle continue to unfold long after we part. Here are some ways to stay connected and deepen your practice:",
    action: "Explore",
    /** Leave `link` out while the page does not exist: the words show, without a link that goes nowhere (issue #52). */
    resources: [
      { title: "Moon Phase Calendar", text: "Stay aligned with lunar cycles and plan your personal rituals.", icon: "pi pi-calendar" },
      { title: "Journaling Prompts", text: "Continue your reflection journey with daily prompts and guidance.", icon: "pi pi-book" },
      { title: "Community Forum", text: "Connect with fellow participants and share your ongoing journey.", icon: "pi pi-users" },
      { title: "Upcoming Events", text: "Discover and register for future ceremonies and workshops.", icon: "pi pi-calendar-plus", link: "/events" },
    ] as { title: string; text: string; icon: string; link?: string }[],
  },

  /** Not shown until the newsletter works (issue #15). */
  newsletter: {
    heading: "Stay Connected",
    text: "Join our newsletter to receive monthly moon wisdom, ritual suggestions, and exclusive invitations to upcoming ceremonies.",
    button: "Subscribe to Moon Letters",
  },
};
