import React, { useEffect, useState } from 'react';
import { RoomGallery } from '../components/RoomGallery';
import { AvailabilityChecker } from '../components/AvailabilityChecker';
import { getRoomById, ROOMS, Room } from '../data/rooms';
import { Link, useRouter, usePathname } from '../lib/router';
import { Users, BedDouble, Maximize, Compass, Check, Calendar, ArrowLeft, ArrowRight, ShieldCheck, Phone } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotel';

interface RoomDetailPageProps {
  roomId?: string;
}

export const RoomDetailPage: React.FC<RoomDetailPageProps> = ({ roomId: propRoomId }) => {
  const router = useRouter();
  const pathname = usePathname();

  // Extract roomId from prop or pathname
  const derivedId = propRoomId || pathname.replace('/rooms/', '').replace(/\/$/, '');
  const room = getRoomById(derivedId) || ROOMS[0];

  // Other rooms for suggestions
  const otherRooms = ROOMS.filter((r) => r.id !== room.id);

  return (
    <div className="bg-[#101914] text-[#E8DDC7] min-h-screen pt-24 sm:pt-28 pb-20">
      {/* Navigation Breadcrumb Bar */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 border-b border-[#E8DDC7]/10 flex items-center justify-between text-xs font-sans">
        <Link
          href="/rooms"
          className="inline-flex items-center gap-2 text-[#E8DDC7]/70 hover:text-[#B68A52] transition-colors uppercase tracking-wider"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>BACK TO ALL ROOMS</span>
        </Link>

        <div className="flex items-center gap-2 text-[#E8DDC7]/50">
          <span>TSAVO INN</span>
          <span>/</span>
          <span>ROOMS</span>
          <span>/</span>
          <span className="text-[#B68A52] font-medium">{room.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 items-start">
          {/* Left Column: Interactive Gallery & Narrative */}
          <div className="lg:col-span-7 space-y-8">
            {/* Gallery with thumbnails, prev/next, and lightbox */}
            <RoomGallery images={room.images} roomName={room.name} />

            {/* Room Title, Tagline & Overview */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-2">
                <span className="inline-block px-3 py-1 bg-[#18251e] border border-[#B68A52]/40 text-[#B68A52] text-[10px] font-sans uppercase tracking-[0.25em]">
                  SANCTUARY SUITE
                </span>
                <span className="text-xs font-sans text-[#E8DDC7]/60">
                  Mtito Andei, Kenya
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl text-[#E8DDC7] font-light">
                {room.name}
              </h1>

              <p className="font-sans text-xs sm:text-sm uppercase tracking-[0.2em] text-[#B68A52]">
                {room.tagline}
              </p>

              <p className="font-sans text-sm text-[#E8DDC7]/80 leading-relaxed font-light">
                {room.description}
              </p>
            </div>

            {/* Key Specifications Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#18251e] border border-[#E8DDC7]/15 p-5 text-xs font-sans">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-[#E8DDC7]/60 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#B68A52]" />
                  <span>Capacity</span>
                </span>
                <span className="text-[#E8DDC7] font-medium block">
                  Up to {room.guests} Guests
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-[#E8DDC7]/60 flex items-center gap-1.5">
                  <BedDouble className="w-3.5 h-3.5 text-[#B68A52]" />
                  <span>Bedding</span>
                </span>
                <span className="text-[#E8DDC7] font-medium block truncate">
                  {room.bedType}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-[#E8DDC7]/60 flex items-center gap-1.5">
                  <Maximize className="w-3.5 h-3.5 text-[#B68A52]" />
                  <span>Size</span>
                </span>
                <span className="text-[#E8DDC7] font-medium block">
                  {room.size || '38 m²'}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-[#E8DDC7]/60 flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#B68A52]" />
                  <span>View</span>
                </span>
                <span className="text-[#E8DDC7] font-medium block truncate">
                  {room.view}
                </span>
              </div>
            </div>

            {/* Verified Amenities Checklist */}
            <div className="bg-[#18251e] border border-[#E8DDC7]/15 p-6 sm:p-7 space-y-4">
              <h3 className="font-serif text-2xl text-[#E8DDC7] font-light">
                Room Amenities & Services
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {room.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-[#E8DDC7]/85 font-light">
                    <Check className="w-3.5 h-3.5 text-[#B68A52] flex-shrink-0 mt-0.5" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions & Policies */}
            <div className="border border-[#E8DDC7]/10 p-6 space-y-3 text-xs font-sans text-[#E8DDC7]/75">
              <div className="flex items-center gap-2 text-[#B68A52] font-semibold uppercase tracking-wider text-[11px]">
                <ShieldCheck className="w-4 h-4" />
                <span>Stay Policies & Inclusions</span>
              </div>
              <p>• Check-in begins from 12:00 PM; Check-out by 10:00 AM.</p>
              <p>• Complimentary fresh breakfast served daily in the main restaurant.</p>
              <p>• 24-Hour Front Desk assistance, secure gated parking, and on-site security guards.</p>
              <p>• SGR Train transfers to/from Mtito Andei railway station coordinated upon request.</p>
            </div>
          </div>

          {/* Right Column: Pricing Card & Availability Engine */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            {/* Price Header Card */}
            <div className="bg-[#18251e] border border-[#E8DDC7]/25 p-6 shadow-xl flex items-center justify-between">
              <div>
                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#E8DDC7]/60 block">
                  NIGHTLY RATE
                </span>
                <span className="font-serif text-4xl text-[#E8DDC7] font-semibold">
                  ${room.price}
                  <span className="text-xs font-sans text-[#B68A52] font-normal ml-1.5">
                    USD / night
                  </span>
                </span>
                <span className="text-[11px] font-sans text-[#E8DDC7]/50 block mt-0.5">
                  approx. KSh {room.priceKsh.toLocaleString()}
                </span>
              </div>

              <Link
                href={`/booking?roomId=${room.id}`}
                className="px-6 py-3.5 bg-[#E8DDC7] hover:bg-[#B68A52] text-[#101914] hover:text-white font-sans text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-xl border border-[#E8DDC7]"
              >
                BOOK THIS ROOM
              </Link>
            </div>

            {/* Embedded Availability Checker */}
            <AvailabilityChecker initialRoomId={room.id} />

            {/* Direct Telephone Contact Card */}
            <div className="bg-[#142019] border border-[#E8DDC7]/15 p-5 text-center space-y-2">
              <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/60 block">
                PREFER TO BOOK BY PHONE?
              </span>
              <a
                href={`tel:${HOTEL_INFO.contact.phone}`}
                className="inline-flex items-center gap-2 font-serif text-xl text-[#B68A52] hover:text-[#E8DDC7] transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{HOTEL_INFO.contact.phoneDisplay}</span>
              </a>
              <p className="text-[11px] font-sans text-[#E8DDC7]/50">
                Front desk available 24 hours daily in Mtito Andei
              </p>
            </div>
          </div>
        </div>

        {/* Other Rooms You May Like */}
        <div className="mt-20 pt-14 border-t border-[#E8DDC7]/15">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#B68A52] block">
                EXPLORE ALTERNATIVES
              </span>
              <h3 className="font-serif text-3xl text-[#E8DDC7] font-light">
                Other Sanctuary Rooms
              </h3>
            </div>
            <Link
              href="/rooms"
              className="text-xs font-sans uppercase tracking-[0.2em] text-[#B68A52] hover:text-[#E8DDC7] transition-colors"
            >
              View All 4 Rooms →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherRooms.slice(0, 3).map((r) => (
              <div
                key={r.id}
                className="bg-[#18251e] border border-[#E8DDC7]/15 p-5 flex flex-col justify-between hover:border-[#B68A52]/60 transition-all"
              >
                <div>
                  <div className="h-44 relative overflow-hidden mb-4 border border-[#E8DDC7]/10">
                    <img
                      src={r.images[0]}
                      alt={r.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="font-serif text-2xl text-[#E8DDC7] font-light mb-1">
                    {r.name}
                  </h4>
                  <span className="text-xs font-sans text-[#B68A52] font-medium block mb-2">
                    {r.priceFormatted}
                  </span>
                  <p className="text-xs font-sans text-[#E8DDC7]/70 line-clamp-2 font-light">
                    {r.description}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#E8DDC7]/10 flex items-center justify-between">
                  <Link
                    href={`/rooms/${r.id}`}
                    className="text-xs font-sans uppercase tracking-wider text-[#E8DDC7] hover:text-[#B68A52]"
                  >
                    View Room
                  </Link>
                  <Link
                    href={`/booking?roomId=${r.id}`}
                    className="text-xs font-sans uppercase tracking-wider text-[#B68A52] hover:text-white"
                  >
                    Book →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
