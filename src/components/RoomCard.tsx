import React from 'react';
import { Users, BedDouble, ArrowRight, Eye, Check } from 'lucide-react';
import { Room } from '../data/rooms';
import { Link } from '../lib/router';
import { NextImage } from './NextImage';
import { useCurrency } from '../context/CurrencyContext';

interface RoomCardProps {
  room: Room;
  featuredLayout?: boolean;
}

export const RoomCard: React.FC<RoomCardProps> = ({ room, featuredLayout = false }) => {
  const { isResident, getRoomPrice } = useCurrency();
  const priceInfo = getRoomPrice(room.rateCategory, 'bb');

  return (
    <article
      id={`room-card-${room.id}`}
      className="group bg-[#18251e] border border-[#E8DDC7]/20 flex flex-col overflow-hidden hover:border-[#B68A52]/70 transition-all duration-500 shadow-xl"
    >
      {/* Room Photography with Subtle Zoom */}
      <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#101914]">
        <Link href={`/rooms/${room.id}`} className="block w-full h-full">
          <NextImage
            src={room.images[0]}
            alt={room.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </Link>

        {/* Subtle Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#18251e] via-transparent to-transparent opacity-80 pointer-events-none" />

        {/* Price Badge */}
        <div className="absolute top-4 right-4 bg-[#101914]/95 backdrop-blur-md px-3.5 py-1.5 border border-[#B68A52]/50 text-right shadow-lg">
          <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/60 block leading-none">
            {isResident ? 'KENYAN RESIDENT' : 'NON-RESIDENT'}
          </span>
          <span className="font-serif text-lg text-[#B68A52] font-semibold">
            {priceInfo.formatted}
            <span className="text-[10px] font-sans text-[#E8DDC7]/60 ml-1 font-normal">/ night</span>
          </span>
          <span className="block text-[10px] text-[#E8DDC7] mt-1">Bed &amp; Breakfast included</span>
        </div>

        {/* View / Tag */}
        <div className="absolute bottom-3 left-4">
          <span className="inline-block px-2.5 py-1 bg-[#101914]/80 text-[10px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/90 border border-[#E8DDC7]/15">
            {room.view}
          </span>
        </div>
      </div>

      {/* Room Details Body */}
      <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between">
        <div>
          {/* Key Specs: Guests and Bed Type */}
          <div className="flex items-center gap-4 text-xs font-sans text-[#E8DDC7]/70 pb-3 border-b border-[#E8DDC7]/10 mb-4">
            <div className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#B68A52]" />
              <span>Up to {room.guests} Guests</span>
            </div>
            <div className="h-3 w-[1px] bg-[#E8DDC7]/20" />
            <div className="flex items-center gap-1.5">
              <BedDouble className="w-3.5 h-3.5 text-[#B68A52]" />
              <span className="min-w-0">{room.bedType}</span>
            </div>
          </div>

          {/* Room Name */}
          <h3 className="font-serif text-2xl sm:text-3xl text-[#E8DDC7] font-light tracking-wide mb-2 group-hover:text-[#B68A52] transition-colors">
            <Link href={`/rooms/${room.id}`}>{room.name}</Link>
          </h3>

          {/* Tagline / Subtitle */}
          <p className="font-sans text-xs text-[#B68A52] uppercase tracking-[0.2em] mb-3">
            {room.tagline}
          </p>

          {/* Description */}
          <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/80 line-clamp-3 leading-relaxed mb-5 font-light">
            {room.description}
          </p>

          {/* Verified Amenities Tags */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {room.amenities.slice(0, 4).map((amenity, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-sans uppercase tracking-wider bg-[#101914] text-[#E8DDC7]/70 border border-[#E8DDC7]/10"
              >
                <Check className="w-2.5 h-2.5 text-[#B68A52]" />
                {amenity}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons: VIEW ROOM & BOOK THIS ROOM */}
        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#E8DDC7]/15">
          <Link
            id={`view-room-${room.id}`}
            href={`/rooms/${room.id}`}
            className="flex items-center justify-center gap-2 py-3 px-3 text-[11px] font-sans uppercase tracking-[0.2em] font-medium text-[#E8DDC7] bg-[#101914] hover:bg-[#101914]/80 hover:border-[#B68A52] border border-[#E8DDC7]/25 transition-all text-center"
          >
            <Eye className="w-3 h-3 text-[#B68A52]" />
            <span>VIEW ROOM</span>
          </Link>

          <Link
            id={`book-room-${room.id}`}
            href={`/booking?roomId=${room.id}`}
            className="flex items-center justify-center gap-2 py-3 px-3 text-[11px] font-sans uppercase tracking-[0.2em] font-semibold text-[#101914] bg-[#E8DDC7] hover:bg-[#B68A52] hover:text-white transition-all text-center border border-[#E8DDC7]"
          >
            <span>BOOK THIS ROOM</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </article>
  );
};
