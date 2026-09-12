import React, { useState } from 'react';
import { RoomCard } from '../components/RoomCard';
import { BookingBar } from '../components/BookingBar';
import { CurrencyToggle } from '../components/CurrencyToggle';
import { OfficialRateCardView } from '../components/OfficialRateCardView';
import { ROOMS } from '../data/rooms';
import { useCurrency } from '../context/CurrencyContext';
import { ShieldCheck, Coffee, Wifi, Sparkles, FileSpreadsheet } from 'lucide-react';

export const RoomsPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'family' | 'couple' | 'suite'>('all');
  const [showRateTable, setShowRateTable] = useState(false);
  const { isResident } = useCurrency();

  const filteredRooms = ROOMS.filter((room) => {
    if (filter === 'all') return true;
    if (filter === 'family') return room.guests >= 3 || room.id.includes('family');
    if (filter === 'couple') return room.guests === 2;
    if (filter === 'suite') return room.id.includes('suite');
    return true;
  });

  return (
    <div className="bg-[#101914] text-[#E8DDC7] min-h-screen pt-24 sm:pt-28 pb-20">
      {/* Editorial Page Header */}
      <section className="relative py-14 sm:py-20 bg-[#142019] border-b border-[#E8DDC7]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center space-y-4">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#B68A52] font-semibold">
            ACCOMMODATIONS IN MTITO ANDEI, KENYA
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#E8DDC7] font-light">
            Rooms & Suites
          </h1>
          <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/70 max-w-2xl mx-auto font-light leading-relaxed">
            Every room at Tsavo Inn has been conceived as a peaceful retreat from the road and safari trail. Enjoy crisp cotton bedding, cooling ceiling fan, en-suite bathrooms, private verandas, and high-speed Wi-Fi.
          </p>

          {/* Complimentary Inclusions */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs font-sans text-[#E8DDC7]/80">
            <div className="flex items-center gap-2">
              <Coffee className="w-4 h-4 text-[#B68A52]" />
              <span>Complimentary Breakfast Daily</span>
            </div>
            <div className="flex items-center gap-2">
              <Wifi className="w-4 h-4 text-[#B68A52]" />
              <span>High-speed Wi-Fi Included</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#B68A52]" />
              <span>Direct Best Rate Guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* Residency Rate Banner & Rate Table Toggle */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-6">
        <div className="bg-[#18251e] border border-[#E8DDC7]/20 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#B68A52] font-semibold block">
              CURRENCY & RESIDENCY PRICING
            </span>
            <p className="text-xs text-[#E8DDC7]/80">
              {isResident ? (
                <span>
                  Currently displaying <strong>Kenyan Resident rates in Kenya Shillings (KSh)</strong>.
                </span>
              ) : (
                <span>
                  Currently displaying <strong>Non-Resident rates in US Dollars (USD $)</strong>.
                </span>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <CurrencyToggle />
            <button
              type="button"
              onClick={() => setShowRateTable(!showRateTable)}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#101914] border border-[#B68A52]/40 hover:border-[#B68A52] text-xs font-sans text-[#E8DDC7] uppercase tracking-wider transition-colors"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#B68A52]" />
              <span>{showRateTable ? 'Hide Tariff Table' : 'View Full Rate Sheet'}</span>
            </button>
          </div>
        </div>

        {/* Expandable Official Rate Card View */}
        {showRateTable && (
          <div className="mt-6 animate-fadeIn">
            <OfficialRateCardView />
          </div>
        )}
      </div>

      {/* Date & Guest Booking Bar */}
      <div className="mt-8">
        <BookingBar />
      </div>

      {/* Filter Tabs & Room Catalog */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-10">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E8DDC7]/15 mb-10">
          <div className="flex items-center gap-2">
            {[
              { id: 'all', label: 'All 4 Rooms' },
              { id: 'family', label: 'Family & Groups' },
              { id: 'couple', label: 'Couples & Solo' },
              { id: 'suite', label: 'Executive Suites' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`px-4 py-2 text-xs font-sans uppercase tracking-[0.2em] transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#E8DDC7] text-[#101914] font-semibold'
                    : 'bg-[#18251e] text-[#E8DDC7]/70 hover:text-white border border-[#E8DDC7]/15'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="text-xs font-sans text-[#E8DDC7]/50">
            Showing {filteredRooms.length} room {filteredRooms.length === 1 ? 'category' : 'categories'}
          </span>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </div>
    </div>
  );
};
