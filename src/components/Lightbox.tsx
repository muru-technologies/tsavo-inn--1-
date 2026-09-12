import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { NextImage } from './NextImage';

interface LightboxProps {
  images: string[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  title?: string;
}

export const Lightbox: React.FC<LightboxProps> = ({
  images,
  currentIndex,
  isOpen,
  onClose,
  onPrev,
  onNext,
  title,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  // Prevent background scroll when lightbox is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen || images.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-[#101914]/98 backdrop-blur-lg flex flex-col justify-between p-4 sm:p-8"
      >
        {/* Top bar: title, counter, close button */}
        <div className="flex items-center justify-between text-[#E8DDC7] z-20 pb-4 border-b border-[#E8DDC7]/15">
          <div>
            <h4 className="font-serif text-lg tracking-wider font-light">
              {title || 'Tsavo Inn Photography'}
            </h4>
            <span className="text-xs font-sans uppercase tracking-[0.25em] text-[#B68A52]">
              Image {currentIndex + 1} of {images.length}
            </span>
          </div>

          <button
            id="lightbox-close"
            onClick={onClose}
            className="w-11 h-11 rounded-full border border-[#E8DDC7]/30 flex items-center justify-center hover:bg-[#B68A52] hover:border-[#B68A52] hover:text-white transition-colors"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Center Image Container */}
        <div className="relative flex-grow flex items-center justify-center my-4 overflow-hidden">
          <button
            id="lightbox-prev"
            onClick={onPrev}
            className="absolute left-2 sm:left-6 z-20 w-12 h-12 rounded-full bg-[#101914]/80 border border-[#E8DDC7]/30 text-[#E8DDC7] flex items-center justify-center hover:bg-[#B68A52] hover:border-[#B68A52] hover:text-white transition-all shadow-xl"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-6 h-6 stroke-[1.5]" />
          </button>

          <div className="relative max-w-5xl max-h-[75vh] w-full h-full flex items-center justify-center">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-full max-h-full"
            >
              <img
                src={images[currentIndex]}
                alt={`Photo ${currentIndex + 1}`}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] max-w-[90vw] object-contain mx-auto shadow-2xl border border-[#E8DDC7]/15"
              />
            </motion.div>
          </div>

          <button
            id="lightbox-next"
            onClick={onNext}
            className="absolute right-2 sm:right-6 z-20 w-12 h-12 rounded-full bg-[#101914]/80 border border-[#E8DDC7]/30 text-[#E8DDC7] flex items-center justify-center hover:bg-[#B68A52] hover:border-[#B68A52] hover:text-white transition-all shadow-xl"
            aria-label="Next Image"
          >
            <ChevronRight className="w-6 h-6 stroke-[1.5]" />
          </button>
        </div>

        {/* Bottom thumbnail selector */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto py-2 z-20">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => {
                const diff = idx - currentIndex;
                if (diff > 0) {
                  for (let i = 0; i < diff; i++) onNext();
                } else if (diff < 0) {
                  for (let i = 0; i < Math.abs(diff); i++) onPrev();
                }
              }}
              className={`w-14 h-10 relative flex-shrink-0 border transition-all ${
                idx === currentIndex
                  ? 'border-[#B68A52] opacity-100 scale-105'
                  : 'border-[#E8DDC7]/20 opacity-50 hover:opacity-90'
              }`}
            >
              <img
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
