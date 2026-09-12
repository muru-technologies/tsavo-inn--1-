import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryPhoto } from '../types';
import { GALLERY_PHOTOS } from '../data/tsavoData';

interface LightboxModalProps {
  photo: GalleryPhoto | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  photo,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate('prev');
      if (e.key === 'ArrowRight') onNavigate('next');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onNavigate]);

  if (!photo) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#101914]/95 backdrop-blur-xl">
        {/* Close Button */}
        <button
          id="close-lightbox"
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-11 h-11 rounded-full bg-[#171513]/80 border border-[#E8DDC7]/20 flex items-center justify-center text-[#E8DDC7] hover:text-white hover:border-[#B68A52] transition-colors"
          aria-label="Close lightbox"
        >
          <X className="w-6 h-6 stroke-[1.5]" />
        </button>

        {/* Prev / Next Controls */}
        <button
          id="lightbox-prev-btn"
          onClick={() => onNavigate('prev')}
          className="absolute left-4 sm:left-8 z-20 w-12 h-12 rounded-full bg-[#171513]/80 border border-[#E8DDC7]/20 flex items-center justify-center text-[#E8DDC7] hover:text-white hover:border-[#B68A52] transition-colors"
          aria-label="Previous photo"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          id="lightbox-next-btn"
          onClick={() => onNavigate('next')}
          className="absolute right-4 sm:right-8 z-20 w-12 h-12 rounded-full bg-[#171513]/80 border border-[#E8DDC7]/20 flex items-center justify-center text-[#E8DDC7] hover:text-white hover:border-[#B68A52] transition-colors"
          aria-label="Next photo"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Photo Container */}
        <motion.div
          key={photo.id}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.3 }}
          className="max-w-5xl w-full flex flex-col items-center justify-center"
        >
          <div className="relative max-h-[75vh] w-full flex items-center justify-center overflow-hidden">
            <img
              src={photo.src}
              alt={photo.title}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-auto max-w-full object-contain shadow-2xl border border-[#E8DDC7]/10"
            />
          </div>

          <div className="mt-6 text-center max-w-xl">
            <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#B68A52] block mb-1">
              {photo.category}
            </span>
            <h3 className="font-serif text-2xl text-[#E8DDC7]">
              {photo.title}
            </h3>
            <p className="font-sans text-xs text-[#E8DDC7]/70 mt-1 font-light">
              {photo.caption}
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
