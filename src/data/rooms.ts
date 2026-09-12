import { OFFICIAL_RATE_CARD } from './rates';

export interface Room {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  rateCategory: 'single' | 'double' | 'triple';
  price: number; // in USD (standard non-resident rate: $90 - $160)
  priceCurrency: string;
  priceFormatted: string;
  priceKsh: number; // in KSh (official resident rate: 5,336 - 11,136 KSh)
  priceKshFormatted: string;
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
    id: "single-standard-room",
    slug: "single-standard-room",
    name: "Single Standard Room",
    tagline: "Peaceful haven with queen-size bed for solo travelers & drivers",
    description:
      "A quiet, comfortable sanctuary designed for solo safari travelers, business guests, or road drivers needing restful sleep between Nairobi and Mombasa. Complete with a plush queen-size bed, private en-suite bathroom, hot shower, cooling ceiling fan, work desk, and private garden patio.",
    rateCategory: "single",
    price: OFFICIAL_RATE_CARD.single.nonResident.bb, // $90
    priceCurrency: "USD",
    priceFormatted: "$90 / night",
    priceKsh: OFFICIAL_RATE_CARD.single.resident.rackRate.bb, // 5,336 KSh
    priceKshFormatted: "KSh 5,336 / night",
    guests: 1,
    maxGuests: 1,
    bedType: "1 Queen-size Bed",
    size: "26 m²",
    view: "Quiet Courtyard & Garden View",
    amenities: [
      "High-speed Wi-Fi",
      "Cooling Ceiling Fan",
      "En-suite Bathroom with Hot Shower",
      "Smart TV (no DStv at the moment)",
      "Dedicated Workstation",
      "Complimentary Breakfast",
      "Daily Housekeeping",
      "Secure On-site Parking",
    ],
    images: [
      "/images/room-cottage-bed.webp",
      "/images/room-interior-detail.webp",
      "/images/hotel-cottages.jpg",
      "/images/gardens-driveway.jpg",
    ],
    featured: false,
    available: true,
  },
  {
    id: "exclusive-deluxe-rooms",
    slug: "exclusive-deluxe-rooms",
    name: "Exclusive Deluxe Room",
    tagline: "Refined comfort with king-size bed for couples & safari adventurers",
    description:
      "Engineered for quiet relaxation after journeys between Nairobi and Mombasa or full-day game drives in Tsavo West. Features a handcrafted king-size bed, cooling ceiling fan, dedicated workstation, private veranda, and peaceful garden ambiance.",
    rateCategory: "double",
    price: OFFICIAL_RATE_CARD.double.nonResident.bb, // $120
    priceCurrency: "USD",
    priceFormatted: "$120 / night",
    priceKsh: OFFICIAL_RATE_CARD.double.resident.rackRate.bb, // 7,540 KSh
    priceKshFormatted: "KSh 7,540 / night",
    guests: 2,
    maxGuests: 2,
    bedType: "1 King-size Bed",
    size: "38 m²",
    view: "Veranda & Tropical Garden View",
    amenities: [
      "High-speed Wi-Fi",
      "Cooling Ceiling Fan",
      "Private Bathroom with Premium Shower",
      "Smart TV (no DStv at the moment)",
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
    tagline: "Spacious elegance with king-size bed & dedicated lounge",
    description:
      "A serene double suite combining contemporary comfort with authentic Kenyan warmth. Offers a comfortable lounge seating area, plush king-size bed, cooling ceiling fan, modern bathroom fixtures, and swift access to the swimming pool pavilion.",
    rateCategory: "double",
    price: OFFICIAL_RATE_CARD.double.nonResident.bb, // $120
    priceCurrency: "USD",
    priceFormatted: "$120 / night",
    priceKsh: OFFICIAL_RATE_CARD.double.resident.rackRate.bb, // 7,540 KSh
    priceKshFormatted: "KSh 7,540 / night",
    guests: 2,
    maxGuests: 3,
    bedType: "1 King-size Bed",
    size: "45 m²",
    view: "Poolside & Acacia Grounds View",
    amenities: [
      "High-speed Wi-Fi",
      "Cooling Ceiling Fan",
      "Spacious Living / Sitting Area",
      "Smart TV (no DStv at the moment)",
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
    id: "deluxe-family-rooms",
    slug: "deluxe-family-rooms",
    name: "Deluxe Family / Triple Room",
    tagline: "Spacious sanctuary for families & group travelers",
    description:
      "A generous, light-filled suite thoughtfully arranged for families and travel parties. Featuring flexible bedding configurations (3 single beds or 1 queen-size bed and a single bed), crisp linens, cooling ceiling fan, en-suite bathroom with hot shower, and direct access to the hotel’s quiet garden verandas.",
    rateCategory: "triple",
    price: OFFICIAL_RATE_CARD.triple.nonResident.bb, // $160
    priceCurrency: "USD",
    priceFormatted: "$160 / night",
    priceKsh: OFFICIAL_RATE_CARD.triple.resident.rackRate.bb, // 11,136 KSh
    priceKshFormatted: "KSh 11,136 / night",
    guests: 3,
    maxGuests: 4,
    bedType: "3 Single Beds or 1 Queen-size Bed + 1 Single Bed",
    size: "42 m²",
    view: "Tranquil Garden & Courtyard View",
    amenities: [
      "High-speed Wi-Fi",
      "Cooling Ceiling Fan",
      "En-suite Bathroom with Hot Shower",
      "Smart TV (no DStv at the moment)",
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
    id: "signature-suites-rooms",
    slug: "signature-suites-rooms",
    name: "Signature Suite Room",
    tagline: "The premier residential master suite with king-size bed",
    description:
      "Our most prestigious accommodation in Mtito Andei. Expansive living quarters featuring tasteful wood and stone appointments, a sumptuous Master King-size bed, cooling ceiling fan, private sitting room, and VIP hospitality attention throughout your stay.",
    rateCategory: "double",
    price: OFFICIAL_RATE_CARD.double.nonResident.bb, // $120 standard double base, or $150 suite tier
    priceCurrency: "USD",
    priceFormatted: "$120 / night",
    priceKsh: OFFICIAL_RATE_CARD.double.resident.rackRate.bb, // 7,540 KSh
    priceKshFormatted: "KSh 7,540 / night",
    guests: 2,
    maxGuests: 3,
    bedType: "1 Master King-size Bed",
    size: "54 m²",
    view: "Panoramic Resort Grounds & Tsavo Skyline",
    amenities: [
      "High-speed Wi-Fi",
      "Cooling Ceiling Fan",
      "Separate Living Lounge with Sofa",
      "Smart 55\" TV (no DStv at the moment)",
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
