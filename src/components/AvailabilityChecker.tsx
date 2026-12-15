import React, { useState, useEffect } from 'react';
import { Calendar, Users, CheckCircle2, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { useRouter } from '../lib/router';
import { ROOMS, Room } from '../data/rooms';
import { useCurrency } from '../context/CurrencyContext';
import {
  checkRoomAvailability,
  AvailabilityResult,
  calculateNights,
  formatDisplayDate,
} from '../lib/availability';

interface AvailabilityCheckerProps {
  initialRoomId?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
  onSuccessContinue?: (data: {
    roomId: string;
    checkIn: string;
    checkOut: string;
    guests: number;
  }) => void;
  className?: string;
}

export const AvailabilityChecker: React.FC<AvailabilityCheckerProps> = ({
  initialRoomId,
  initialCheckIn,
  initialCheckOut,
  initialGuests = 2,
  onSuccessContinue,
  className = '',
}) => {
  const router = useRouter();

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const twoDaysLater = new Date(today);
  twoDaysLater.setDate(today.getDate() + 3);

  const formatDate = (d: Date) => d.toISOString().split('T')[0];

  const [roomId, setRoomId] = useState<string>(initialRoomId || ROOMS[0].id);
  const [checkIn, setCheckIn] = useState<string>(initialCheckIn || formatDate(tomorrow));
  const [checkOut, setCheckOut] = useState<string>(initialCheckOut || formatDate(twoDaysLater));
  const [guests, setGuests] = useState<number>(initialGuests);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AvailabilityResult | null>(null);

  // Sync when props change
  useEffect(() => {
    if (initialRoomId) setRoomId(initialRoomId);
    if (initialCheckIn) setCheckIn(initialCheckIn);
    if (initialCheckOut) setCheckOut(initialCheckOut);
    if (initialGuests) setGuests(initialGuests);
  }, [initialRoomId, initialCheckIn, initialCheckOut, initialGuests]);

  const selectedRoomObj = ROOMS.find((r) => r.id === roomId) || ROOMS[0];
  const nights = calculateNights(checkIn, checkOut);
  const { isResident, getRoomPrice, boardPlan } = useCurrency();
  const selectedRoomPrice = getRoomPrice(selectedRoomObj.rateCategory, boardPlan);

  const handleCheck = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await checkRoomAvailability({
        roomId,
        checkIn,
        checkOut,
        guests,
      });
      setResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleContinue = () => {
    if (onSuccessContinue) {
      onSuccessContinue({ roomId, checkIn, checkOut, guests });
    } else {
      const params = new URLSearchParams({
        roomId,
        checkIn,
        checkOut,
        guests: guests.toString(),
        boardPlan,
      });
      router.push(`/booking?${params.toString()}`);
    }
  };

  return (
    <div
      id="availability-checker"
      className={`bg-[#18251e] border border-[#E8DDC7]/20 p-6 sm:p-8 shadow-2xl ${className}`}
    >
      <div className="border-b border-[#E8DDC7]/15 pb-4 mb-6">
        <h3 className="font-serif text-2xl text-[#E8DDC7] font-light tracking-wide">
          Check Room Availability
        </h3>
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#B68A52] mt-1">
          Direct Tsavo Inn real-time rate & calendar lookup
        </p>
      </div>

      <form onSubmit={handleCheck} className="space-y-4">
        {/* Room Selector */}
        <div>
          <label
            htmlFor="avail-room-select"
            className="block text-[10px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/70 mb-1.5"
          >
            Accommodation
          </label>
          <select
            id="avail-room-select"
            value={roomId}
            onChange={(e) => {
              setRoomId(e.target.value);
              setResult(null);
            }}
            className="w-full bg-[#101914] border border-[#E8DDC7]/25 text-[#E8DDC7] px-3.5 py-3 text-xs font-sans focus:outline-none focus:border-[#B68A52] transition-colors"
          >
            {ROOMS.map((r) => {
              const rPrice = getRoomPrice(r.rateCategory, boardPlan);
              return (
                <option key={r.id} value={r.id}>
                  {r.name} — {rPrice.formatted} / night ({rPrice.planName}, breakfast included; max {r.maxGuests} guests)
                </option>
              );
            })}
          </select>
        </div>

        {/* Dates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="avail-checkin"
              className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/70 flex items-center gap-1.5 mb-1.5"
            >
              <Calendar className="w-3 h-3 text-[#B68A52]" />
              <span>Check-in Date</span>
            </label>
            <input
              id="avail-checkin"
              type="date"
              min={formatDate(today)}
              value={checkIn}
              onChange={(e) => {
                setCheckIn(e.target.value);
                setResult(null);
              }}
              required
              className="w-full bg-[#101914] border border-[#E8DDC7]/25 text-[#E8DDC7] px-3.5 py-3 text-xs font-sans focus:outline-none focus:border-[#B68A52] transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="avail-checkout"
              className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/70 flex items-center gap-1.5 mb-1.5"
            >
              <Calendar className="w-3 h-3 text-[#B68A52]" />
              <span>Check-out Date</span>
            </label>
            <input
              id="avail-checkout"
              type="date"
              min={checkIn || formatDate(tomorrow)}
              value={checkOut}
              onChange={(e) => {
                setCheckOut(e.target.value);
                setResult(null);
              }}
              required
              className="w-full bg-[#101914] border border-[#E8DDC7]/25 text-[#E8DDC7] px-3.5 py-3 text-xs font-sans focus:outline-none focus:border-[#B68A52] transition-colors"
            />
          </div>
        </div>

        {/* Guests and Duration Info */}
        <div className="flex items-center justify-between gap-4 pt-1">
          <div className="w-1/2">
            <label
              htmlFor="avail-guests"
              className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/70 flex items-center gap-1.5 mb-1.5"
            >
              <Users className="w-3 h-3 text-[#B68A52]" />
              <span>Number of Guests</span>
            </label>
            <select
              id="avail-guests"
              value={guests}
              onChange={(e) => {
                setGuests(parseInt(e.target.value));
                setResult(null);
              }}
              className="w-full bg-[#101914] border border-[#E8DDC7]/25 text-[#E8DDC7] px-3.5 py-2.5 text-xs font-sans focus:outline-none focus:border-[#B68A52]"
            >
              <option value={1}>1 Guest</option>
              <option value={2}>2 Guests</option>
              <option value={3}>3 Guests</option>
              <option value={4}>4 Guests</option>
            </select>
          </div>

          <div className="w-1/2 bg-[#101914] border border-[#E8DDC7]/15 p-2.5 text-center mt-4">
            <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/60 block">
              Length of Stay
            </span>
            <span className="font-serif text-lg text-[#E8DDC7]">
              {nights > 0 ? `${nights} ${nights === 1 ? 'Night' : 'Nights'}` : 'Select dates'}
            </span>
          </div>
        </div>

        {/* Check Button */}
        <button
          id="check-availability-button"
          type="submit"
          disabled={loading}
          className="w-full mt-4 py-3.5 px-4 bg-[#E8DDC7] hover:bg-[#B68A52] text-[#101914] hover:text-white font-sans text-xs uppercase tracking-[0.25em] font-semibold transition-all duration-300 flex items-center justify-center gap-2 border border-[#E8DDC7] cursor-pointer disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>CHECKING AVAILABILITY...</span>
            </>
          ) : (
            <span>CHECK AVAILABILITY</span>
          )}
        </button>
      </form>

      {/* Result Display: Exact wording requested by prompt */}
      {result && (
        <div className="mt-6 pt-6 border-t border-[#E8DDC7]/15 animate-fadeIn">
          {result.available ? (
            <div className="bg-[#101914] border border-[#B68A52]/60 p-5 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#B68A52] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-xl text-[#E8DDC7] font-medium tracking-wide uppercase">
                    ROOM AVAILABLE
                  </h4>
                  <p className="font-sans text-xs text-[#E8DDC7]/80 mt-1 leading-relaxed">
                    Your selected room is available for your chosen dates.
                  </p>
                  <p className="font-sans text-[11px] text-[#B68A52] mt-2">
                    {formatDisplayDate(result.checkIn)} → {formatDisplayDate(result.checkOut)} ({result.nights} {result.nights === 1 ? 'night' : 'nights'}) · {selectedRoomObj.name}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#E8DDC7]/10">
                <div>
                  <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/60 block">
                    Estimated Total ({isResident ? 'Kenyan Resident · KSh' : 'Non-Resident · USD'})
                  </span>
                  <span className="font-serif text-2xl text-[#E8DDC7] font-semibold">
                    {isResident ? (
                      `KSh ${(selectedRoomPrice.amount * result.nights).toLocaleString()}`
                    ) : (
                      `$${selectedRoomPrice.amount * result.nights} USD`
                    )}
                  </span>
                </div>

                <button
                  id="continue-booking-btn"
                  onClick={handleContinue}
                  className="inline-flex items-center gap-2 py-3 px-6 bg-[#B68A52] hover:bg-[#E8DDC7] text-white hover:text-[#101914] font-sans text-xs uppercase tracking-[0.25em] font-semibold transition-all shadow-lg"
                >
                  <span>CONTINUE BOOKING</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-[#101914] border border-red-500/40 p-5 space-y-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-xl text-red-200 font-medium tracking-wide uppercase">
                    ROOM NOT AVAILABLE
                  </h4>
                  <p className="font-sans text-xs text-[#E8DDC7]/80 mt-1 leading-relaxed">
                    This room is unavailable for your selected dates.
                  </p>
                  <p className="font-sans text-[11px] text-[#E8DDC7]/60 mt-1">
                    Please try alternative dates or explore another of our 4 sanctuary room categories.
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-[#E8DDC7]/10 flex justify-end">
                <button
                  id="view-other-rooms-btn"
                  onClick={() => router.push('/rooms')}
                  className="inline-flex items-center gap-2 py-3 px-6 bg-[#18251e] hover:bg-[#101914] text-[#E8DDC7] border border-[#E8DDC7]/30 hover:border-[#B68A52] font-sans text-xs uppercase tracking-[0.25em] font-medium transition-all"
                >
                  <span>VIEW OTHER ROOMS</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
