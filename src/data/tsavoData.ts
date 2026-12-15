import { Room, DiningHighlight, WildExperience, GatheringSpace, GalleryPhoto, JourneyChapter } from '../types';
import { IMAGES } from './imagery';
import { ROOMS } from './rooms';

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: 'ARRIVAL',
    number: '01',
    name: 'The Arrival',
    theme: {
      label: 'Warm Sand',
      atmosphere: 'Arrival at the gateway where the highway quiets down into the red soils of Tsavo.',
      accentColor: '#D8C3A5',
      sunPhase: 'Late Afternoon Sun',
    },
  },
  {
    id: 'STAY',
    number: '02',
    name: 'The Stay',
    theme: {
      label: 'Deep Forest',
      atmosphere: 'Shaded sanctuaries constructed with earthen plaster, timber, and breathable linen.',
      accentColor: '#2C4A38',
      sunPhase: 'Golden Dusk',
    },
  },
  {
    id: 'TASTE',
    number: '03',
    name: 'The Table',
    theme: {
      label: 'Burnt Orange',
      atmosphere: 'Evening dining illuminated by lanterns, scented with Swahili spices and charcoal hearths.',
      accentColor: '#D97736',
      sunPhase: 'Amber Sunset',
    },
  },
  {
    id: 'UNWIND',
    number: '04',
    name: 'The Water',
    theme: {
      label: 'Reflective Indigo',
      atmosphere: 'A calm infinity pool reflecting the shifting hues of the southern Kenyan sky.',
      accentColor: '#4A6B69',
      sunPhase: 'Twilight',
    },
  },
  {
    id: 'DISCOVER',
    number: '05',
    name: 'The Wild',
    theme: {
      label: 'Near Black & Ochre',
      atmosphere: 'Vast unscripted savannahs, Chyulu ridges, and iconic red-dusted wildlife.',
      accentColor: '#8C4320',
      sunPhase: 'Starry African Sky',
    },
  },
  {
    id: 'GATHER',
    number: '06',
    name: 'The Gathering',
    theme: {
      label: 'Savanna Ochre',
      atmosphere: 'Thoughtful spaces where minds meet and celebratory moments find space to breathe.',
      accentColor: '#B68A52',
      sunPhase: 'Dawn Light',
    },
  },
  {
    id: 'ESCAPE',
    number: '07',
    name: 'The Escape',
    theme: {
      label: 'Cream & Gold',
      atmosphere: 'Your tailored passage into Mtito Andei and the legendary Tsavo frontier.',
      accentColor: '#E8DDC7',
      sunPhase: 'Morning Sun',
    },
  },
];

export const ROOMS_DATA: Room[] = ROOMS.map((room, index) => ({
  id: room.id,
  number: `${String(index + 1).padStart(2, '0')} / 04`,
  name: room.name,
  subtitle: room.tagline,
  description: room.description,
  occupancy: `Up to ${room.guests} guest${room.guests === 1 ? '' : 's'}`,
  bedType: room.bedType,
  size: room.size || 'Contact hotel',
  view: room.view,
  amenities: room.amenities,
  image: room.images[0],
  gallery: room.images,
  priceNote: room.priceKshFormatted,
}));

export const DINING_HIGHLIGHTS: DiningHighlight[] = [
  {
    id: 'table-breakfast',
    timeframe: '06:30 — 10:30',
    title: 'Dawn on the Veranda',
    subtitle: 'Kenyan Highlands coffee & fresh tropical harvests',
    description: 'Wake to the calls of hornbills and weavers as the morning mist lifts over Mtito Andei. Freshly pressed coastal passion fruit, seasonal mangoes, estate-grown Kenyan Arabica coffee, and freshly baked pastries.',
    tags: ['Single-Origin Coffee', 'Highland Teas', 'Tropical Harvest'],
    image: IMAGES.dining.breakfast,
  },
  {
    id: 'table-dinner',
    timeframe: '19:00 — 22:30',
    title: 'The Fireside Hearth',
    subtitle: 'Charcoal grilled specialties & Swahili coastal spices',
    description: 'Evenings are centered around the open flame and quiet conversations. Thoughtfully prepared dishes highlighting coastal coconut flavors, grass-fed local cuts, and organic vegetables from regional growers.',
    tags: ['Wood-Fired Grilling', 'Swahili Fusion', 'Artisanal Plates'],
    image: IMAGES.dining.evening,
  },
  {
    id: 'table-sundowner',
    timeframe: '17:00 — 19:30',
    title: 'Tsavo Sundowners',
    subtitle: 'Botanical infusions & golden hour rituals',
    description: 'As the sun dips toward the horizon casting burnt-orange ribbons across the sky, gather for hand-crafted gin botanicals, crisp tonics, and chilled wines selected for warm African twilight.',
    tags: ['Craft Cocktails', 'Curated Cellar', 'Golden Hour Rituals'],
    image: IMAGES.dining.drinks,
  },
];

