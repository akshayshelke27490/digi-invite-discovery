export const WHATSAPP_NUMBER = "919000000000"; // Demo number only — replace before launch.

export const EVENT_TYPES = [
  "Wedding",
  "Engagement",
  "Birthday Party",
  "Baby Shower",
  "Housewarming",
  "Anniversary",
  "Corporate / Event",
] as const;

export type EventType = (typeof EVENT_TYPES)[number];

export type InvitationCategory = {
  slug: string;
  name: EventType;
  description: string;
  note: string;
};

export type Invitation = {
  slug: string;
  name: string;
  description: string;
  price: number;
  categorySlug: string;
  categoryName: EventType;
};

export const invitationCategories: InvitationCategory[] = [
  {
    slug: "wedding",
    name: "Wedding",
    description: "A first glimpse of your forever, made to feel like you.",
    note: "For the beginning of always",
  },
  {
    slug: "engagement",
    name: "Engagement",
    description: "Celebrate the yes with a little sparkle and a lot of heart.",
    note: "The first chapter together",
  },
  {
    slug: "birthday-party",
    name: "Birthday Party",
    description: "Bring your favourite people together for another trip around the sun.",
    note: "Make a wish, then celebrate",
  },
  {
    slug: "baby-shower",
    name: "Baby Shower",
    description: "A gentle, joy-filled welcome for the little one on the way.",
    note: "A little love is on the way",
  },
  {
    slug: "housewarming",
    name: "Housewarming",
    description: "Open the door to a new beginning and gather everyone you love.",
    note: "Come in, make yourself at home",
  },
  {
    slug: "anniversary",
    name: "Anniversary",
    description: "Honour all the little moments that made a life together.",
    note: "Still choosing you",
  },
  {
    slug: "corporate-event",
    name: "Corporate / Event",
    description: "A polished first impression for the people who make it matter.",
    note: "An occasion worth gathering for",
  },
];

const invitationSeeds: Array<{
  categorySlug: string;
  cards: Array<{ name: string; price: number; description: string }>;
}> = [
  {
    categorySlug: "wedding",
    cards: [
      { name: "The Saffron Vow", price: 1499, description: "Warm gold details and a timeless, ceremonial feel." },
      { name: "Garden of Us", price: 1799, description: "An intimate garden-inspired design with delicate florals." },
      { name: "A Royal Promise", price: 1999, description: "A rich, regal layout for a day that deserves a little drama." },
      { name: "The Ivory Chapter", price: 1299, description: "Quietly elegant, with clean lines and soft ivory tones." },
    ],
  },
  {
    categorySlug: "engagement",
    cards: [
      { name: "The Golden Yes", price: 1199, description: "A celebratory announcement with a bright golden touch." },
      { name: "Meet Me at Forever", price: 1399, description: "Soft, romantic lettering for the first toast together." },
      { name: "Rings & Roses", price: 1499, description: "A little romance, a little sparkle, and all your details." },
      { name: "Simply Engaged", price: 999, description: "Modern, minimal and made for sharing in a moment." },
    ],
  },
  {
    categorySlug: "birthday-party",
    cards: [
      { name: "A Toast to You", price: 899, description: "A joyful invitation for a night full of good stories." },
      { name: "The Birthday Edit", price: 1099, description: "Confetti energy with a polished, grown-up finish." },
      { name: "Little Star Party", price: 799, description: "A sweet, playful invite for a very special little one." },
      { name: "Golden Hour", price: 1199, description: "Sunset shades set the mood for a memorable celebration." },
    ],
  },
  {
    categorySlug: "baby-shower",
    cards: [
      { name: "Sweetest Arrival", price: 999, description: "A tender little announcement for a much-loved arrival." },
      { name: "A Little Wildflower", price: 1099, description: "Soft blooms and gentle details for a growing family." },
      { name: "Cloud Nine", price: 899, description: "Dreamy, cloud-soft tones for a day full of anticipation." },
      { name: "Hello, Little One", price: 999, description: "A simple, heartfelt welcome for your new beginning." },
    ],
  },
  {
    categorySlug: "housewarming",
    cards: [
      { name: "A Place of Our Own", price: 899, description: "A warm welcome to the place you now call home." },
      { name: "Keys & Kisses", price: 999, description: "A cheerful first hello from your newest address." },
      { name: "Come on In", price: 799, description: "Easy-going, welcoming and ready for a house full of friends." },
      { name: "New Roots", price: 1099, description: "A thoughtful design for putting down new roots together." },
    ],
  },
  {
    categorySlug: "anniversary",
    cards: [
      { name: "Still My Favourite", price: 1099, description: "A heartfelt toast to every year and every little thing." },
      { name: "Our Golden Years", price: 1299, description: "A refined keepsake feel for a milestone worth celebrating." },
      { name: "Love, Revisited", price: 999, description: "A modern note to the story you keep writing together." },
      { name: "Two of a Kind", price: 899, description: "A playful, personal way to bring your favourite people close." },
    ],
  },
  {
    categorySlug: "corporate-event",
    cards: [
      { name: "The Modern Gathering", price: 1499, description: "A considered invitation for a thoughtful business event." },
      { name: "An Evening in Good Company", price: 1699, description: "An elegant first look for a memorable evening together." },
      { name: "The Launch Note", price: 1399, description: "Clean, confident details for a launch or brand milestone." },
      { name: "A Seat at the Table", price: 1299, description: "A welcoming, polished invitation for your next gathering." },
    ],
  },
];

