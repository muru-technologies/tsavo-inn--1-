export interface HotelContact {
  phone: string;
  phoneDisplay: string;
  email: string;
  address: string;
  town: string;
  country: string;
  coordinates: {
    lat: number;
    lng: number;
    formatted: string;
  };
}

export interface HotelFacility {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  secondaryImage?: string;
  highlights: string[];
}

export const HOTEL_INFO = {
  name: "Tsavo Inn",
  tagline: "The Gateway to the Wild",
  subheading: "Where the journey slows down in Mtito Andei, Kenya",
  description:
    "Nestled in the vibrant town of Mtito Andei along the Nairobi–Mombasa Highway, Tsavo Inn is the historic and serene sanctuary for travelers, safari adventurers, and corporate delegates. Positioned between Tsavo East and Tsavo West National Parks, we combine contemporary comfort with authentic Kenyan hospitality.",
  location: "Mtito Andei, Tsavo - Kenya",
  logo: "/images/logo.png",
  logoFallback: "https://tsavoinn.co.ke/wp-content/uploads/2026/06/TsavoInn-Logo-final-by-Muru-1.png",
  contact: {
    phone: "+254742396339",
    phoneDisplay: "+254 742 396 339",
    email: "bookings@tsavoinn.co.ke",
    address: "Nairobi–Mombasa Highway, Mtito Andei, Kenya",
    town: "Mtito Andei",
    country: "Kenya",
    coordinates: {
      lat: -2.6911,
      lng: 38.1653,
      formatted: '2°41\'28.0"S 38°09\'55.0"E',
    },
  },
  hours: {
    frontDesk: "24 Hours / 7 Days",
    checkIn: "From 12:00 PM",
    checkOut: "By 10:00 AM",
    restaurant: "6:30 AM – 10:00 PM",
    swimmingPool: "6:00 AM – 6:30 PM",
  },
  facilities: [
    {
      id: "swimming-pool",
      name: "Refreshing Swimming Pool",
      tagline: "Crystal waters amidst Frenchpan trees",
      description:
        "An expansive, sparkling outdoor pool set within manicured tropical landscaping. Ideal for a refreshing dip after a dusty safari drive or a long road trip between Nairobi and Mombasa.",
      image: "/images/property/swimming-pool.webp",
      secondaryImage: "/images/property/poolside-gazebo.webp",
      highlights: [
        "Full-depth swimming basin with sun deck loungers",
        "Parasol shade and poolside refreshments",
        "Clean, filtered fresh water refreshed daily",
        "Safe environment for both leisure and fitness",
      ],
    },
    {
      id: "dining-restaurant",
      name: "Restaurant & Veranda Cafe",
      tagline: "Farm-fresh local Kenyan & continental dining",
      description:
        "Indulge in hearty culinary creations crafted by experienced Kenyan chefs. Enjoy grilled nyama choma, authentic Swahili specialties, wholesome garden breakfasts, and refreshing beverages.",
      image: "/images/property/dining-room.webp",
      secondaryImage: "/images/property/lounge-interior.webp",
      highlights: [
        "Full English and hearty Kenyan breakfast",
        "A la carte lunch and dinner selections",
        "Garden terrace veranda open-air seating",
        "Fresh tropical juices and cold Tusker bar selections",
      ],
    },
    {
      id: "conference-facilities",
      name: "Modern Conference Facility",
      tagline: "Executive retreats, summits, and workshops",
      description:
        "A well-equipped conference and meeting space offering quiet professionalism for corporate retreats, government forums, seminars, and strategic workshops in Mtito Andei.",
      image: "/images/conference.jpg",
      secondaryImage: "/images/bundle/heritage-lounge.webp",
      highlights: [
        "Flexible theater, classroom, and U-shape layouts",
        "Modern projection, audio-visual, and high-speed Wi-Fi",
        "Full delegate conference packages with tea/coffee breaks",
        "Dedicated event coordination team on site",
      ],
    },
    {
      id: "park-gateway",
      name: "Tsavo Safari Gateway & Transfers",
      tagline: "Direct gateway to Tsavo East and Tsavo West",
      description:
        "Located moments from the Mtito Andei Gate of Tsavo West National Park. We coordinate safari departures to Mzima Springs, Shetani Lava, and offer SGR train station transfers.",
      image: "/images/property/heritage-sign.webp",
      secondaryImage: "/images/bundle/room-exterior.webp",
      highlights: [
        "5 minutes from Tsavo West National Park Mtito Andei Gate",
        "SGR train station transfer assistance",
        "Direct access to Mzima Springs & Rhino sanctuaries",
        "Secure guest parking with 24/7 security",
      ],
    },
  ],
};