export const WILD_EXPERIENCES: WildExperience[] = [
  {
    id: 'tsavo-west',
    title: 'Tsavo West National Park',
    subtitle: 'Volcanic cones, springs & red elephants',
    duration: 'Full or Half Day Expedition',
    description: 'Directly accessible from Mtito Andei Gate. Explore dramatic volcanic terrain, the legendary red-dusted Tsavo elephants, leopards resting in tree branches, and panoramic views of the Chyulu Hills.',
    highlights: ['Rhino Sanctuary', 'Chaimu Crater', 'Roaring Rocks lookout'],
    image: IMAGES.wild.landscape,
  },
  {
    id: 'mzima-springs',
    title: 'Mzima Springs Oasis',
    subtitle: 'Fifty million gallons of crystal-clear volcanic water daily',
    duration: 'Morning Excursion · Approx 3 Hours',
    description: 'A miraculous underwater paradise filtered through volcanic rock from Mount Kilimanjaro. Stroll the shaded palm trails and view hippos and Nile crocodiles through the submerged glass observatory.',
    highlights: ['Submerged viewing chamber', 'Hippo pods & crocodiles', 'Date palm forest canopy'],
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'shetani-lava',
    title: 'Shetani Lava Flow & Caves',
    subtitle: 'Raw geological drama frozen in black volcanic stone',
    duration: 'Afternoon Excursion · Approx 2 Hours',
    description: 'Folded rivers of black basalt lava that flowed only two centuries ago. A stark, dramatic testament to the powerful volcanic forces that sculpted this section of the Great Rift ecosystem.',
    highlights: ['Black lava trails', 'Intricate volcanic tube caves', 'Spectacular sunset vantage'],
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'stargazing',
    title: 'Equatorial Night Sky',
    subtitle: 'Unpolluted celestial canopy over Mtito Andei',
    duration: 'Nightly from 20:30',
    description: 'Free from urban light pollution, the Tsavo sky reveals the Milky Way in striking clarity. Trace the Southern Cross, the Orion constellation, and shooting stars in deep silence.',
    highlights: ['Southern Hemisphere constellations', 'Milky Way visibility', 'Quiet fireside setting'],
    image: IMAGES.wild.stars,
  },
];

export const GATHERING_SPACES: GatheringSpace[] = [
  {
    id: 'conference-hall',
    name: 'Conference Hall',
    capacity: '[REAL ROOM INFORMATION]',
    setting: 'Air-conditioned conference space with natural daylight and courtyard garden view',
    description: 'Tailored for strategic executive retreats, regional conferences, and board sessions. Equipped with modern audio-visual technology while honoring natural acoustic wood finishes.',
    features: [
      'High-speed fiber connectivity & wireless projection',
      'Acoustic natural wood paneling',
      'Direct access to private coffee break terrace',
      'Flexible seating configurations (U-Shape, Boardroom, Theater)',
    ],
    image: IMAGES.gathering.conference,
  },
  {
    id: 'open-pavilion',
    name: 'The Garden Pavilion & Lawn',
    capacity: '[REAL ROOM INFORMATION]',
    setting: 'Open-air shaded pavilion framed by mature trees and manicured lawns',
    description: 'An idyllic setting for intimate celebrations, anniversary dinners, product unveilings, and corporate sundowners under the expansive Kenyan sky.',
    features: [
      'Open-air breeze with weather-protective architecture',
      'Integrated ambient lighting and sound capability',
      'Bespoke banquet menus & cocktail stations',
      'Ample secure vehicle parking for guests',
    ],
    image: IMAGES.gathering.pavilion,
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    title: 'Tsavo Inn Entrance',
    category: 'Lodge',
    aspect: 'wide',
    src: IMAGES.heroLandscape,
    caption: 'The historic hotel entrance and garden plantings.',
  },
  {
    id: 'g2',
    title: 'Double Room',
    category: 'Lodge',
    aspect: 'landscape',
    src: IMAGES.roomSuite,
    caption: 'A king-size bed with a mosquito net.',
  },
  {
    id: 'g3',
    title: 'Evening at The Table',
    category: 'Dining',
    aspect: 'landscape',
    src: IMAGES.diningTable,
    caption: 'A table prepared for diners in the restaurant.',
  },
  {
    id: 'g4',
    title: 'Outdoor Swimming Pool',
    category: 'Sanctuary',
    aspect: 'wide',
    src: IMAGES.poolTwilight,
    caption: 'Pool surrounded by lush gardens.',
  },
  {
    id: 'g5',
    title: 'Distant Red Elephants',
    category: 'Wilderness',
    aspect: 'landscape',
    src: IMAGES.wildLandscape,
    caption: 'The legendary red-dusted giants of Tsavo traversing the open plains.',
  },
  {
    id: 'g6',
    title: 'Breakfast Station',
    category: 'Dining',
    aspect: 'portrait',
    src: IMAGES.dining.breakfast,
    caption: 'Breakfast cereals and refreshments.',
  },
  {
    id: 'g7',
    title: 'The Garden Pavilion',
    category: 'Lodge',
    aspect: 'portrait',
    src: IMAGES.gathering.pavilion,
    caption: 'Garden seating surrounded by plants.',
  },
  {
    id: 'g8',
    title: 'Unblemished Night Sky',
    category: 'Wilderness',
    aspect: 'landscape',
    src: IMAGES.wild.stars,
    caption: 'Deep stillness beneath millions of stars across the equator.',
  },
];
