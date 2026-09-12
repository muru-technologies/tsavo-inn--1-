import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Users, Check, ArrowRight, Phone, MessageSquare } from 'lucide-react';
import { ROOMS_DATA } from '../data/tsavoData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedRoomId?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preselectedRoomId,
}) => {
  const [arrivalDate, setArrivalDate] = useState('2026-09-12');
  const [departureDate, setDepartureDate] = useState('2026-09-15');
  const [adults, setAdults] = useState('02');
  const [children, setChildren] = useState('00');
  const [selectedRoomId, setSelectedRoomId] = useState(preselectedRoomId || 'deluxe-room');
  const [specialRequests, setSpecialRequests] = useState('');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const selectedRoom = ROOMS_DATA.find((r) => r.id === selectedRoomId) || ROOMS_DATA[0];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#101914]/85 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl bg-[#171513] border border-[#B68A52]/40 shadow-2xl p-6 sm:p-10 text-[#E8DDC7] my-8"
        >
          {/* Close button */}
          <button
            id="close-booking-modal"
            onClick={onClose}
            className="absolute top-6 right-6 text-[#E8DDC7]/60 hover:text-white transition-colors"
            aria-label="Close booking modal"
          >
            <X className="w-6 h-6 stroke-[1.5]" />
          </button>

          {!isSubmitted ? (
            <div>
              {/* Header */}
              <div className="border-b border-[#E8DDC7]/15 pb-6 mb-8 text-center sm:text-left">
                <span className="text-[10px] uppercase font-sans tracking-[0.35em] text-[#B68A52] block mb-1">
                  RESERVATION INQUIRY
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl uppercase tracking-[0.1em] text-[#E8DDC7]">
                  YOUR ESCAPE
                </h3>
                <p className="font-sans text-xs text-[#E8DDC7]/70 mt-2 font-light">
                  Tsavo Inn · Mtito Andei, Kenya · Gateway to Tsavo West
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Date Selection: ARRIVAL / DEPARTURE */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-[#101914] border border-[#E8DDC7]/15 focus-within:border-[#B68A52] transition-colors">
                    <label className="block text-[10px] uppercase font-sans tracking-[0.25em] text-[#B68A52] mb-1">
                      ARRIVAL
                    </label>
                    <input
                      type="date"
                      value={arrivalDate}
                      onChange={(e) => setArrivalDate(e.target.value)}
                      className="w-full bg-transparent font-serif text-lg text-[#E8DDC7] focus:outline-none cursor-pointer"
                      required
                    />
                  </div>

                  <div className="p-4 bg-[#101914] border border-[#E8DDC7]/15 focus-within:border-[#B68A52] transition-colors">
                    <label className="block text-[10px] uppercase font-sans tracking-[0.25em] text-[#B68A52] mb-1">
                      DEPARTURE
                    </label>
                    <input
                      type="date"
                      value={departureDate}
                      onChange={(e) => setDepartureDate(e.target.value)}
                      className="w-full bg-transparent font-serif text-lg text-[#E8DDC7] focus:outline-none cursor-pointer"
                      required
                    />
                  </div>
                </div>

                {/* Guests & Room Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-[#101914] border border-[#E8DDC7]/15">
                    <label className="block text-[10px] uppercase font-sans tracking-[0.25em] text-[#B68A52] mb-1">
                      GUESTS
                    </label>
                    <div className="flex items-center gap-4 mt-1">
                      <select
                        value={adults}
                        onChange={(e) => setAdults(e.target.value)}
                        className="bg-[#18251e] border border-[#E8DDC7]/20 text-[#E8DDC7] text-xs font-sans px-3 py-2 focus:outline-none"
                      >
                        <option value="01">01 Adult</option>
                        <option value="02">02 Adults</option>
                        <option value="03">03 Adults</option>
                        <option value="04">04 Adults</option>
                      </select>

                      <select
                        value={children}
                        onChange={(e) => setChildren(e.target.value)}
                        className="bg-[#18251e] border border-[#E8DDC7]/20 text-[#E8DDC7] text-xs font-sans px-3 py-2 focus:outline-none"
                      >
                        <option value="00">00 Children</option>
                        <option value="01">01 Child</option>
                        <option value="02">02 Children</option>
                      </select>
                    </div>
                  </div>

                  <div className="p-4 bg-[#101914] border border-[#E8DDC7]/15">
                    <label className="block text-[10px] uppercase font-sans tracking-[0.25em] text-[#B68A52] mb-1">
                      SUITE SELECTION
                    </label>
                    <select
                      value={selectedRoomId}
                      onChange={(e) => setSelectedRoomId(e.target.value)}
                      className="w-full bg-[#18251e] border border-[#E8DDC7]/20 text-[#E8DDC7] text-xs font-sans px-3 py-2 mt-1 focus:outline-none"
                    >
                      {ROOMS_DATA.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name} ({r.occupancy})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-sans tracking-widest text-[#E8DDC7]/70">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Elena Rostova"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full bg-[#101914] border border-[#E8DDC7]/15 px-4 py-2.5 text-xs text-[#E8DDC7] focus:border-[#B68A52] focus:outline-none"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-sans tracking-widest text-[#E8DDC7]/70">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="elena@example.com"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      className="w-full bg-[#101914] border border-[#E8DDC7]/15 px-4 py-2.5 text-xs text-[#E8DDC7] focus:border-[#B68A52] focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-sans tracking-widest text-[#E8DDC7]/70">
                    Phone / WhatsApp (For Safari Arrival Coordination)
                  </label>
                  <input
                    type="tel"
                    placeholder="+254 700 000 000"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="w-full bg-[#101914] border border-[#E8DDC7]/15 px-4 py-2.5 text-xs text-[#E8DDC7] focus:border-[#B68A52] focus:outline-none"
                  />
                </div>

                {/* Primary CTA */}
                <div className="pt-4">
                  <button
                    type="submit"
                    id="submit-booking-inquiry"
                    className="w-full font-sans text-xs uppercase tracking-[0.3em] font-medium text-[#101914] bg-[#E8DDC7] hover:bg-[#B68A52] hover:text-white py-4 transition-all duration-300 flex items-center justify-center gap-3 border border-[#E8DDC7]"
                  >
                    <span>CHECK AVAILABILITY →</span>
                  </button>
                </div>

                {/* Authenticity Notice */}
                <div className="text-center pt-2">
                  <p className="text-[10px] text-[#E8DDC7]/40 tracking-wider font-sans">
                    [REAL BOOKING LINK] Official reservations are verified directly with Tsavo Inn Mtito Andei front desk.
                  </p>
                </div>
              </form>
            </div>
          ) : (
            <div className="text-center py-8 space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#B68A52]/20 border border-[#B68A52] mx-auto flex items-center justify-center text-[#B68A52]">
                <Check className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#B68A52]">
                  INQUIRY RECEIVED
                </span>
                <h3 className="font-serif text-3xl text-[#E8DDC7]">
                  Until We Meet in Tsavo
                </h3>
                <p className="font-sans text-xs text-[#E8DDC7]/80 max-w-md mx-auto leading-relaxed">
                  Thank you, {guestName || 'traveler'}. Your reservation inquiry for the <strong>{selectedRoom.name}</strong> ({arrivalDate} to {departureDate}) has been transmitted to our hospitality desk in Mtito Andei.
                </p>
              </div>

              <div className="bg-[#101914] p-5 border border-[#E8DDC7]/15 text-left max-w-md mx-auto text-xs space-y-2">
                <div className="flex justify-between text-[#E8DDC7]/70">
                  <span>Room:</span>
                  <span className="text-[#E8DDC7] font-medium">{selectedRoom.name}</span>
                </div>
                <div className="flex justify-between text-[#E8DDC7]/70">
                  <span>Guests:</span>
                  <span className="text-[#E8DDC7]">{adults} Adults, {children} Children</span>
                </div>
                <div className="flex justify-between text-[#E8DDC7]/70">
                  <span>Stay Dates:</span>
                  <span className="text-[#E8DDC7]">{arrivalDate} — {departureDate}</span>
                </div>
                <div className="flex justify-between text-[#E8DDC7]/70 pt-2 border-t border-[#E8DDC7]/10">
                  <span>Rates & Tariffs:</span>
                  <span className="text-[#B68A52] font-mono">[REAL ROOM INFORMATION]</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    onClose();
                  }}
                  className="font-sans text-xs uppercase tracking-[0.2em] bg-[#B68A52] text-white px-6 py-3 border border-[#B68A52] hover:bg-[#8C4320] transition-colors"
                >
                  Return to Exploration
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
