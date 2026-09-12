export interface Room {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  description: string;
  occupancy: string;
  bedType: string;
  size: string;
  view: string;
  amenities: string[];
  image: string;
  gallery: string[];
  priceNote: string;
}

export interface DiningHighlight {
  id: string;
  timeframe: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  image: string;
}

export interface WildExperience {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  description: string;
  highlights: string[];
  image: string;
}

export interface GatheringSpace {
  id: string;
  name: string;
  capacity: string;
  setting: string;
  description: string;
  features: string[];
  image: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Wilderness' | 'Lodge' | 'Dining' | 'Sanctuary' | 'Culture';
  aspect: 'landscape' | 'portrait' | 'wide' | 'square';
  src: string;
  caption: string;
}

export type JourneyStage = 'ARRIVAL' | 'STAY' | 'TASTE' | 'UNWIND' | 'DISCOVER' | 'GATHER' | 'ESCAPE';

export interface JourneyChapter {
  id: JourneyStage;
  number: string;
  name: string;
  theme: {
    label: string;
    atmosphere: string;
    accentColor: string;
    sunPhase: string;
  };
}
