// Central content for the Recraft landing page.
// Swap the placeholder details (address, phone, hours, photos) for real ones.

export const SITE = {
  name: "Recraft",
  wordmark: "RECRAFT",
  tagline: "An intimate cocktail house",
  blurb:
    "An intimate cocktail house inside a converted vintage home — low light, aged wood and brick, and hand-crafted cocktails. Refined, unpretentious, timeless.",
  instagram: "https://www.instagram.com/recraft.bar/",
  instagramHandle: "@recraft.bar",
  // TODO: replace with the bar's real details
  email: "hello@recraft.bar",
  phone: "+63 900 000 0000",
  address: {
    line1: "A converted house on a quiet street",
    line2: "No sign on the door — look for the matte-black exterior",
    city: "Find us after dark",
  },
};

export const NAV = [
  { label: "The House", href: "#story" },
  { label: "The Pour", href: "#cocktails" },
  { label: "Inside", href: "#gallery" },
  { label: "Visit", href: "#visit" },
] as const;

export const MARQUEE = [
  "Hand-crafted",
  "Edison-lit",
  "Aged wood & brick",
  "Intimate",
  "Speakeasy",
  "Refined, unpretentious",
  "Modern yet timeless",
];

export const COCKTAILS = [
  {
    name: "Ember & Oak",
    base: "Bourbon",
    notes: "Smoked old fashioned, charred oak, burnt orange.",
    price: "₱420",
  },
  {
    name: "Velvet Hour",
    base: "Gin",
    notes: "Elderflower, jasmine, a whisper of citrus.",
    price: "₱400",
  },
  {
    name: "Brick & Honey",
    base: "Mezcal",
    notes: "Wildflower honey, smoked chili, lime.",
    price: "₱440",
  },
  {
    name: "The Lived-In",
    base: "Aged rum",
    notes: "Vanilla, bitter cocoa, warm baking spice.",
    price: "₱430",
  },
  {
    name: "Low Amber",
    base: "Amontillado",
    notes: "Fig, toasted walnut, a long golden finish.",
    price: "₱410",
  },
  {
    name: "Quiet Conversation",
    base: "Clarified milk punch",
    notes: "Bergamot, oolong tea, soft and luminous.",
    price: "₱420",
  },
];

export const GALLERY = [
  { title: "The list", caption: "Signature serves", src: "/images/gallery-1.jpg" },
  { title: "Good company", caption: "Shared, slowly", src: "/images/gallery-2.jpg" },
  { title: "After hours", caption: "A nightcap in low light", src: "/images/gallery-3.jpg" },
  { title: "Neat", caption: "Aged spirits, unhurried", src: "/images/gallery-4.jpg" },
  { title: "The maker", caption: "Built to order", src: "/images/gallery-5.jpg" },
  { title: "The room", caption: "Warm light, low ceilings", src: "/images/gallery-6.jpg" },
];

export const HOURS = [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday – Thursday", time: "6:00 PM – 12:00 AM" },
  { day: "Friday – Saturday", time: "6:00 PM – 2:00 AM" },
  { day: "Sunday", time: "6:00 PM – 11:00 PM" },
];
