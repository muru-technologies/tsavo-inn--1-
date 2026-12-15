import React from 'react';
import { Room } from '../data/rooms';
import { formatDisplayDate } from '../lib/availability';
import { Calendar, Users, Moon, ShieldCheck, Utensils, Globe } from 'lucide-react';
import { NextImage } from './NextImage';
import { useCurrency } from '../context/CurrencyContext';
import { BoardPlan, BOARD_PLAN_LABELS, ResidencyType, OFFICIAL_RATE_CARD } from '../data/rates';

interface BookingSummaryProps {
  room: Room;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  residencyOverride?: ResidencyType;
  boardPlanOverride?: BoardPlan;
  onConfirm?: () => void;
  confirmLoading?: boolean;
  showConfirmButton?: boolean;
  isConfirmed?: boolean;
  reference?: string;
}

export const BookingSummary: React.FC<BookingSummaryProps> = ({
  room,
  checkIn,
  checkOut,
  nights,
  guests,
  residencyOverride,
  boardPlanOverride,
  onConfirm,
  confirmLoading = false,
  showConfirmButton = true,
  isConfirmed = false,
  reference,
}) => {
  const currencyCtx = useCurrency();
  const activeResidency = residencyOverride || currencyCtx.residency;
  const activePlan = boardPlanOverride || currencyCtx.boardPlan;

  const isResident = activeResidency === 'resident';
  const effectiveNights = nights > 0 ? nights : 1;

  const rateCat = OFFICIAL_RATE_CARD[room.rateCategory] || OFFICIAL_RATE_CARD.double;
  const residentRate = rateCat.resident.rackRate[activePlan];
  const nonResidentRate = rateCat.nonResident[activePlan];

  const ratePerNight = isResident ? residentRate : nonResidentRate;
  const subtotal = ratePerNight * effectiveNights;
  const planInfo = BOARD_PLAN_LABELS[activePlan];

  return (
    <div
      id="booking-summary-card"
      className="bg-[#18251e] border border-[#E8DDC7]/20 p-6 sm:p-7 shadow-2xl space-y-6"
    >
      {/* Header */}
      <div className="border-b border-[#E8DDC7]/15 pb-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#B68A52] block">
            {isConfirmed ? 'CONFIRMED RESERVATION' : 'RESERVATION SUMMARY'}
          </span>
          <span className="text-[10px] font-sans uppercase tracking-wider px-2 py-0.5 bg-[#101914] border border-[#E8DDC7]/20 text-[#E8DDC7]">
            {isResident ? '🇰🇪 Kenyan Resident' : '🌐 Non-Resident'}
          </span>
        </div>
        <h3 className="font-serif text-2xl text-[#E8DDC7] font-light mt-1">
          {room.name}
        </h3>
        {reference && (
          <div className="mt-2 inline-block px-3 py-1 bg-[#101914] border border-[#B68A52] font-mono text-sm text-[#B68A52] tracking-widest font-bold">
            {reference}
          </div>
        )}
      </div>

      {/* Room Thumbnail & Quick Specs */}
      <div className="flex gap-4 items-center bg-[#101914] p-3 border border-[#E8DDC7]/10">
        <div className="w-24 h-20 relative flex-shrink-0 overflow-hidden border border-[#E8DDC7]/15">
          <NextImage
            src={room.images[0]}
            alt={room.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="text-xs font-sans space-y-1">
          <div className="text-[#E8DDC7] font-medium">{room.bedType}</div>
          <div className="text-[#E8DDC7]/60">{room.view}</div>
          <div className="text-[#B68A52] font-semibold">
            {isResident ? `KSh ${residentRate.toLocaleString()} / night` : `$${nonResidentRate} USD / night`}
          </div>
        </div>
      </div>

      {/* Board Plan Selected Badge */}
      <div className="bg-[#101914] p-3 border border-[#B68A52]/30 flex items-center gap-3">
        <Utensils className="w-4 h-4 text-[#B68A52] flex-shrink-0" />
        <div className="text-xs font-sans">
          <span className="text-[10px] uppercase tracking-wider text-[#B68A52] block font-semibold">
            Meal Plan: {planInfo.name}
          </span>
          <span className="text-[#E8DDC7]/70 text-[11px] block">
            {planInfo.subtitle} — breakfast is included in your rate.
          </span>
        </div>
      </div>

      {/* Dates and Guest Details Grid */}
      <div className="grid grid-cols-2 gap-3 text-xs font-sans">
        <div className="bg-[#101914] p-3 border border-[#E8DDC7]/10 space-y-1">
          <span className="text-[10px] uppercase tracking-wider text-[#E8DDC7]/60 flex items-center gap-1">
            <Calendar className="w-3 h-3 text-[#B68A52]" />
            <span>Check-in</span>
          </span>
          <div className="text-[#E8DDC7] font-medium">
            {formatDisplayDate(checkIn) || checkIn}
          </div>
          <span className="text-[10px] text-[#E8DDC7]/50 block">From 12:00 PM</span>
        </div>

        <div className="bg-[#101914] p-3 border border-[#E8DDC7]/10 space-y-1">
          <span className="text-[10px] uppercase tracking-wider text-[#E8DDC7]/60 flex items-center gap-1">
            <Calendar className="w-3 h-3 text-[#B68A52]" />
            <span>Check-out</span>
          </span>
          <div className="text-[#E8DDC7] font-medium">
            {formatDisplayDate(checkOut) || checkOut}
          </div>
          <span className="text-[10px] text-[#E8DDC7]/50 block">By 10:00 AM</span>
        </div>

        <div className="bg-[#101914] p-3 border border-[#E8DDC7]/10 space-y-1">
          <span className="text-[10px] uppercase tracking-wider text-[#E8DDC7]/60 flex items-center gap-1">
            <Moon className="w-3 h-3 text-[#B68A52]" />
            <span>Duration</span>
          </span>
          <div className="text-[#E8DDC7] font-medium">
            {effectiveNights} {effectiveNights === 1 ? 'Night' : 'Nights'}
          </div>
        </div>

        <div className="bg-[#101914] p-3 border border-[#E8DDC7]/10 space-y-1">
          <span className="text-[10px] uppercase tracking-wider text-[#E8DDC7]/60 flex items-center gap-1">
            <Users className="w-3 h-3 text-[#B68A52]" />
            <span>Guests</span>
          </span>
          <div className="text-[#E8DDC7] font-medium">
            {guests} {guests === 1 ? 'Guest' : 'Guests'}
          </div>
        </div>
      </div>

      {/* Price Calculations */}
      <div className="border-t border-[#E8DDC7]/15 pt-4 space-y-2.5 text-xs font-sans">
        <div className="flex justify-between text-[#E8DDC7]/75">
          <span>Rate per night ({isResident ? 'KSh' : 'USD'})</span>
          <span>{isResident ? `KSh ${residentRate.toLocaleString()}` : `$${nonResidentRate} USD`}</span>
        </div>
        <div className="flex justify-between text-[#E8DDC7]/75">
          <span>Nights</span>
          <span>× {effectiveNights}</span>
        </div>
        <div className="flex justify-between text-[#E8DDC7]/75">
          <span>Government Levies & VAT</span>
          <span className="text-[#B68A52]">Included in rate</span>
        </div>
        <div className="flex justify-between text-[#E8DDC7]/75">
          <span>Meal Plan (breakfast included)</span>
          <span className="text-[#B68A52]">{planInfo.name}</span>
        </div>

        {/* Grand Total */}
        <div className="border-t border-[#E8DDC7]/20 pt-3 flex items-baseline justify-between">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#E8DDC7] block">
              Total Amount Due
            </span>
            <span className="text-[11px] text-[#E8DDC7]/60">
              {isResident ? 'Quoted in Kenya Shillings (KSh)' : 'Quoted in US Dollars (USD)'}
            </span>
          </div>
          <div className="font-serif text-3xl text-[#E8DDC7] font-semibold">
            {isResident ? (
              <span>KSh {subtotal.toLocaleString()}</span>
            ) : (
              <span>${subtotal} <span className="text-xs font-sans text-[#B68A52]">USD</span></span>
            )}
          </div>
        </div>
      </div>

      {/* Trust Badge */}
      <div className="flex items-center gap-2 text-[11px] font-sans text-[#E8DDC7]/60 bg-[#101914] p-3 border border-[#E8DDC7]/10">
        <ShieldCheck className="w-4 h-4 text-[#B68A52] flex-shrink-0" />
        <span>No advance credit card deposit needed. Pay directly upon arrival at Tsavo Inn.</span>
      </div>

      {/* Confirm Button */}
      {showConfirmButton && onConfirm && (
        <button
          id="confirm-booking-button"
          onClick={onConfirm}
          disabled={confirmLoading}
          className="w-full py-4 bg-[#E8DDC7] hover:bg-[#B68A52] text-[#101914] hover:text-white font-sans text-xs uppercase tracking-[0.3em] font-semibold transition-all duration-300 border border-[#E8DDC7] shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {confirmLoading ? (
            <span>SUBMITTING RESERVATION...</span>
          ) : (
            <span>CONFIRM BOOKING</span>
          )}
        </button>
      )}
    </div>
  );
};
