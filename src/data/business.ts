export const business = {
  name: "Ho's Team Barbers & Hairstylists",
  tagline: "Church-Wellesley Village's walk-in barbershop",
  phone: "(416) 922-5295",
  phoneHref: "tel:+14169225295",
  smsHref: "sms:+14169225295",
  address: "66A Wellesley St E, Toronto, ON M4Y 1G2",
  neighbourhood: "Church-Wellesley Village",
  googleMapsUrl:
    "https://www.google.com/maps/place/Ho's+Team+Barbers+%26+Hairstylists/@43.6657436,-79.3813854,17z",
  googleRating: 4.2,
  googleReviewCount: 324,
  wheelchairAccessible: true,
  cashOnly: true,
  walkInFriendly: true,
};

export const businessHours = {
  confirmed: true,
  days: [
    { label: "Monday", hours: "9:00 AM – 8:00 PM" },
    { label: "Tuesday", hours: "9:00 AM – 8:00 PM" },
    { label: "Wednesday", hours: "9:00 AM – 8:00 PM" },
    { label: "Thursday", hours: "9:00 AM – 8:00 PM" },
    { label: "Friday", hours: "9:00 AM – 8:00 PM" },
    { label: "Saturday", hours: "9:00 AM – 7:00 PM" },
    { label: "Sunday", hours: "11:00 AM – 6:00 PM" },
  ],
};

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#book", label: "Book" },
  { href: "#reviews", label: "Reviews" },
  { href: "#about", label: "About" },
  { href: "#visit", label: "Visit" },
];

export type Service = {
  name: string;
  description: string;
  image: string;
};

export const services: Service[] = [
  {
    name: "Haircuts & Fades",
    description: "Classic cuts, skin fades, and tapers — walk in, no appointment needed.",
    image: "https://images.unsplash.com/photo-1693755807658-17ce5331aacb?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Beard & Hot Towel Shaves",
    description: "Beard trims and traditional hot towel shaves.",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Head Shaves & Trims",
    description: "Clean head shaves and precision trims.",
    image: "https://images.unsplash.com/photo-1532710093739-9470acff878f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Hair Colour & Styling",
    description: "Colour and styling services alongside the barbershop basics.",
    image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=1200&auto=format&fit=crop",
  },
];

export const reviewThemes = [
  { label: "Kind staff", mentions: 6 },
  { label: "Shaving", mentions: 7 },
  { label: "Quick haircut", mentions: 5 },
  { label: "Fade cut", mentions: 3 },
  { label: "Beard trim", mentions: 3 },
  { label: "No appointment needed", mentions: 2 },
];
