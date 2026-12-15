import React from 'react';
import { HOTEL_INFO } from '../data/hotel';
import { NextImage } from '../components/NextImage';
import { Link } from '../lib/router';
import { Compass, ShieldCheck, Heart, MapPin, Award, CheckCircle } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#101914] text-[#E8DDC7] min-h-screen pt-24 sm:pt-28 pb-20">
      {/* Header Banner */}
      <section className="py-14 sm:py-20 bg-[#142019] border-b border-[#E8DDC7]/15">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center space-y-3">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#B68A52] font-semibold">
            ABOUT TSAVO INN
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#E8DDC7] font-light">
            Our Story & Heritage
          </h1>
          <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/70 max-w-xl mx-auto font-light leading-relaxed">
            The historical sanctuary in Mtito Andei, Kenya — welcoming travelers, explorers, and safari voyagers at the threshold of Tsavo.
          </p>
        </div>
      </section>

      {/* Main Narrative Section */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#18251e] border border-[#B68A52]/40 text-[#B68A52] text-[10px] uppercase tracking-[0.25em]">
              <Compass className="w-3.5 h-3.5" />
              <span>THE GATEWAY TO TSAVO</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl text-[#E8DDC7] font-light leading-tight">
              Where travelers have paused for generations.
            </h2>

            <p className="font-sans text-sm text-[#E8DDC7]/80 leading-relaxed font-light">
              Mtito Andei occupies a storied place in Kenya’s geography. Meaning “Forest of Vultures” in the Akamba language, it has long marked the strategic halfway waypoint between the capital city of Nairobi and the Indian Ocean port of Mombasa.
            </p>

            <p className="font-sans text-sm text-[#E8DDC7]/80 leading-relaxed font-light">
              Tsavo Inn was established to provide travelers on this historic transit route with genuine sanctuary: cool shade beneath sprawling indigenous trees, comfortable beds, honest culinary nourishment, and a refreshing swimming pool.
            </p>

            <p className="font-sans text-sm text-[#E8DDC7]/80 leading-relaxed font-light">
              Today, positioned right outside the gates of Tsavo West National Park and moments from the modern SGR Madaraka Express train station, Tsavo Inn pairs authentic Kenyan warmth with contemporary amenities for leisure and business visitors alike.
            </p>

            <div className="pt-2">
              <Link
                href="/rooms"
                className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#E8DDC7] hover:bg-[#B68A52] text-[#101914] hover:text-white font-sans text-xs uppercase tracking-[0.25em] font-semibold transition-all border border-[#E8DDC7]"
              >
                <span>EXPLORE OUR ACCOMMODATIONS</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative h-[380px] sm:h-[480px] border border-[#E8DDC7]/20 overflow-hidden shadow-2xl">
              <NextImage
                src="/images/property/heritage-sign.webp"
                alt="Historic Tsavo Inn sign beside the entrance walkway"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden sm:block w-48 h-36 border-2 border-[#18251e] overflow-hidden shadow-2xl z-10">
              <NextImage
                src="/images/bundle/heritage-elephant.webp"
                alt="Heritage elephant sculpture inside Tsavo Inn"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Hospitality Principles */}
      <section className="py-16 sm:py-20 bg-[#142019] border-t border-b border-[#E8DDC7]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#B68A52] font-semibold">
              OUR HOSPITALITY ETHOS
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#E8DDC7] font-light mt-1">
              What Defines the Tsavo Inn Stay
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#18251e] border border-[#E8DDC7]/15 p-8 space-y-4">
              <Heart className="w-8 h-8 text-[#B68A52]" />
              <h4 className="font-serif text-2xl text-[#E8DDC7] font-light">
                Authentic Kenyan Hospitality
              </h4>
              <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/75 leading-relaxed font-light">
                Our local team embodies the genuine kindness and welcoming spirit of Kenya. We take personal pride in ensuring your journey is comfortable and unhurried.
              </p>
            </div>

            <div className="bg-[#18251e] border border-[#E8DDC7]/15 p-8 space-y-4">
              <MapPin className="w-8 h-8 text-[#B68A52]" />
              <h4 className="font-serif text-2xl text-[#E8DDC7] font-light">
                Strategic Tsavo Gateway
              </h4>
              <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/75 leading-relaxed font-light">
                Located minutes from the Mtito Andei Gate of Tsavo West. Ideal base for exploring Mzima Springs, the Shetani Lava flows, and the red elephants of Tsavo.
              </p>
            </div>

            <div className="bg-[#18251e] border border-[#E8DDC7]/15 p-8 space-y-4">
              <ShieldCheck className="w-8 h-8 text-[#B68A52]" />
              <h4 className="font-serif text-2xl text-[#E8DDC7] font-light">
                Peace of Mind & Safety
              </h4>
              <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/75 leading-relaxed font-light">
                24/7 security perimeter, secure on-site parking for safari vehicles and private cars, 24-hour reception desk, and filtered backup utilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Hotel Facts */}
      <section className="py-16 max-w-5xl mx-auto px-5 sm:px-8">
        <div className="bg-[#18251e] border border-[#E8DDC7]/20 p-8 sm:p-12 shadow-2xl">
          <h3 className="font-serif text-3xl text-[#E8DDC7] font-light mb-6 border-b border-[#E8DDC7]/15 pb-4">
            Hotel Information at a Glance
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-sans text-[#E8DDC7]/80">
            <div>
              <strong className="text-[#E8DDC7] block mb-1">Official Name & Brand:</strong>
              <span>Tsavo Inn</span>
            </div>
            <div>
              <strong className="text-[#E8DDC7] block mb-1">Location:</strong>
              <span>Nairobi–Mombasa Highway, Mtito Andei, Kenya</span>
            </div>
            <div>
              <strong className="text-[#E8DDC7] block mb-1">Coordinates:</strong>
              <span>{HOTEL_INFO.contact.coordinates.formatted}</span>
            </div>
            <div>
              <strong className="text-[#E8DDC7] block mb-1">Key Facilities:</strong>
              <span>Swimming pool, Cafe & Restaurant, Conference Hall, Garden Cottages</span>
            </div>
            <div>
              <strong className="text-[#E8DDC7] block mb-1">Front Desk Operation:</strong>
              <span>24 Hours Daily / 7 Days a Week</span>
            </div>
            <div>
              <strong className="text-[#E8DDC7] block mb-1">Direct Inquiries:</strong>
              <span>{HOTEL_INFO.contact.phoneDisplay} · {HOTEL_INFO.contact.email}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
