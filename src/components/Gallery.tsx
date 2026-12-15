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
  { id: "g1", src: "/images/property/heritage-sign.webp", category: "grounds", title: "Historic Tsavo Inn", caption: "The hotel\u2019s wooden sign and landscaped entrance." },
  { id: "g2", src: "/images/bundle/pool-retreat.webp", category: "grounds", title: "Swimming Pool", caption: "An outdoor pool surrounded by lush gardens." },
  { id: "g3", src: "/images/property/dining-room.webp", category: "dining", title: "Main Restaurant", caption: "Set tables in the hotel restaurant." },
  { id: "g4", src: "/images/bundle/twin-beds.webp", category: "rooms", title: "Twin Room", caption: "Two separate single beds." },
  { id: "g5", src: "/images/bundle/double-king.webp", category: "rooms", title: "Double Room", caption: "King-size bed with mosquito net." },
  { id: "g6", src: "/images/bundle/single-queen.webp", category: "rooms", title: "Single Room", caption: "Queen-size bed for a solo traveller." },
  { id: "g7", src: "/images/bundle/triple-beds.webp", category: "rooms", title: "Triple Room", caption: "Three beds for families or groups travelling together." },
  { id: "g8", src: "/images/bundle/room-exterior.webp", category: "grounds", title: "Guest Room Exteriors", caption: "Garden paths and guest room entrances." },
  { id: "g9", src: "/images/bundle/single-interior.webp", category: "rooms", title: "Single Room Interior", caption: "Guest room furnishings and television." },
  { id: "g10", src: "/images/bundle/single-veranda.webp", category: "rooms", title: "Single Room Veranda", caption: "Garden-facing seating area." },
  { id: "g11", src: "/images/bundle/double-king-view.webp", category: "rooms", title: "Double Room Detail", caption: "King-size bed, net and room furnishings." },
  { id: "g12", src: "/images/bundle/double-seating.webp", category: "rooms", title: "Room Seating", caption: "Woven seating and a table." },
  { id: "g13", src: "/images/bundle/twin-room-view.webp", category: "rooms", title: "Twin Room Interior", caption: "Two beds and bedside table." },
  { id: "g14", src: "/images/bundle/twin-veranda.webp", category: "rooms", title: "Twin Room Veranda", caption: "Covered veranda with seating." },
  { id: "g15", src: "/images/bundle/triple-room-view.webp", category: "rooms", title: "Triple Room Interior", caption: "Three sleeping spaces." },
  { id: "g16", src: "/images/bundle/family-room-layout.webp", category: "rooms", title: "Family Room Layout", caption: "A double and single bed with a cot visible." },
  { id: "g17", src: "/images/bundle/room-bathroom.webp", category: "rooms", title: "Guest Bathroom", caption: "Bathroom facilities in the accommodation." },
  { id: "g18", src: "/images/property/laid-dining-table.webp", category: "dining", title: "Dining Table", caption: "Table setting with glassware and refreshments." },
  { id: "g19", src: "/images/bundle/restaurant-table.webp", category: "dining", title: "Restaurant Table Setting", caption: "A table prepared for diners." },
  { id: "g20", src: "/images/property/tea-service.webp", category: "dining", title: "Tea and Coffee Service", caption: "Cups and saucers prepared for refreshments." },
  { id: "g21", src: "/images/bundle/breakfast-station.webp", category: "dining", title: "Breakfast Station", caption: "Breakfast cereals and fruit." },
  { id: "g22", src: "/images/bundle/restaurant-service.webp", category: "dining", title: "Restaurant Service", caption: "A member of staff attending to the dining table." },
  { id: "g23", src: "/images/bundle/chef-preparing-food.webp", category: "dining", title: "Kitchen Preparation", caption: "A chef preparing fresh food." },
  { id: "g24", src: "/images/bundle/fresh-mango.webp", category: "dining", title: "Fresh Mango", caption: "Freshly cut mango served at the hotel." },
  { id: "g25", src: "/images/property/lounge-interior.webp", category: "dining", title: "Restaurant Lounge", caption: "Rattan seating with woven pendant lighting." },
  { id: "g26", src: "/images/property/lounge-seating.webp", category: "dining", title: "Lounge Seating", caption: "Tables and armchairs in the lounge." },
  { id: "g27", src: "/images/property/bar-counter.webp", category: "dining", title: "Bar Counter", caption: "Timber bar and surrounding seating." },
  { id: "g28", src: "/images/property/garden-gazebo.webp", category: "grounds", title: "Garden Gazebo", caption: "Thatched shade and wooden chairs." },
  { id: "g29", src: "/images/property/garden-table.webp", category: "dining", title: "Garden Dining", caption: "A shaded table in the garden." },
  { id: "g30", src: "/images/property/poolside-gazebo.webp", category: "grounds", title: "Poolside Seating", caption: "Covered seating beside the swimming pool." },
  { id: "g31", src: "/images/property/swimming-pool.webp", category: "grounds", title: "Outdoor Pool", caption: "Swimming pool and garden surroundings." },
  { id: "g32", src: "/images/property/pool-garden-view.webp", category: "grounds", title: "Pool and Gardens", caption: "Pool surrounded by mature greenery." },
  { id: "g33", src: "/images/property/pool-safety-notice.webp", category: "grounds", title: "Poolside Safety Notice", caption: "Pool safety information beside the gardens." },
  { id: "g34", src: "/images/property/shaded-garden-path.webp", category: "grounds", title: "Shaded Garden Walk", caption: "Trees shelter a stone pathway." },
  { id: "g35", src: "/images/property/flowering-garden-path.webp", category: "grounds", title: "Flowering Garden Path", caption: "Flowering shrubs border the path." },
  { id: "g36", src: "/images/property/garden-entrance.webp", category: "grounds", title: "Garden Entrance", caption: "A landscaped approach to the hotel." },
  { id: "g37", src: "/images/property/hotel-garden-walkway.webp", category: "grounds", title: "Hotel Walkway", caption: "Garden pathway alongside the building." },
  { id: "g38", src: "/images/property/garden-lawns.webp", category: "grounds", title: "Garden Lawns", caption: "Lush lawns and shade shelters." },
  { id: "g39", src: "/images/bundle/frenchpan-flower.webp", category: "grounds", title: "Garden Blossom", caption: "A flower photographed in the hotel gardens." },
  { id: "g40", src: "/images/bundle/reception-desk.webp", category: "grounds", title: "Reception", caption: "The timber reception desk." },
  { id: "g41", src: "/images/bundle/heritage-elephant.webp", category: "grounds", title: "Heritage Interior", caption: "Decorative elephant sculpture near the stairs." },
  { id: "g42", src: "/images/bundle/heritage-lounge.webp", category: "grounds", title: "Heritage Lounge", caption: "Traditional woven furnishings inside the hotel." },
  { id: "g43", src: "/images/bundle/lounge-wide.webp", category: "grounds", title: "Hotel Lounge", caption: "A wider view of the hotel lounge." },
  { id: "g44", src: "/images/conference.jpg", category: "conference", title: "Conference Hall", caption: "The confirmed Tsavo Inn conference hall." },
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
            { id: 'rooms', label: 'ROOMS' },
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
