/* Reviews page (/reviews). Testimonials come from `testimonials` in site.ts  */
/* (PLACEHOLDER samples) and platforms from `reviewPlatforms`. Never add       */
/* AggregateRating or Review schema until real, verifiable reviews exist.      */

export const reviewsPage = {
  metaTitle: "Client Reviews | What Businesses Say About Us",
  metaDescription:
    "Read what clients say about working with American Website Co on websites, SEO, social media and AI, and find us on DesignRush, Clutch, Thumbtack, Bark and Trustpilot.",
  h1: { before: "What clients", accent: "say" },
  lead: "Honest feedback from the businesses we work with, and where to find us on independent review platforms.",
  sampleNote: "Sample reviews shown for layout.",
  promise: [
    { title: "Real clients only", body: "Every review comes from a business we have worked with. We never buy, write or swap reviews." },
    { title: "We reply to every review", body: "Good or bad, we read and answer every review, and we use the feedback to improve how we work." },
    { title: "Problems get fixed", body: "If something is not right, we want to hear it first. Tell us and we will make it right." },
  ],
  leaveReview: {
    title: "Worked with us?",
    accent: "Leave a review",
    body: "Your feedback helps other businesses choose the right partner and helps us keep improving. It only takes a couple of minutes.",
  },
};
