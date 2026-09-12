import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { Lightbox } from './Lightbox';

interface RoomGalleryProps {
  images: string[];
  roomName: string;
}

export const RoomGallery: React.FC<RoomGalleryProps> = ({ images, roomName }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="flex flex-col space-y-3">
      {/* Main Image Viewport */}
      <div className="relative w-full h-[360px] sm:h-[480px] md:h-[540px] bg-[#101914] overflow-hidden border border-[#E8DDC7]/20 group">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeIndex}
            src={images[activeIndex]}
            alt={`${roomName} - View ${activeIndex + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Subtle Dark Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/80 via-transparent to-[#101914]/30 pointer-events-none" />

        {/* Image Counter Badge */}
        <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-[#101914]/80 border border-[#E8DDC7]/20 text-[10px] font-sans uppercase tracking-[0.25em] text-[#E8DDC7]">
          {activeIndex + 1} / {images.length}
        </div>

        {/* Fullscreen Expand Button */}
        <button
          id="gallery-fullscreen-btn"
          onClick={() => setIsLightboxOpen(true)}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#101914]/80 border border-[#E8DDC7]/25 flex items-center justify-center text-[#E8DDC7] hover:bg-[#B68A52] hover:border-[#B68A52] hover:text-white transition-all shadow-lg"
          aria-label="View Fullscreen"
        >
          <Maximize2 className="w-4 h-4" />
        </button>

        {/* Prev / Next Arrows */}
        {images.length > 1 && (
          <>
            <button
              id="gallery-prev-btn"
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#101914]/75 border border-[#E8DDC7]/25 text-[#E8DDC7] flex items-center justify-center hover:bg-[#B68A52] hover:border-[#B68A52] hover:text-white transition-all opacity-80 group-hover:opacity-100"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
            </button>
            <button
              id="gallery-next-btn"
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#101914]/75 border border-[#E8DDC7]/25 text-[#E8DDC7] flex items-center justify-center hover:bg-[#B68A52] hover:border-[#B68A52] hover:text-white transition-all opacity-80 group-hover:opacity-100"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5 stroke-[1.5]" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails Row */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 sm:gap-3">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`relative h-16 sm:h-20 overflow-hidden border transition-all duration-300 ${
                idx === activeIndex
                  ? 'border-[#B68A52] ring-1 ring-[#B68A52] opacity-100 scale-[1.02]'
                  : 'border-[#E8DDC7]/20 opacity-60 hover:opacity-100 hover:border-[#E8DDC7]/50'
              }`}
            >
              <img
                src={img}
                alt={`${roomName} thumb ${idx + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      <Lightbox
        images={images}
        currentIndex={activeIndex}
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        onPrev={handlePrev}
        onNext={handleNext}
        title={roomName}
      />
    </div>
  );
};
