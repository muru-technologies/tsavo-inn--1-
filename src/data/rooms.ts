export interface Room {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number; // in USD (standard shown on website: $90 - $150)
  priceCurrency: string;
  priceFormatted: string;
  priceKsh: number;
  guests: number;
  maxGuests: number;
  bedType: string;
  size: string | null;
  view: string;
  amenities: string[];
  images: string[];
  featured: boolean;
  available: boolean;
}

export const ROOMS: Room[] = [
  {
    id: "deluxe-family-rooms",
    slug: "deluxe-family-rooms",
    name: "Deluxe Family Room",
    tagline: "Spacious sanctuary for families & group travelers",
    description:
      "A generous, light-filled suite thoughtfully arranged for families and travel parties. Featuring flexible bedding configurations, crisp linens, en-suite bathroom with hot shower, and direct access to the hotel’s quiet garden verandas.",
    price: 90,
    priceCurrency: "USD",
    priceFormatted: "$90 / night",
    priceKsh: 11500,
    guests: 3,
    maxGuests: 4,
    bedType: "1 Queen Bed + 1 Single Bed",
    size: "42 m²",
    view: "Tranquil Garden & Courtyard View",
    amenities: [
      "High-speed Wi-Fi",
      "Air Conditioning",
      "En-suite Bathroom with Hot Shower",
      "Satellite Flat-screen TV",
      "Tea & Coffee Making Facilities",
      "Private Garden Veranda",
      "Daily Housekeeping",
      "Complimentary Breakfast",
      "24/7 Room Service Access",
      "Secure On-site Parking",
    ],
    images: [
      "/images/room-deluxe-family.webp",
      "/images/room-interior-detail.webp",
      "/images/hotel-cottages.jpg",
      "/images/gardens-driveway.jpg",
    ],
    featured: true,
    available: true,
  },
  {
    id: "exclusive-deluxe-rooms",
    slug: "exclusive-deluxe-rooms",
    name: "Exclusive Deluxe Room",
    tagline: "Refined comfort for couples and safari adventurers",
    description:
      "Engineered for quiet relaxation after journeys between Nairobi and Mombasa or full-day game drives in Tsavo West. Features a handcrafted king bed, dedicated workstation, private veranda, and peaceful garden ambiance.",
    price: 120,
    priceCurrency: "USD",
    priceFormatted: "$120 / night",
    priceKsh: 15500,
    guests: 2,
    maxGuests: 2,
    bedType: "1 King Bed",
    size: "38 m²",
    view: "Veranda & Tropical Garden View",
    amenities: [
      "High-speed Wi-Fi",
      "Individually Controlled AC",
      "Private Bathroom with Premium Shower",
      "Smart TV with DStv Channels",
      "Mini Refrigerator",
      "Executive Workstation & Reading Light",
      "Veranda Seating Area",
      "Complimentary Breakfast",
      "Bottled Mineral Water",
      "Luggage Storage Assistance",
    ],
    images: [
      "/images/room-exclusive-deluxe.webp",
      "/images/room-cottage-bed.webp",
      "/images/gardens-driveway.jpg",
      "/images/reception-property.jpg",
    ],
    featured: true,
    available: true,
  },
  {
    id: "double-suite-rooms",
    slug: "double-suite-rooms",
    name: "Double Suite Room",
    tagline: "Spacious elegance with dedicated living space",
    description:
      "A serene double suite combining contemporary amenities with authentic Kenyan warmth. Offers a comfortable lounge seating area, plush bedding, modern bathroom fixtures, and swift access to the swimming pool pavilion.",
    price: 130,
    priceCurrency: "USD",
    priceFormatted: "$130 / night",
    priceKsh: 16800,
    guests: 2,
    maxGuests: 3,
    bedType: "1 Double Bed (or 2 Twin Beds)",
    size: "45 m²",
    view: "Poolside & Acacia Grounds View",
    amenities: [
      "High-speed Wi-Fi",
      "Climate-controlled AC",
      "Spacious Living / Sitting Area",
      "Smart Electronic Room Access",
      "Modern En-suite Bathroom",
      "Tea & Coffee Station",
      "24/7 Front Desk Assistance",
      "Complimentary Breakfast",
      "Swimming Pool Access",
      "Laundry Service on Request",
    ],
    images: [
      "/images/room-double-suite.webp",
      "/images/room-suite-interior.webp",
      "/images/hotel-grounds.jpg",
      "/images/pool-aerial.jpg",
    ],
    featured: true,
    available: true,
  },
  {
    id: "signature-suites-rooms",
    slug: "signature-suites-rooms",
    name: "Signature Suite Room",
    tagline: "The premier residential suite at Tsavo Inn",
    description:
      "Our most prestigious accommodation in Mtito Andei. Expansive living quarters featuring tasteful wood and stone appointments, a sumptuous Master King bed, private sitting room, and VIP hospitality attention throughout your stay.",
    price: 150,
    priceCurrency: "USD",
    priceFormatted: "$150 / night",
    priceKsh: 19500,
    guests: 2,
    maxGuests: 3,
    bedType: "1 Master King Bed",
    size: "54 m²",
    view: "Panoramic Resort Grounds & Tsavo Skyline",
    amenities: [
      "High-speed Wi-Fi",
      "Whisper-quiet Air Conditioning",
      "Separate Living Lounge with Sofa",
      "Smart Room Access & Smart 55\" TV",
      "Deluxe Bath Amenities & Bathrobes",
      "Private Veranda with Sunset Perspective",
      "Priority 24/7 Room Service",
      "Complimentary Gourmet Breakfast",
      "SGR Station Transfer Coordination",
      "Welcome Refreshment on Arrival",
    ],
    images: [
      "/images/room-signature-suite.webp",
      "/images/room-interior-detail.webp",
      "/images/reception-property.jpg",
      "/images/hero-aerial.jpg",
    ],
    featured: true,
    available: true,
  },
];

export function getRoomById(id: string): Room | undefined {
  return ROOMS.find((r) => r.id === id || r.slug === id);
}