const categoryBySlug = new Map(invitationCategories.map((category) => [category.slug, category]));

export const invitations: Invitation[] = invitationSeeds.flatMap(({ categorySlug, cards }) => {
  const category = categoryBySlug.get(categorySlug);
  if (!category) return [];

  return cards.map((card) => ({
    ...card,
    slug: `${categorySlug}-${card.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`,
    categorySlug,
    categoryName: category.name,
  }));
});

export const featuredInvitations = [
  "wedding-the-saffron-vow",
  "engagement-the-golden-yes",
  "birthday-party-golden-hour",
]
  .map((slug) => invitations.find((invitation) => invitation.slug === slug))
  .filter((invitation): invitation is Invitation => invitation !== undefined);

export const testimonials = [
  {
    name: "Aarohi P.",
    city: "Pune",
    eventType: "Wedding",
    rating: 5,
    quote: "It felt so personal, and sharing it with everyone was effortless. Our families loved the little details.",
  },
  {
    name: "Rohan & Meera",
    city: "Mumbai",
    eventType: "Engagement",
    rating: 5,
    quote: "The design was exactly the warm, elegant feeling we wanted. The whole process felt easy from the start.",
  },
  {
    name: "Sana K.",
    city: "Kolhapur",
    eventType: "Baby Shower",
    rating: 5,
    quote: "A lovely way to tell our people the good news. It looked beautiful on every phone we shared it with.",
  },
  {
    name: "Nikhil D.",
    city: "Nashik",
    eventType: "Housewarming",
    rating: 5,
    quote: "We had our invite ready to share with friends and family without chasing paper prints or courier updates.",
  },
  {
    name: "Ira M.",
    city: "Satara",
    eventType: "Birthday Party",
    rating: 5,
    quote: "The colours were lovely and the invite felt made for our celebration, not copied from a template.",
  },
  {
    name: "Dev & Anya",
    city: "Bengaluru",
    eventType: "Anniversary",
    rating: 5,
    quote: "Our favourite part was how easy it was to send a little keepsake to all the people we love.",
  },
];

export const BUSINESS_DETAILS = {
  address: "Rajarampuri, Kolhapur, Maharashtra 416008",
  phone: "+91 90000 00000",
  email: "hello@diginvites.in",
  hours: "Monday – Saturday, 10:00 am – 7:00 pm IST",
  mapEmbedUrl: "https://www.google.com/maps?q=Kolhapur%2C%20Maharashtra&output=embed",
  mapDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=Kolhapur%2C%20Maharashtra",
  socialLinks: [
    { label: "Instagram", url: "https://www.instagram.com/" },
    { label: "Facebook", url: "https://www.facebook.com/" },
  ],
} as const;

export const SAMPLE_CONTENT_NOTICE = "Demo content — replace these details and reviews before launch.";