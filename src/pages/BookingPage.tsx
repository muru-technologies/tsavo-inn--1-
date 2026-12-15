import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from '../lib/router';
import { ROOMS, Room, getRoomById } from '../data/rooms';
import { BookingForm } from '../components/BookingForm';
import { BookingSummary } from '../components/BookingSummary';
import { calculateNights, checkRoomAvailability, formatDisplayDate } from '../lib/availability';
import { GuestDetails, buildBookingObject, saveBooking } from '../lib/booking';
import { Calendar, Users, BedDouble, CheckCircle2, ArrowLeft, ShieldCheck, Check, Utensils } from 'lucide-react';
import { NextImage } from '../components/NextImage';
import { useCurrency } from '../context/CurrencyContext';
import { CurrencyToggle } from '../components/CurrencyToggle';
import { BoardPlan, BOARD_PLAN_LABELS } from '../data/rates';

export const BookingPage: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Parse initial query params
  const requestedRoomId = searchParams.get('roomId');
  const paramRoomId = (requestedRoomId && getRoomById(requestedRoomId)?.id) || ROOMS[0].id;
  const paramCheckIn = searchParams.get('checkIn');
  const paramCheckOut = searchParams.get('checkOut');
  const paramGuests = parseInt(searchParams.get('guests') || '2', 10);

  const paramPlan = (searchParams.get('boardPlan') as BoardPlan) || undefined;

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const twoDaysLater = new Date(today);
  twoDaysLater.setDate(today.getDate() + 3);
  const formatDateStr = (d: Date) => d.toISOString().split('T')[0];

  const { residency, isResident, boardPlan, setBoardPlan, getRoomPrice } = useCurrency();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedRoomId, setSelectedRoomId] = useState<string>(paramRoomId);
  const [checkIn, setCheckIn] = useState<string>(paramCheckIn || formatDateStr(tomorrow));
  const [checkOut, setCheckOut] = useState<string>(paramCheckOut || formatDateStr(twoDaysLater));
  const [guests, setGuests] = useState<number>(paramGuests);

  const [guestDetails, setGuestDetails] = useState<GuestDetails | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const room = getRoomById(selectedRoomId) || ROOMS[0];
  const nights = calculateNights(checkIn, checkOut) || 1;

  // If query params change, update state
  useEffect(() => {
    if (paramRoomId) setSelectedRoomId(paramRoomId);
    if (paramCheckIn) setCheckIn(paramCheckIn);
    if (paramCheckOut) setCheckOut(paramCheckOut);
    if (paramGuests) setGuests(paramGuests);
    if (paramPlan && (paramPlan === 'bb' || paramPlan === 'hb' || paramPlan === 'fb')) {
      setBoardPlan(paramPlan);
    }
  }, [paramRoomId, paramCheckIn, paramCheckOut, paramGuests, paramPlan]);

  const handleGuestSubmit = (details: GuestDetails) => {
    setGuestDetails(details);
    setStep(3); // Proceed to final review
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmReservation = async () => {
    if (!guestDetails) return;
    setSubmitting(true);

    // Build formal booking entity with residency and board plan
    const booking = buildBookingObject(room, checkIn, checkOut, guestDetails, residency, boardPlan);

    // Simulate server dispatch delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    // Save locally
    saveBooking(booking);

    setSubmitting(false);
    // Route to confirmation page
    router.push(`/booking/confirmation?ref=${booking.reference}`);
  };

  return (
    <div className="bg-[#101914] text-[#E8DDC7] min-h-screen pt-24 sm:pt-28 pb-20">
      {/* Page Header */}
      <section className="py-10 sm:py-14 bg-[#142019] border-b border-[#E8DDC7]/15">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center space-y-3">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#B68A52] font-semibold">
            TSAVO INN RESERVATION PORTAL
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#E8DDC7] font-light">
            Book Your Stay in Tsavo
          </h1>
          <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/70 max-w-xl mx-auto font-light">
            Direct booking with guaranteed best rates, zero booking fees, and full payment upon arrival in Mtito Andei.
          </p>

          {/* Stepper Indicator */}
          <div className="pt-6 max-w-md mx-auto">
            <div className="flex items-center justify-between text-xs font-sans uppercase tracking-[0.15em]">
              <button
                onClick={() => setStep(1)}
                className={`flex items-center gap-1.5 ${
                  step >= 1 ? 'text-[#B68A52] font-semibold' : 'text-[#E8DDC7]/40'
                }`}
              >
                <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-[10px]">
                  1
                </span>
                <span>Room & Dates</span>
              </button>

              <div className={`h-[1px] flex-grow mx-3 ${step >= 2 ? 'bg-[#B68A52]' : 'bg-[#E8DDC7]/20'}`} />

              <button
                onClick={() => guestDetails && setStep(2)}
                disabled={!guestDetails && step < 2}
                className={`flex items-center gap-1.5 ${
                  step >= 2 ? 'text-[#B68A52] font-semibold' : 'text-[#E8DDC7]/40'
                }`}
              >
                <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-[10px]">
                  2
                </span>
                <span>Guest Details</span>
              </button>

              <div className={`h-[1px] flex-grow mx-3 ${step >= 3 ? 'bg-[#B68A52]' : 'bg-[#E8DDC7]/20'}`} />

              <span
                className={`flex items-center gap-1.5 ${
                  step === 3 ? 'text-[#B68A52] font-semibold' : 'text-[#E8DDC7]/40'
                }`}
              >
                <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-[10px]">
                  3
                </span>
                <span>Confirmation</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Booking Container */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-10 sm:mt-12">
        {step === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Col: Dates & Room Selection */}
            <div className="lg:col-span-7 bg-[#18251e] border border-[#E8DDC7]/20 p-6 sm:p-8 shadow-2xl space-y-6">
              <div>
                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#B68A52] block mb-1">
                  STEP 1 OF 3
                </span>
                <h3 className="font-serif text-2xl text-[#E8DDC7] font-light">
                  Select Room & Stay Dates
                </h3>
                <p className="font-sans text-xs text-[#E8DDC7]/70 mt-1">
                  Choose your preferred accommodation category and dates of stay in Mtito Andei.
                </p>
              </div>

              {/* Residency Selection Banner */}
              <div className="bg-[#101914] p-4 border border-[#E8DDC7]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#B68A52] block font-semibold">
                    Guest Residency / Tariff
                  </span>
                  <p className="text-xs text-[#E8DDC7]/70">
                    {isResident ? 'Kenyan Resident rates (KSh)' : 'Non-Resident rates (USD $)'}
                  </p>
                </div>
                <CurrencyToggle compact />
              </div>

              {/* Room Cards Choice */}
              <div className="space-y-3">
                <label className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/80 block">
                  Select Sanctuary Room:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ROOMS.map((r) => {
                    const rPrice = getRoomPrice(r.rateCategory, boardPlan);
                    return (
                      <div
                        key={r.id}
                        onClick={() => setSelectedRoomId(r.id)}
                        className={`p-3.5 border transition-all cursor-pointer flex flex-col justify-between ${
                          selectedRoomId === r.id
                            ? 'border-[#B68A52] bg-[#101914] ring-1 ring-[#B68A52]'
                            : 'border-[#E8DDC7]/15 bg-[#101914]/60 hover:border-[#E8DDC7]/40'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-serif text-lg text-[#E8DDC7] font-medium leading-snug">
                              {r.name}
                            </h4>
                            <span className="text-[10px] font-sans uppercase text-[#B68A52] tracking-wider block">
                              Up to {r.guests} guests
                            </span>
                          </div>
                          {selectedRoomId === r.id && (
                            <div className="w-5 h-5 rounded-full bg-[#B68A52] text-[#101914] flex items-center justify-center flex-shrink-0">
                              <Check className="w-3 h-3 stroke-[3]" />
                            </div>
                          )}
                        </div>
                        <div className="font-serif text-base text-[#E8DDC7] mt-2 pt-2 border-t border-[#E8DDC7]/10 flex items-baseline justify-between">
                          <span className="font-semibold">{rPrice.formatted}</span>
                          <span className="text-[10px] font-sans text-[#E8DDC7]/50 uppercase">/ night</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Meal Plan Choice */}
              <div className="space-y-2">
                <label className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/80 block flex items-center gap-1.5">
                  <Utensils className="w-3.5 h-3.5 text-[#B68A52]" />
                  <span>Choose Meal Plan:</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['bb', 'hb', 'fb'] as const).map((planKey) => {
                    const isSelected = boardPlan === planKey;
                    const planPrice = getRoomPrice(room.rateCategory, planKey);
                    return (
                      <button
                        key={planKey}
                        type="button"
                        onClick={() => setBoardPlan(planKey)}
                        className={`p-2.5 text-center border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#B68A52] text-[#101914] border-[#B68A52] font-semibold'
                            : 'bg-[#101914] text-[#E8DDC7]/80 border-[#E8DDC7]/20 hover:border-[#B68A52]'
                        }`}
                      >
                        <span className="block text-[11px] font-sans uppercase">
                          {planKey === 'bb' ? 'Bed & B/Fast' : planKey === 'hb' ? 'Half Board' : 'Full Board'}
                        </span>
                        <span className="block text-[10px] opacity-90 mt-0.5 font-mono">
                          {planPrice.formatted}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dates & Guests Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label
                    htmlFor="booking-step1-checkin"
                    className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/80 flex items-center gap-1.5 mb-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#B68A52]" />
                    <span>Check-in Date</span>
                  </label>
                  <input
                    id="booking-step1-checkin"
                    type="date"
                    min={formatDateStr(today)}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full bg-[#101914] border border-[#E8DDC7]/20 text-[#E8DDC7] px-4 py-3 text-xs font-sans focus:outline-none focus:border-[#B68A52]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-step1-checkout"
                    className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/80 flex items-center gap-1.5 mb-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#B68A52]" />
                    <span>Check-out Date</span>
                  </label>
                  <input
                    id="booking-step1-checkout"
                    type="date"
                    min={checkIn || formatDateStr(tomorrow)}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-[#101914] border border-[#E8DDC7]/20 text-[#E8DDC7] px-4 py-3 text-xs font-sans focus:outline-none focus:border-[#B68A52]"
                  />
                </div>
              </div>

              {/* Guests Count */}
              <div>
                <label
                  htmlFor="booking-step1-guests"
                  className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/80 flex items-center gap-1.5 mb-1.5"
                >
                  <Users className="w-3.5 h-3.5 text-[#B68A52]" />
                  <span>Number of Guests</span>
                </label>
                <select
                  id="booking-step1-guests"
                  value={guests}
                  onChange={(e) => setGuests(parseInt(e.target.value))}
                  className="w-full bg-[#101914] border border-[#E8DDC7]/20 text-[#E8DDC7] px-4 py-3 text-xs font-sans focus:outline-none focus:border-[#B68A52]"
                >
                  <option value={1}>1 Guest</option>
                  <option value={2}>2 Guests</option>
                  <option value={3}>3 Guests</option>
                  <option value={4}>4 Guests</option>
                </select>
              </div>

              {guests > room.maxGuests && (
                <p role="alert" className="text-xs text-[#E8DDC7]">Please choose a room suitable for {guests} guests, or contact the hotel for multiple rooms.</p>
              )}

              {/* Next Step Button */}
              <div className="pt-4">
                <button
                  id="step1-continue-btn"
                  disabled={guests > room.maxGuests}
                  onClick={() => {
                    setStep(2);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full py-4 bg-[#E8DDC7] hover:bg-[#B68A52] text-[#101914] hover:text-white font-sans text-xs uppercase tracking-[0.3em] font-semibold transition-all duration-300 border border-[#E8DDC7] shadow-xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  CONTINUE TO GUEST DETAILS
                </button>
              </div>
            </div>

            {/* Right Col: Live Summary */}
            <div className="lg:col-span-5">
              <BookingSummary
                room={room}
                checkIn={checkIn}
                checkOut={checkOut}
                nights={nights}
                guests={guests}
                showConfirmButton={false}
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Col: Guest Details Form */}
            <div className="lg:col-span-7 space-y-4">
              <button
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-wider text-[#E8DDC7]/70 hover:text-[#B68A52] transition-colors mb-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Change Room or Dates</span>
              </button>

              <BookingForm
                initialGuests={guests}
                maxGuests={room.maxGuests}
                onSubmit={handleGuestSubmit}
              />
            </div>

            {/* Right Col: Current Summary */}
            <div className="lg:col-span-5">
              <BookingSummary
                room={room}
                checkIn={checkIn}
                checkOut={checkOut}
                nights={nights}
                guests={guests}
                showConfirmButton={false}
              />
            </div>
          </div>
        )}

        {step === 3 && guestDetails && (
          <div className="max-w-3xl mx-auto space-y-6">
            <button
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-wider text-[#E8DDC7]/70 hover:text-[#B68A52] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Guest Details</span>
            </button>

            {/* Guest Summary Card */}
            <div className="bg-[#18251e] border border-[#E8DDC7]/20 p-6 shadow-xl space-y-3">
              <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#B68A52] block">
                PRIMARY GUEST DETAILS
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                <div>
                  <span className="text-[#E8DDC7]/60 block text-[10px] uppercase">Name:</span>
                  <span className="text-[#E8DDC7] font-medium text-sm">{guestDetails.fullName}</span>
                </div>
                <div>
                  <span className="text-[#E8DDC7]/60 block text-[10px] uppercase">Email:</span>
                  <span className="text-[#E8DDC7] font-medium text-sm">{guestDetails.email}</span>
                </div>
                <div>
                  <span className="text-[#E8DDC7]/60 block text-[10px] uppercase">Phone:</span>
                  <span className="text-[#E8DDC7] font-medium text-sm">{guestDetails.phone}</span>
                </div>
                <div>
                  <span className="text-[#E8DDC7]/60 block text-[10px] uppercase">Party Size:</span>
                  <span className="text-[#E8DDC7] font-medium text-sm">{guestDetails.guests} Guests</span>
                </div>
              </div>
              {guestDetails.specialRequests && (
                <div className="pt-2 border-t border-[#E8DDC7]/10 text-xs text-[#E8DDC7]/75">
                  <span className="text-[10px] uppercase tracking-wider text-[#E8DDC7]/60 block">
                    Special Requests:
                  </span>
                  <p className="mt-0.5 italic">"{guestDetails.specialRequests}"</p>
                </div>
              )}
            </div>

            {/* Final Booking Summary with Confirm Action */}
            <BookingSummary
              room={room}
              checkIn={checkIn}
              checkOut={checkOut}
              nights={nights}
              guests={guestDetails.guests}
              onConfirm={handleConfirmReservation}
              confirmLoading={submitting}
              showConfirmButton={true}
            />
          </div>
        )}
      </div>
    </div>
  );
};
