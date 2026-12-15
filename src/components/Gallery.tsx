import React, { useState } from 'react';
import { Maximize2, Compass } from 'lucide-react';
import { Lightbox } from './Lightbox';
import { NextImage } from './NextImage';

interface GalleryItem {
  id: string;
  src: string;
  category: 'rooms' | 'grounds' | 'dining' | 'conference';
  title: string;
  caption: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    src: '/images/hero-aerial.jpg',
    category: 'grounds',
    title: 'Aerial View of Tsavo Inn',
    caption: 'Expansive hotel grounds set within the natural beauty of Mtito Andei, Kenya.',
  },
  {
    id: 'g2',
    src: '/images/property/swimming-pool.webp',
    category: 'grounds',
    title: 'Outdoor Swimming Pool',
    caption: 'Outdoor pool framed by mature trees, stone paving and tropical gardens.',
  },
  {
    id: 'g3',
    src: '/images/property/dining-room.webp',
    category: 'dining',
    title: 'Main Dining Restaurant',
    caption: 'Welcoming dining room serving authentic Kenyan specialties and continental meals.',
  },
  {
    id: 'g4',
    src: '/images/room-exclusive-deluxe.webp',
    category: 'rooms',
    title: 'Exclusive Deluxe Room',
    caption: 'Contemporary comfort, peaceful private veranda, and handcrafted furnishings.',
  },
  {
    id: 'g5',
    src: '/images/conference.jpg',
    category: 'conference',
    title: 'Executive Conference Facility',
    caption: 'Fully equipped corporate conference hall for retreats, summits, and workshops.',
  },
  {
    id: 'g6',
    src: '/images/property/garden-table.webp',
    category: 'dining',
    title: 'Garden Veranda & Terrace',
    caption: 'A shaded garden table surrounded by lush greenery.',
  },
  {
    id: 'g7',
    src: '/images/hotel-cottages.jpg',
    category: 'grounds',
    title: 'Garden Cottages & Walkways',
    caption: 'Stone paved pathways connecting individual guest chalets and private rooms.',
  },
  {
    id: 'g8',
    src: '/images/room-deluxe-family.webp',
    category: 'rooms',
    title: 'Deluxe Family Suite',
    caption: 'Spacious multi-guest layout equipped for family safaris and travel groups.',
  },
  {
    id: 'g9',
    src: '/images/pool-aerial.jpg',
    category: 'grounds',
    title: 'Poolside Aerial Perspective',
    caption: 'Bird’s-eye perspective of the resort swimming area and tranquil courtyard.',
  },
  {
    id: 'g10',
    src: '/images/room-signature-suite.webp',
    category: 'rooms',
    title: 'Signature Suite Living Area',
    caption: 'The premier luxury suite at Tsavo Inn featuring dedicated lounge and VIP service.',
  },
  {
    id: 'g11',
    src: '/images/gardens-driveway.jpg',
    category: 'grounds',
    title: 'Landscaped Entrance & Driveway',
    caption: 'Secure gated entrance with 24-hour security and ample guest parking.',
  },
  {
    id: 'g12',
    src: '/images/reception-property.jpg',
    category: 'grounds',
    title: 'Tsavo Inn Reception & Heritage',
    caption: 'Warm Kenyan hospitality welcoming weary travelers along the Nairobi–Mombasa highway.',
  },
  {
    id: 'g13',
    src: '/images/pool-main.jpg',
    category: 'grounds',
    title: "Original Pool Perspective",
    caption: "A wider perspective of the swimming area.",
  },
  {
    id: 'g14',
    src: '/images/restaurant-dining.jpg',
    category: 'dining',
    title: "Restaurant Overview",
    caption: "Another view of the hotel restaurant.",
  },
  {
    id: 'g15',
    src: '/images/terrace-veranda.jpg',
    category: 'dining',
    title: "Veranda Dining",
    caption: "The hotel veranda and dining area.",
  },
  {
    id: 'g16',
    src: '/images/property/laid-dining-table.webp',
    category: 'dining',
    title: "Table Setting",
    caption: "A restaurant table set with plates, glassware and refreshments.",
  },
  {
    id: 'g17',
    src: '/images/property/tea-service.webp',
    category: 'dining',
    title: "Tea & Coffee Service",
    caption: "Cups and saucers arranged for refreshments.",
  },
  {
    id: 'g18',
    src: '/images/property/lounge-interior.webp',
    category: 'dining',
    title: "Lounge Interior",
    caption: "Rattan seating, arched openings and woven lighting.",
  },
  {
    id: 'g19',
    src: '/images/property/lounge-seating.webp',
    category: 'dining',
    title: "Relaxed Lounge Seating",
    caption: "Comfortable chairs and tables under warm pendant lighting.",
  },
  {
    id: 'g20',
    src: '/images/property/bar-counter.webp',
    category: 'dining',
    title: "Tsavo Inn Bar",
    caption: "The timber bar and surrounding seating.",
  },
  {
    id: 'g21',
    src: '/images/property/shaded-garden-path.webp',
    category: 'grounds',
    title: "Shaded Garden Walk",
    caption: "A stone path sheltered by mature flowering trees.",
  },
  {
    id: 'g22',
    src: '/images/property/garden-entrance.webp',
    category: 'grounds',
    title: "Garden Entrance",
    caption: "Stone paving leading to the arched hotel entrance.",
  },
  {
    id: 'g23',
    src: '/images/property/pool-safety-notice.webp',
    category: 'grounds',
    title: "Poolside Safety Notice",
    caption: "Pool rules and adult supervision notices beside the garden seating.",
  },
  {
    id: 'g24',
    src: '/images/property/pool-garden-view.webp',
    category: 'grounds',
    title: "Pool & Garden View",
    caption: "The swimming pool surrounded by thick greenery.",
  },
  {
    id: 'g25',
    src: '/images/property/garden-gazebo.webp',
    category: 'grounds',
    title: "Shaded Garden Gazebo",
    caption: "A thatched shelter with wooden seating in the garden.",
  },
  {
    id: 'g26',
    src: '/images/property/poolside-gazebo.webp',
    category: 'grounds',
    title: "Poolside Gazebo",
    caption: "A shaded seating area beside the swimming pool.",
  },
  {
    id: 'g27',
    src: '/images/property/flowering-garden-path.webp',
    category: 'grounds',
    title: "Flowering Garden Path",
    caption: "A stone walkway bordered by flowering shrubs.",
  },
  {
    id: 'g28',
    src: '/images/property/hotel-garden-walkway.webp',
    category: 'grounds',
    title: "Hotel Garden Walkway",
    caption: "Landscaped path alongside the hotel building.",
  },
  {
    id: 'g29',
    src: '/images/property/heritage-sign.webp',
    category: 'grounds',
    title: "Historic Tsavo Inn Sign",
    caption: "The wooden Mtito Andei sign beside the garden entrance.",
  },
  {
    id: 'g30',
    src: '/images/property/garden-lawns.webp',
    category: 'grounds',
    title: "Garden Lawns",
    caption: "Green lawns, trees and thatched garden shelters.",
  },
];

