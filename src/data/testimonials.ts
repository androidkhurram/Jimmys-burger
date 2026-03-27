export type Testimonial = {
  quote: string;
  author: string;
  context: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Best smash burgers in Plano — juicy every time. We also ordered biryani for the office and it disappeared in minutes.",
    author: "Amna R.",
    context: "DoorDash • 5★",
  },
  {
    quote:
      "We used Jimmy’s for a Mehndi night — the karahi trays and naan were restaurant-quality. Guests kept asking who catered.",
    author: "Hassan K.",
    context: "Catering client",
  },
  {
    quote:
      "Finally a spot that nails American classics and desi food under one roof. Wings are crispy, karahi has real heat.",
    author: "Jordan M.",
    context: "Google review",
  },
  {
    quote:
      "Corporate lunch for 40 — on time, labeled, and the dietary notes were perfect. Will book again for QBR.",
    author: "Priya S.",
    context: "Corporate catering",
  },
];
