export type Testimonial = {
  name: string;
  location: string;
  quote: string;
  youtubeId?: string; // set once the video review is live
  role: "Buyer" | "Seller" | "Investor";
};

// Add real client testimonials here as they come in. Written quote is
// required; youtubeId is optional \u2014 leave it off for a text-only card
// until the video review exists.
// v0.6: placeholder removed — the page shows the Google Reviews block until
// real quotes are added here (copy them from Google Reviews with permission).
export const testimonials: Testimonial[] = [];

export const GOOGLE_REVIEWS_URL = "https://share.google/XXTT1EE0G7dCoYuws";
export const GOOGLE_RATING = "5.0";
export const GOOGLE_REVIEW_COUNT = 42;