export const Gallery: React.FC<{ limit?: number }> = ({ limit }) => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);

  const filtered = activeTab === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeTab);

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  const allImages = displayed.map((d) => d.src);

  const openLightbox = (index: number) => {
    setCurrentIdx(index);
    setLightboxOpen(true);
  };

  return (
    <div id="hotel-gallery-section" className="space-y-8">
      {/* Category Filter Tabs */}
      {!limit && (
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pb-2 border-b border-[#E8DDC7]/10">
          {[
            { id: 'all', label: 'ALL PHOTOGRAPHY' },
            { id: 'rooms', label: 'ROOMS & SUITES' },
            { id: 'grounds', label: 'POOL & GROUNDS' },
            { id: 'dining', label: 'DINING & BAR' },
            { id: 'conference', label: 'CONFERENCE' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-xs font-sans uppercase tracking-[0.2em] transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#E8DDC7] text-[#101914] font-semibold'
                  : 'bg-[#18251e] text-[#E8DDC7]/70 hover:text-white border border-[#E8DDC7]/15'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* Masonry / Editorial Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {displayed.map((item, index) => (
          <div
            key={item.id}
            onClick={() => openLightbox(index)}
            className="group relative h-72 sm:h-80 overflow-hidden bg-[#101914] border border-[#E8DDC7]/15 cursor-pointer shadow-lg hover:border-[#B68A52]/60 transition-all duration-300"
          >
            <NextImage
              src={item.src}
              alt={item.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />

            {/* Dark Overlay with Metadata */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#101914] via-[#101914]/40 to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex flex-col justify-between p-6">
              <div className="flex justify-end">
                <div className="w-8 h-8 rounded-full bg-[#101914]/80 border border-[#E8DDC7]/30 flex items-center justify-center text-[#E8DDC7]">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>

              <div>
                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#B68A52] block mb-1">
                  {item.category.toUpperCase()}
                </span>
                <h4 className="font-serif text-xl text-[#E8DDC7] font-medium leading-tight">
                  {item.title}
                </h4>
                <p className="text-xs font-sans text-[#E8DDC7]/70 mt-1 line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <Lightbox
        images={allImages}
        currentIndex={currentIdx}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrev={() =>
          setCurrentIdx((prev) => (prev === 0 ? allImages.length - 1 : prev - 1))
        }
        onNext={() =>
          setCurrentIdx((prev) => (prev === allImages.length - 1 ? 0 : prev + 1))
        }
        title={displayed[currentIdx]?.title}
      />
    </div>
  );
};
