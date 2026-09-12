import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Bed, Users, Sparkles, Maximize2 } from 'lucide-react';
import { ROOMS_DATA } from '../data/tsavoData';
import { Room } from '../types';

interface StaySectionProps {
  onSelectRoom: (room: Room) => void;
  onOpenBooking: () => void;
}

export const StaySection: React.FC<StaySectionProps> = ({ onSelectRoom, onOpenBooking }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentRoom = ROOMS_DATA[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % ROOMS_DATA.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + ROOMS_DATA.length) % ROOMS_DATA.length);
  };

  return (
    <section
      id="stay"
      className="relative w-full min-h-screen bg-[#101914] text-[#E8DDC7] py-24 md:py-36 border-t border-[#E8DDC7]/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Chapter Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 md:mb-20 gap-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="font-sans text-xs uppercase tracking-[0.35em] text-[#B68A52]">
                CHAPTER 02
              </span>
              <span className="w-12 h-px bg-[#B68A52]/40" />
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#E8DDC7]/40">
                THE STAY · DEEP FOREST
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl uppercase tracking-[0.08em] leading-tight">
              A PLACE TO REST.<br />
              <span className="text-[#B68A52]">A PLACE TO RETURN TO.</span>
            </h2>
          </div>

          {/* Room Counter & Switcher Controls */}
          <div className="flex items-center gap-6 self-start md:self-end">
            <span className="font-serif text-2xl md:text-3xl tracking-widest text-[#E8DDC7]">
              {currentRoom.number}
            </span>
            <div className="flex items-center gap-2">
              <button
                id="prev-room-btn"
                onClick={handlePrev}
                aria-label="Previous Room"
                className="w-11 h-11 rounded-full border border-[#E8DDC7]/20 flex items-center justify-center text-[#E8DDC7] hover:border-[#B68A52] hover:text-[#B68A52] hover:bg-[#E8DDC7]/5 transition-all duration-300"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                id="next-room-btn"
                onClick={handleNext}
                aria-label="Next Room"
                className="w-11 h-11 rounded-full border border-[#E8DDC7]/20 flex items-center justify-center text-[#E8DDC7] hover:border-[#B68A52] hover:text-[#B68A52] hover:bg-[#E8DDC7]/5 transition-all duration-300"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Editorial Spread: Large Photography & Minimal Details */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRoom.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
          >
            {/* Large Photography Column (7 cols) */}
            <div className="lg:col-span-7 relative group overflow-hidden">
              <div
                className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden cursor-pointer"
                onClick={() => onSelectRoom(currentRoom)}
              >
                <img
                  src={currentRoom.image}
                  alt={currentRoom.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center filter brightness-[0.88] group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                {/* Expand Pill */}
                <div className="absolute top-4 right-4 bg-[#101914]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#E8DDC7]/20 flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#E8DDC7] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Maximize2 className="w-3 h-3 text-[#B68A52]" />
                  <span>View Details</span>
                </div>

                {/* Inset Counter Badge */}
                <div className="absolute bottom-4 left-4 font-serif text-lg text-[#E8DDC7]/80 bg-[#101914]/60 backdrop-blur-sm px-3 py-1">
                  {currentRoom.number}
                </div>
              </div>
            </div>

            {/* Editorial Content Column (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
              <div className="space-y-2">
                <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-[#B68A52]">
                  {currentRoom.subtitle}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-wide text-[#E8DDC7]">
                  {currentRoom.name}
                </h3>
              </div>

              <p className="font-sans text-sm md:text-base text-[#E8DDC7]/75 leading-relaxed font-light">
                {currentRoom.description}
              </p>

              {/* Room Specifications Row */}
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#E8DDC7]/10 text-xs font-sans">
                <div className="flex items-center gap-2.5 text-[#E8DDC7]/80">
                  <Users className="w-4 h-4 text-[#B68A52] shrink-0" />
                  <span>{currentRoom.occupancy}</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#E8DDC7]/80">
                  <Bed className="w-4 h-4 text-[#B68A52] shrink-0" />
                  <span>{currentRoom.bedType}</span>
                </div>
              </div>

              {/* Highlight Amenities Pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {currentRoom.amenities.slice(0, 3).map((amenity, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 text-[11px] text-[#E8DDC7]/70 bg-[#18251e] px-3 py-1 border border-[#E8DDC7]/10"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#B68A52]" />
                    {amenity}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-5 pt-4">
                <button
                  id={`explore-room-${currentRoom.id}`}
                  onClick={() => onSelectRoom(currentRoom)}
                  className="font-sans text-xs uppercase tracking-[0.25em] text-[#E8DDC7] hover:text-[#B68A52] flex items-center gap-2 group transition-colors"
                >
                  <span>EXPLORE ROOM</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>

                <button
                  id={`book-room-${currentRoom.id}`}
                  onClick={onOpenBooking}
                  className="font-sans text-xs uppercase tracking-[0.2em] bg-[#B68A52] hover:bg-[#8C4320] text-white px-6 py-2.5 transition-colors border border-[#B68A52]"
                >
                  RESERVE
                </button>
              </div>

              {/* Authentic Note Placeholder */}
              <div className="pt-2 text-[10px] text-[#E8DDC7]/40 tracking-wider font-sans">
                Rates & configuration details verified upon booking inquiry.
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Room Navigation Indicators (Pill tabs) */}
        <div className="flex justify-center items-center gap-3 mt-14">
          {ROOMS_DATA.map((room, idx) => (
            <button
              key={room.id}
              onClick={() => setCurrentIndex(idx)}
              className={`transition-all duration-500 h-1.5 rounded-full ${
                currentIndex === idx ? 'w-12 bg-[#B68A52]' : 'w-3 bg-[#E8DDC7]/20 hover:bg-[#E8DDC7]/40'
              }`}
              aria-label={`Select ${room.name}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
