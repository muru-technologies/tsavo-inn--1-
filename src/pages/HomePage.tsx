import React from 'react';
import { Hero } from '../components/Hero';
import { BookingBar } from '../components/BookingBar';
import { RoomCard } from '../components/RoomCard';
import { Gallery } from '../components/Gallery';
import { LocationSection } from '../components/LocationSection';
import { ROOMS } from '../data/rooms';
import { HOTEL_INFO } from '../data/hotel';
import { Link } from '../lib/router';
import { NextImage } from '../components/NextImage';
import { CurrencyToggle } from '../components/CurrencyToggle';
import { ArrowRight, Waves, Utensils, Users, Trees, ShieldCheck, Sparkles, Compass } from 'lucide-react';

export const HomePage: React.FC = () => {
  return (
    <div className="bg-[#101914] text-[#E8DDC7]">
      {/* 1. Cinematic Hero */}
      <Hero />

      {/* 2. Interactive Booking Bar */}
      <BookingBar />

      {/* 3. Editorial Narrative: Where The Journey Slows Down */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#18251e] border border-[#B68A52]/40 text-[#B68A52] text-[10px] uppercase tracking-[0.3em]">
              <Sparkles className="w-3 h-3" />
              <span>THE MTITO ANDEI SANCTUARY</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl text-[#E8DDC7] font-light leading-tight">
              Where the journey slows down into Tsavo.
            </h2>

            <p className="font-sans text-sm text-[#E8DDC7]/80 leading-relaxed font-light">
              Tsavo Inn is a celebrated landmark in Mtito Andei, Kenya. Strategically situated at the midpoint between Nairobi and Mombasa, we offer travelers, safari adventurers, and business executives a peaceful and refreshing haven amidst the acacia woodlands.
            </p>

            <p className="font-sans text-sm text-[#E8DDC7]/80 leading-relaxed font-light">
              From our sparkling outdoor swimming pool to freshly prepared Kenyan and continental meals, generous garden rooms, and executive conference spaces, Tsavo Inn is designed to rejuvenate your spirit before you head into the wild or continue your travels.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 text-xs font-sans uppercase tracking-[0.25em] text-[#B68A52] hover:text-[#E8DDC7] transition-colors border-b border-[#B68A52]/40 pb-1 font-medium"
              >
                <span>OUR STORY & HERITAGE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                href="/rooms"
                className="inline-flex items-center gap-2.5 text-xs font-sans uppercase tracking-[0.25em] text-[#E8DDC7] hover:text-[#B68A52] transition-colors border-b border-[#E8DDC7]/40 pb-1 font-medium"
              >
                <span>VIEW ALL 4 ROOM SUITES</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative h-[360px] sm:h-[460px] border border-[#E8DDC7]/20 overflow-hidden shadow-2xl group">
              <NextImage
                src="/images/property/pool-garden-view.webp"
                alt="Tsavo Inn Pool & Garden Grounds"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/80 via-transparent to-transparent" />
            </div>

            {/* Overlapping Detail Card */}
            <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-[#18251e] border border-[#E8DDC7]/20 p-5 shadow-2xl max-w-xs z-10 hidden sm:block">
              <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#B68A52] block mb-1">
                NATURAL OASIS
              </span>
              <p className="font-serif text-lg text-[#E8DDC7]">
                Outdoor pool surrounded by shaded sun loungers & tropical gardens.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Real Rooms & Suites Section */}
      <section id="featured-rooms" className="py-16 sm:py-24 bg-[#142019] border-t border-b border-[#E8DDC7]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
            <div className="space-y-2">
              <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#B68A52] block font-medium">
                SANCTUARY ACCOMMODATIONS
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#E8DDC7] font-light">
                Real Rooms & Suites
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/70 font-light max-w-xl">
                Every room at Tsavo Inn is equipped with a cooling ceiling fan, en-suite hot shower, private veranda access, high-speed Wi-Fi, and complimentary breakfast.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <CurrencyToggle compact />
              <Link
                href="/rooms"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#E8DDC7]/30 hover:border-[#B68A52] text-xs font-sans uppercase tracking-[0.2em] text-[#E8DDC7] hover:text-[#B68A52] transition-colors"
              >
                <span>VIEW ALL ROOMS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ROOMS.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Key Experiences / Facilities at Tsavo Inn */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#B68A52] block font-medium">
            HOTEL FACILITIES
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#E8DDC7] font-light mt-1">
            Comfort, Dining & Experiences
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/70 mt-3 font-light">
            Designed to meet every need — whether relaxing after a long drive or convening a team summit.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Waves,
              title: 'Sparkling Swimming Pool',
              desc: 'Freshly filtered outdoor pool with sunbeds and shaded parasols for leisure and cooling down.',
              link: '/experiences#swimming-pool',
            },
            {
              icon: Utensils,
              title: 'Cafe & Restaurant',
              desc: 'Authentic Kenyan nyama choma, Swahili specialties, wholesome breakfasts, and cold drinks.',
              link: '/dining',
            },
            {
              icon: Users,
              title: 'Modern Conference Center',
              desc: 'Executive meeting hall equipped with AV facilities, Wi-Fi, and tailored delegate packages.',
              link: '/experiences#conference-facilities',
            },
            {
              icon: Trees,
              title: 'Tsavo West Safari Gateway',
              desc: 'Minutes from Mtito Andei Gate into Tsavo West; SGR train station transfers arranged on request.',
              link: '/experiences#park-gateway',
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-[#18251e] border border-[#E8DDC7]/15 p-6 sm:p-7 flex flex-col justify-between hover:border-[#B68A52]/60 transition-all group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#101914] border border-[#B68A52]/30 flex items-center justify-center text-[#B68A52] group-hover:bg-[#B68A52] group-hover:text-[#101914] transition-colors">
                    <Icon className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#E8DDC7] font-light">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-[#E8DDC7]/70 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-[#E8DDC7]/10">
                  <Link
                    href={item.link}
                    className="inline-flex items-center gap-1.5 text-[11px] font-sans uppercase tracking-[0.2em] text-[#B68A52] hover:text-[#E8DDC7] transition-colors"
                  >
                    <span>DISCOVER</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Curated Gallery Grid Preview */}
      <section className="py-16 sm:py-24 bg-[#142019] border-t border-[#E8DDC7]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#B68A52] block font-medium">
                VISUAL PERSPECTIVES
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#E8DDC7] font-light mt-1">
                Authentic Photography
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/70 mt-2 font-light">
                Explore drone aerials, garden paths, pool terraces, and guest suites.
              </p>
            </div>

            <Link
              href="/experiences"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#E8DDC7]/30 hover:border-[#B68A52] text-xs font-sans uppercase tracking-[0.25em] text-[#E8DDC7] hover:text-[#B68A52] transition-colors"
            >
              <span>VIEW ALL EXPERIENCES</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <Gallery limit={6} />
        </div>
      </section>

      {/* 7. Strategic Crossroads & Location Section */}
      <LocationSection />
    </div>
  );
};
