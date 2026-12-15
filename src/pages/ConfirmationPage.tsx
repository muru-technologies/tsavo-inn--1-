import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from '../lib/router';
import { Booking, getBookingByReference, getLatestBooking } from '../lib/booking';
import { formatDisplayDate } from '../lib/availability';
import { HOTEL_INFO } from '../data/hotel';
import {
  CheckCircle2,
  Calendar,
  Users,
  MapPin,
  Phone,
  Mail,
  Printer,
  Home,
  ShieldCheck,
  Clock,
  Sparkles,
} from 'lucide-react';
import { NextImage } from '../components/NextImage';

export const ConfirmationPage: React.FC = () => {
  const searchParams = useSearchParams();
  const refParam = searchParams.get('ref');

  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    if (refParam) {
      const found = getBookingByReference(refParam);
      if (found) {
        setBooking(found);
        return;
      }
    }
    // Fallback to latest booking
    const latest = getLatestBooking();
    setBooking(latest);
  }, [refParam]);

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  if (!booking) {
    return (
      <div className="bg-[#101914] text-[#E8DDC7] min-h-screen pt-32 pb-20 px-5 text-center flex flex-col items-center justify-center">
        <div className="max-w-md bg-[#18251e] border border-[#E8DDC7]/20 p-8 shadow-2xl space-y-4">
          <Sparkles className="w-8 h-8 text-[#B68A52] mx-auto" />
          <h2 className="font-serif text-3xl text-[#E8DDC7] font-light">
            No Active Reservation Found
          </h2>
          <p className="font-sans text-xs text-[#E8DDC7]/70 leading-relaxed">
            We could not locate an immediate booking reference. If you recently booked, please check your confirmation email or contact our Mtito Andei front desk directly.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="px-6 py-3 bg-[#E8DDC7] text-[#101914] text-xs font-sans uppercase tracking-widest font-semibold"
            >
              Back to Home
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 border border-[#E8DDC7]/30 text-[#E8DDC7] text-xs font-sans uppercase tracking-widest"
            >
              Contact Hotel
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#101914] text-[#E8DDC7] min-h-screen pt-24 sm:pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        {/* Success Header Banner */}
        <div className="text-center py-10 sm:py-12 space-y-4 border-b border-[#E8DDC7]/15">
          <div className="w-16 h-16 rounded-full bg-[#18251e] border-2 border-[#B68A52] text-[#B68A52] flex items-center justify-center mx-auto shadow-xl">
            <CheckCircle2 className="w-9 h-9 stroke-[1.5]" />
          </div>

          <span className="font-sans text-[10px] uppercase tracking-[0.35em] text-[#B68A52] block font-semibold">
            RESERVATION CONFIRMED
          </span>

          <h1 className="font-serif text-3xl sm:text-5xl text-[#E8DDC7] font-light">
            We Look Forward to Welcoming You
          </h1>

          <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/80 max-w-lg mx-auto font-light leading-relaxed">
            Your reservation at Tsavo Inn has been registered. An official confirmation email with your voucher and itinerary has been dispatched to{' '}
            <strong className="text-[#E8DDC7] font-medium">{booking.guest.email}</strong>.
          </p>

          {/* Prominent Booking Reference Badge */}
          <div className="pt-3">
            <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#E8DDC7]/60 block mb-1">
              OFFICIAL BOOKING REFERENCE
            </span>
            <div className="inline-block px-6 py-2.5 bg-[#18251e] border-2 border-[#B68A52] font-mono text-2xl sm:text-3xl text-[#B68A52] font-bold tracking-[0.25em] shadow-2xl">
              {booking.reference}
            </div>
          </div>
        </div>

        {/* Official Reservation Voucher Card */}
        <div className="bg-[#18251e] border border-[#E8DDC7]/25 p-6 sm:p-10 shadow-2xl my-10 space-y-8 print:bg-white print:text-black print:border-black">
          {/* Voucher Top Row: Hotel Brand & Details */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#E8DDC7]/15">
            <div>
              <span className="font-serif text-2xl font-bold tracking-[0.15em] text-[#E8DDC7] uppercase">
                TSAVO INN
              </span>
              <span className="font-sans text-[9px] uppercase tracking-[0.25em] text-[#B68A52] block">
                MTITO ANDEI · TSAVO · KENYA
              </span>
            </div>

            <div className="text-left sm:text-right text-xs font-sans text-[#E8DDC7]/70 space-y-0.5">
              <div>Reserved: {new Date(booking.createdAt).toLocaleDateString()}</div>
              <div>Status: <span className="text-[#B68A52] font-semibold uppercase">Confirmed & Guaranteed</span></div>
              <div>Payment: <span className="text-[#E8DDC7]">Pay on Arrival at Front Desk</span></div>
            </div>
          </div>

          {/* Reserved Accommodation Information */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#101914] p-5 border border-[#E8DDC7]/10">
            <div className="md:col-span-4 h-36 relative overflow-hidden border border-[#E8DDC7]/15">
              <NextImage
                src={booking.roomImage}
                alt={booking.roomName}
                fill
                className="object-cover"
              />
            </div>
            <div className="md:col-span-8 space-y-2 text-xs font-sans">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#B68A52]">
                SELECTED ACCOMMODATION
              </span>
              <h3 className="font-serif text-2xl text-[#E8DDC7] font-light">
                {booking.roomName}
              </h3>
              <p className="text-[#E8DDC7]/70">
                Guest room with cooling ceiling fan, en-suite hot shower, garden veranda access, high-speed Wi-Fi, and daily housekeeping.
              </p>
            </div>
          </div>

          {/* Dates & Party Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-sans">
            <div className="bg-[#101914] p-3.5 border border-[#E8DDC7]/10 space-y-1">
              <span className="text-[10px] uppercase tracking-wider text-[#E8DDC7]/60 flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#B68A52]" />
                <span>Check-in</span>
              </span>
              <div className="text-[#E8DDC7] font-medium text-sm">
                {formatDisplayDate(booking.checkIn)}
              </div>
              <span className="text-[10px] text-[#E8DDC7]/50 block">From 12:00 PM</span>
            </div>

            <div className="bg-[#101914] p-3.5 border border-[#E8DDC7]/10 space-y-1">
              <span className="text-[10px] uppercase tracking-wider text-[#E8DDC7]/60 flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#B68A52]" />
                <span>Check-out</span>
              </span>
              <div className="text-[#E8DDC7] font-medium text-sm">
                {formatDisplayDate(booking.checkOut)}
              </div>
              <span className="text-[10px] text-[#E8DDC7]/50 block">By 10:00 AM</span>
            </div>

            <div className="bg-[#101914] p-3.5 border border-[#E8DDC7]/10 space-y-1">
              <span className="text-[10px] uppercase tracking-wider text-[#E8DDC7]/60 flex items-center gap-1">
                <Clock className="w-3 h-3 text-[#B68A52]" />
                <span>Nights</span>
              </span>
              <div className="text-[#E8DDC7] font-medium text-sm">
                {booking.nights} {booking.nights === 1 ? 'Night' : 'Nights'}
              </div>
              <span className="text-[10px] text-[#E8DDC7]/50 block">Sanctuary stay</span>
            </div>

            <div className="bg-[#101914] p-3.5 border border-[#E8DDC7]/10 space-y-1">
              <span className="text-[10px] uppercase tracking-wider text-[#E8DDC7]/60 flex items-center gap-1">
                <Users className="w-3 h-3 text-[#B68A52]" />
                <span>Guests</span>
              </span>
              <div className="text-[#E8DDC7] font-medium text-sm">
                {booking.guests} {booking.guests === 1 ? 'Guest' : 'Guests'}
              </div>
              <span className="text-[10px] text-[#E8DDC7]/50 block">Breakfast included</span>
            </div>
          </div>

          {/* Guest Personal Information & Rate Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 border-t border-[#E8DDC7]/15 text-xs font-sans">
            <div className="space-y-2">
              <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#B68A52] block">
                PRIMARY GUEST DETAILS
              </span>
              <p className="text-sm font-medium text-[#E8DDC7]">{booking.guest.fullName}</p>
              <p className="text-[#E8DDC7]/80">{booking.guest.email}</p>
              <p className="text-[#E8DDC7]/80">{booking.guest.phone}</p>
              {booking.guest.specialRequests && (
                <div className="pt-2">
                  <span className="text-[10px] uppercase text-[#E8DDC7]/50 block">Notes:</span>
                  <p className="italic text-[#E8DDC7]/75">"{booking.guest.specialRequests}"</p>
                </div>
              )}
            </div>

            <div className="space-y-2 bg-[#101914] p-4 border border-[#E8DDC7]/10">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#B68A52] block">
                  FINANCIAL BREAKDOWN
                </span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-[#18251e] border border-[#E8DDC7]/20 text-[#E8DDC7]">
                  {booking.residency === 'non-resident' ? 'Non-Resident (USD)' : 'Kenyan Resident (KSh)'}
                </span>
              </div>
              <div className="flex justify-between text-[#E8DDC7]/75">
                <span>
                  Room rate ({booking.nights} {booking.nights === 1 ? 'night' : 'nights'} @ {booking.formattedPricePerNight || `${booking.currency} ${booking.pricePerNight}`})
                </span>
                <span>{booking.formattedTotal || `${booking.currency} ${booking.total.toLocaleString()}`}</span>
              </div>
              <div className="flex justify-between text-[#E8DDC7]/75">
                <span>Meal Plan (breakfast included)</span>
                <span className="text-[#B68A52]">{booking.boardPlanName || 'Bed & Breakfast'}</span>
              </div>
              <div className="flex justify-between text-[#E8DDC7]/75">
                <span>Government Levies & VAT</span>
                <span className="text-[#B68A52]">Included in rate</span>
              </div>
              <div className="border-t border-[#E8DDC7]/15 pt-2 flex items-baseline justify-between font-serif text-2xl text-[#E8DDC7]">
                <span>Total Due on Arrival</span>
                <div className="text-right">
                  <div>
                    {booking.formattedTotal || (booking.currency === 'KSh' ? `KSh ${booking.total.toLocaleString()}` : `$${booking.total} USD`)}
                  </div>
                  {booking.residency === 'resident' ? (
                    <div className="text-[11px] font-sans text-[#E8DDC7]/60">
                      Kenya Shillings (KSh)
                    </div>
                  ) : (
                    <div className="text-[11px] font-sans text-[#E8DDC7]/60">
                      US Dollars (USD)
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Important Arrival Details & Check-In Advice */}
          <div className="bg-[#101914] p-4 border border-[#E8DDC7]/10 space-y-2 text-xs font-sans text-[#E8DDC7]/75">
            <div className="flex items-center gap-2 text-[#B68A52] font-semibold uppercase tracking-wider text-[11px]">
              <ShieldCheck className="w-4 h-4" />
              <span>Arrival Guidance for Mtito Andei</span>
            </div>
            <p>• <strong>Location:</strong> Tsavo Inn is located directly along the Nairobi–Mombasa Highway in Mtito Andei, Kenya.</p>
            <p>• <strong>SGR Train Arrival:</strong> If you are arriving by the Madaraka Express train at Mtito Andei Station, phone our front desk at <strong>{HOTEL_INFO.contact.phoneDisplay}</strong> with your coach details for complimentary pick-up assistance.</p>
            <p>• <strong>Reception:</strong> Front Desk and gate security operate 24 hours a day, 7 days a week.</p>
          </div>
        </div>

        {/* Action Buttons: Print, Home, Contact */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            id="print-summary-btn"
            onClick={handlePrint}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#18251e] hover:bg-[#101914] text-[#E8DDC7] border border-[#E8DDC7]/30 hover:border-[#B68A52] font-sans text-xs uppercase tracking-[0.2em] font-medium transition-all"
          >
            <Printer className="w-3.5 h-3.5 text-[#B68A52]" />
            <span>PRINT / SAVE VOUCHER</span>
          </button>

          <Link
            id="confirmation-home-btn"
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#E8DDC7] hover:bg-[#B68A52] text-[#101914] hover:text-white font-sans text-xs uppercase tracking-[0.25em] font-semibold transition-all border border-[#E8DDC7]"
          >
            <Home className="w-3.5 h-3.5" />
            <span>BACK TO HOME</span>
          </Link>

          <Link
            id="confirmation-contact-btn"
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#18251e] hover:bg-[#101914] text-[#E8DDC7] border border-[#E8DDC7]/30 hover:border-[#B68A52] font-sans text-xs uppercase tracking-[0.2em] font-medium transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-[#B68A52]" />
            <span>CONTACT HOTEL</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
