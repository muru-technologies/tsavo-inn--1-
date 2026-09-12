import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Users, Bed, Eye, ArrowRight } from 'lucide-react';
import { Room } from '../types';

interface RoomModalProps {
  room: Room | null;
  onClose: () => void;
  onBookThisRoom: (roomId: string) => void;
}

export const RoomModal: React.FC<RoomModalProps> = ({ room, onClose, onBookThisRoom }) => {
  if (!room) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#101914]/90 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.35 }}
          className="relative w-full max-w-4xl bg-[#171513] border border-[#B68A52]/40 shadow-2xl overflow-hidden text-[#E8DDC7] my-8"
        >
          {/* Close button */}
          <button
            id="close-room-modal"
            onClick={onClose}
            className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-[#101914]/80 border border-[#E8DDC7]/20 flex items-center justify-center text-[#E8DDC7] hover:text-white hover:border-[#B68A52] transition-colors"
            aria-label="Close Room Details"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Hero Image Spread */}
          <div className="relative aspect-[16/9] w-full bg-[#101914]">
            <img
              src={room.image}
              alt={room.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter brightness-[0.88]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171513] via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 md:bottom-8 md:left-10">
              <span className="font-serif text-sm text-[#B68A52] bg-[#101914]/80 px-3 py-1 mb-2 inline-block">
                {room.number}
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#E8DDC7]">
                {room.name}
              </h2>
            </div>
          </div>

          {/* Body Content */}
          <div className="p-6 md:p-10 space-y-8">
            <div>
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-[#B68A52] block mb-2">
                {room.subtitle}
              </span>
              <p className="font-sans text-sm md:text-base text-[#E8DDC7]/80 leading-relaxed font-light">
                {room.description}
              </p>
            </div>

            {/* Specifications Matrix */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-[#101914] border border-[#E8DDC7]/10 text-xs font-sans">
              <div>
                <span className="text-[#E8DDC7]/40 block text-[10px] uppercase tracking-wider mb-1">
                  Occupancy
                </span>
                <span className="text-[#E8DDC7] font-medium">{room.occupancy}</span>
              </div>
              <div>
                <span className="text-[#E8DDC7]/40 block text-[10px] uppercase tracking-wider mb-1">
                  Bedding
                </span>
                <span className="text-[#E8DDC7] font-medium">{room.bedType}</span>
              </div>
              <div>
                <span className="text-[#E8DDC7]/40 block text-[10px] uppercase tracking-wider mb-1">
                  Perspective
                </span>
                <span className="text-[#E8DDC7] font-medium">{room.view}</span>
              </div>
              <div>
                <span className="text-[#E8DDC7]/40 block text-[10px] uppercase tracking-wider mb-1">
                  Dimensions
                </span>
                <span className="text-[#B68A52] font-mono text-[11px]">[REAL ROOM INFORMATION]</span>
              </div>
            </div>

            {/* Complete Amenities Checklist */}
            <div className="space-y-3">
              <h4 className="font-serif text-lg text-[#E8DDC7] tracking-wider uppercase">
                Sanctuary Inclusions & Amenities
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {room.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs text-[#E8DDC7]/80 font-sans">
                    <Check className="w-3.5 h-3.5 text-[#B68A52] shrink-0 mt-0.5" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery Thumbnail Row */}
            {room.gallery && room.gallery.length > 0 && (
              <div className="space-y-3">
                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#E8DDC7]/40 block">
                  Additional Perspectives
                </span>
                <div className="grid grid-cols-3 gap-3">
                  {room.gallery.map((img, i) => (
                    <div key={i} className="aspect-[4/3] bg-[#101914] overflow-hidden border border-[#E8DDC7]/10">
                      <img
                        src={img}
                        alt={`${room.name} detail ${i + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 filter brightness-[0.85]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Bar */}
            <div className="pt-6 border-t border-[#E8DDC7]/15 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <span className="text-[10px] uppercase font-sans tracking-wider text-[#E8DDC7]/40 block">
                  Tariffs & Availability
                </span>
                <span className="font-mono text-xs text-[#B68A52]">
                  [REAL ROOM INFORMATION] · Verified directly on request
                </span>
              </div>

              <div className="flex items-center gap-4 w-full sm:w-auto">
                <button
                  onClick={onClose}
                  className="font-sans text-xs uppercase tracking-widest text-[#E8DDC7]/60 hover:text-white px-4 py-3"
                >
                  Close
                </button>
                <button
                  id={`book-this-room-${room.id}`}
                  onClick={() => {
                    onClose();
                    onBookThisRoom(room.id);
                  }}
                  className="flex-1 sm:flex-none font-sans text-xs uppercase tracking-[0.25em] bg-[#E8DDC7] hover:bg-[#B68A52] text-[#101914] hover:text-white px-8 py-3.5 transition-all duration-300 font-medium inline-flex items-center justify-center gap-2 border border-[#E8DDC7]"
                >
                  <span>RESERVE THIS SUITE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
