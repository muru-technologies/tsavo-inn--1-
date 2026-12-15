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

// Twin and Double both use the existing official double-occupancy tariff.
const commonAmenities = [
  "High-speed Wi-Fi",
  "Cooling Ceiling Fan",
  "En-suite Bathroom with Hot Shower",
  "Complimentary Breakfast",
  "Daily Housekeeping",
  "Secure On-site Parking",
];

export const ROOMS: Room[] = [
  {
    id: "twin-room",
    slug: "twin-room",
    name: "Twin Room",
    tagline: "Two separate single beds",
    description: "A comfortable room for two guests travelling together who prefer separate beds.",
    rateCategory: "double",
    price: OFFICIAL_RATE_CARD.double.nonResident.bb,
    priceCurrency: "USD",
    priceFormatted: `\$${OFFICIAL_RATE_CARD.double.nonResident.bb} / night`,
    priceKsh: OFFICIAL_RATE_CARD.double.resident.rackRate.bb,
    priceKshFormatted: `KSh ${OFFICIAL_RATE_CARD.double.resident.rackRate.bb.toLocaleString()} / night`,
    guests: 2,
    maxGuests: 2,
    bedType: "2 Single Beds",
    size: null,
    view: "Garden & Courtyard",
    amenities: [...commonAmenities],
    images: [
      "/images/bundle/twin-beds.webp",
      "/images/bundle/twin-room-view.webp",
      "/images/bundle/twin-veranda.webp",
    ],
    featured: true,
    available: true,
  },
  {
    id: "double-room",
    slug: "double-room",
    name: "Double Room",
    tagline: "King-size bed",
    description: "A relaxing room with a king-size bed, suitable for couples or two guests sharing.",
    rateCategory: "double",
    price: OFFICIAL_RATE_CARD.double.nonResident.bb,
    priceCurrency: "USD",
    priceFormatted: `\$${OFFICIAL_RATE_CARD.double.nonResident.bb} / night`,
    priceKsh: OFFICIAL_RATE_CARD.double.resident.rackRate.bb,
    priceKshFormatted: `KSh ${OFFICIAL_RATE_CARD.double.resident.rackRate.bb.toLocaleString()} / night`,
    guests: 2,
    maxGuests: 2,
    bedType: "1 King-size Bed",
    size: null,
    view: "Garden & Courtyard",
    amenities: [...commonAmenities],
    images: [
      "/images/bundle/double-king.webp",
      "/images/bundle/double-king-view.webp",
      "/images/bundle/double-seating.webp",
    ],
    featured: true,
    available: true,
  },
  {
    id: "single-room",
    slug: "single-room",
    name: "Single Room",
    tagline: "Queen-size bed",
    description: "A comfortable room with a queen-size bed for solo travellers.",
    rateCategory: "single",
    price: OFFICIAL_RATE_CARD.single.nonResident.bb,
    priceCurrency: "USD",
    priceFormatted: `\$${OFFICIAL_RATE_CARD.single.nonResident.bb} / night`,
    priceKsh: OFFICIAL_RATE_CARD.single.resident.rackRate.bb,
    priceKshFormatted: `KSh ${OFFICIAL_RATE_CARD.single.resident.rackRate.bb.toLocaleString()} / night`,
    guests: 1,
    maxGuests: 1,
    bedType: "1 Queen-size Bed",
    size: null,
    view: "Garden & Courtyard",
    amenities: [...commonAmenities],
    images: [
      "/images/bundle/single-queen.webp",
      "/images/bundle/single-interior.webp",
      "/images/bundle/single-veranda.webp",
    ],
    featured: true,
    available: true,
  },
  {
    id: "triple-room",
    slug: "triple-room",
    name: "Triple Room",
    tagline: "Suitable for families and groups travelling together",
    description: "A spacious room for families and groups travelling together, with bedding for three guests.",
    rateCategory: "triple",
    price: OFFICIAL_RATE_CARD.triple.nonResident.bb,
    priceCurrency: "USD",
    priceFormatted: `\$${OFFICIAL_RATE_CARD.triple.nonResident.bb} / night`,
    priceKsh: OFFICIAL_RATE_CARD.triple.resident.rackRate.bb,
    priceKshFormatted: `KSh ${OFFICIAL_RATE_CARD.triple.resident.rackRate.bb.toLocaleString()} / night`,
    guests: 3,
    maxGuests: 3,
    bedType: "3 Single Beds or 1 Queen-size Bed + 1 Single Bed",
    size: null,
    view: "Garden & Courtyard",
    amenities: [...commonAmenities],
    images: [
      "/images/bundle/triple-beds.webp",
      "/images/bundle/triple-room-view.webp",
      "/images/bundle/family-room-layout.webp",
    ],
    featured: true,
    available: true,
  },
];

const LEGACY_ROOM_IDS: Record<string, string> = {
  "single-standard-room": "single-room",
  "exclusive-deluxe-rooms": "double-room",
  "double-suite-rooms": "double-room",
  "signature-suites-rooms": "double-room",
  "deluxe-family-rooms": "triple-room",
};

export function getRoomById(id: string): Room | undefined {
  const canonicalId = LEGACY_ROOM_IDS[id] || id;
  return ROOMS.find((r) => r.id === canonicalId || r.slug === canonicalId);
}
