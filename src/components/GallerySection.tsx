import React, { useState } from 'react';
import { GALLERY_PHOTOS } from '../data/tsavoData';
import { GalleryPhoto } from '../types';
import { Maximize2, Sparkles } from 'lucide-react';

interface GallerySectionProps {
  onOpenLightbox: (photo: GalleryPhoto) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onOpenLightbox }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Wilderness', 'Lodge', 'Dining', 'Sanctuary'];

  const filteredPhotos =
    activeCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="gallery"
      className="relative w-full bg-[#101914] text-[#E8DDC7] py-24 md:py-36 border-t border-[#E8DDC7]/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.35em] text-[#B68A52] block mb-3">
              VISUAL CHRONICLE
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl uppercase tracking-[0.08em] text-[#E8DDC7]">
              MOMENTS IN TSAVO
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`gallery-filter-${cat.toLowerCase()}`}
                onClick={() => setActiveCategory(cat)}
                className={`font-sans text-xs uppercase tracking-[0.2em] px-4 py-1.5 transition-all ${
                  activeCategory === cat
                    ? 'bg-[#B68A52] text-white'
                    : 'bg-[#18251e] text-[#E8DDC7]/60 hover:text-white hover:bg-[#18251e]/80 border border-[#E8DDC7]/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Editorial Masonry-Style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, idx) => {
            const isWide = photo.aspect === 'wide' && idx % 3 === 0;

            return (
              <div
                key={photo.id}
                onClick={() => onOpenLightbox(photo)}
                className={`group relative overflow-hidden bg-[#171513] cursor-pointer shadow-xl ${
                  isWide ? 'md:col-span-2 aspect-[16/9]' : 'aspect-[4/3] md:aspect-[3/4]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out filter brightness-[0.88] group-hover:brightness-100"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#101914] via-[#101914]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#B68A52] block mb-1">
                        {photo.category}
                      </span>
                      <h4 className="font-serif text-xl text-[#E8DDC7]">
                        {photo.title}
                      </h4>
                      <p className="font-sans text-xs text-[#E8DDC7]/70 line-clamp-1 mt-1 font-light">
                        {photo.caption}
                      </p>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-[#101914]/80 border border-[#E8DDC7]/20 flex items-center justify-center text-[#E8DDC7] shrink-0 ml-4">
                      <Maximize2 className="w-4 h-4 text-[#B68A52]" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <p className="font-serif italic text-sm text-[#E8DDC7]/50">
            Click any photograph to view in high-resolution full screen.
          </p>
        </div>
      </div>
    </section>
  );
};
