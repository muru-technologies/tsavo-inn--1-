import React, { useState } from 'react';
import { Calendar, Users, BedDouble, Search, Sparkles } from 'lucide-react';
import { useRouter } from '../lib/router';
import { ROOMS } from '../data/rooms';

interface BookingBarProps {
  className?: string;
  initialRoomId?: string;
}

export const BookingBar: React.FC<BookingBarProps> = ({ className = '', initialRoomId }) => {
  const router = useRouter();

  // Compute default dates (tomorrow and 2 nights later)
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const twoDaysLater = new Date(today);
  twoDaysLater.setDate(today.getDate() + 3);

  const formatDateValue = (d: Date) => d.toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState<string>(formatDateValue(tomorrow));
  const [checkOut, setCheckOut] = useState<string>(formatDateValue(twoDaysLater));
  const [guests, setGuests] = useState<number>(2);
  const [selectedRoom, setSelectedRoom] = useState<string>(initialRoomId || '');

  const minCheckIn = formatDateValue(today);
  const minCheckOut = checkIn || formatDateValue(tomorrow);

  const handleCheckInChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newIn = e.target.value;
    setCheckIn(newIn);
    // If checkout is before or equal to new checkin, bump checkout by 1 day
    if (newIn >= checkOut) {
      const d = new Date(newIn);
      d.setDate(d.getDate() + 1);
      setCheckOut(formatDateValue(d));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    if (guests) params.set('guests', guests.toString());
    if (selectedRoom) params.set('roomId', selectedRoom);

    router.push(`/booking?${params.toString()}`);
  };

  return (
    <div
      id="booking-bar"
      className={`relative z-20 max-w-5xl mx-auto px-4 sm:px-6 -mt-10 sm:-mt-12 mb-12 sm:mb-16 ${className}`}
    >
      <div className="bg-[#18251e] border border-[#E8DDC7]/25 p-5 sm:p-7 shadow-2xl backdrop-blur-md">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E8DDC7]/15">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#B68A52]" />
            <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-[#E8DDC7] font-semibold">
              RESERVE YOUR STAY AT TSAVO INN
            </span>
          </div>
          <span className="hidden sm:inline text-[10px] font-sans uppercase tracking-[0.2em] text-[#B68A52]">
            BEST RATE GUARANTEE
          </span>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Check-In Field */}
          <div className="flex flex-col space-y-1.5">
            <label
              htmlFor="booking-checkin"
              className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/70 flex items-center gap-1.5"
            >
              <Calendar className="w-3 h-3 text-[#B68A52]" />
              <span>Check-in</span>
            </label>
            <input
              id="booking-checkin"
              type="date"
              min={minCheckIn}
              value={checkIn}
              onChange={handleCheckInChange}
              required
              className="w-full bg-[#101914] border border-[#E8DDC7]/20 text-[#E8DDC7] px-3.5 py-3 text-xs font-sans focus:outline-none focus:border-[#B68A52] transition-colors"
            />
          </div>

          {/* Check-Out Field */}
          <div className="flex flex-col space-y-1.5">
            <label
              htmlFor="booking-checkout"
              className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/70 flex items-center gap-1.5"
            >
              <Calendar className="w-3 h-3 text-[#B68A52]" />
              <span>Check-out</span>
            </label>
            <input
              id="booking-checkout"
              type="date"
              min={minCheckOut}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              required
              className="w-full bg-[#101914] border border-[#E8DDC7]/20 text-[#E8DDC7] px-3.5 py-3 text-xs font-sans focus:outline-none focus:border-[#B68A52] transition-colors"
            />
          </div>

          {/* Guests & Room Selection */}
          <div className="flex flex-col space-y-1.5">
            <label
              htmlFor="booking-guests"
              className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/70 flex items-center gap-1.5"
            >
              <Users className="w-3 h-3 text-[#B68A52]" />
              <span>Guests & Room</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <select
                id="booking-guests"
                value={guests}
                onChange={(e) => setGuests(parseInt(e.target.value))}
                className="w-full bg-[#101914] border border-[#E8DDC7]/20 text-[#E8DDC7] px-2.5 py-3 text-xs font-sans focus:outline-none focus:border-[#B68A52] transition-colors"
              >
                <option value={1}>1 Guest</option>
                <option value={2}>2 Guests</option>
                <option value={3}>3 Guests</option>
                <option value={4}>4 Guests</option>
              </select>

              <select
                id="booking-room-select"
                value={selectedRoom}
                onChange={(e) => setSelectedRoom(e.target.value)}
                className="w-full bg-[#101914] border border-[#E8DDC7]/20 text-[#E8DDC7] px-2 py-3 text-[11px] font-sans focus:outline-none focus:border-[#B68A52] transition-colors truncate"
              >
                <option value="">All Rooms</option>
                {ROOMS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex flex-col justify-end">
            <button
              id="booking-bar-submit"
              type="submit"
              className="w-full h-[46px] flex items-center justify-center gap-2.5 bg-[#E8DDC7] hover:bg-[#B68A52] text-[#101914] hover:text-white font-sans text-xs uppercase tracking-[0.25em] font-semibold transition-all duration-300 border border-[#E8DDC7] cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>CHECK AVAILABILITY</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
