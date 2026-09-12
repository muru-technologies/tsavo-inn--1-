import React from 'react';
import { MapPin, Phone, Mail, Compass, Train, Car, Shield, Navigation } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotel';

export const LocationSection: React.FC = () => {
  return (
    <section id="hotel-location" className="py-16 sm:py-24 bg-[#101914] text-[#E8DDC7]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 border border-[#B68A52]/40 bg-[#18251e] text-[10px] uppercase tracking-[0.3em] text-[#B68A52] mb-4">
            <Compass className="w-3.5 h-3.5" />
            <span>THE STRATEGIC CROSSROADS</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-light tracking-wide text-[#E8DDC7]">
            Mtito Andei, Kenya
          </h2>
          <p className="font-sans text-xs sm:text-sm uppercase tracking-[0.25em] text-[#B68A52] mt-2">
            The Historical Oasis Between Nairobi and Mombasa
          </p>
          <p className="font-sans text-sm text-[#E8DDC7]/80 mt-4 leading-relaxed font-light">
            Conveniently situated along the main A109 Nairobi–Mombasa corridor, Tsavo Inn offers easy access for road travelers, safari goers, and SGR train passengers heading into Tsavo West and Tsavo East National Parks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Location Information Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Address Card */}
            <div className="bg-[#18251e] border border-[#E8DDC7]/20 p-6 shadow-xl space-y-3">
              <div className="flex items-center gap-3 text-[#B68A52]">
                <MapPin className="w-5 h-5 flex-shrink-0" />
                <h4 className="font-serif text-xl text-[#E8DDC7] font-medium tracking-wide">
                  Hotel Address & Coordinates
                </h4>
              </div>
              <p className="text-xs font-sans text-[#E8DDC7]/80 leading-relaxed pl-8">
                {HOTEL_INFO.contact.address}
                <br />
                Mtito Andei, Makueni County, Kenya
              </p>
              <div className="pl-8 pt-1">
                <span className="text-[11px] font-mono text-[#B68A52] bg-[#101914] px-2.5 py-1 border border-[#E8DDC7]/10 inline-block">
                  GPS: {HOTEL_INFO.contact.coordinates.formatted}
                </span>
              </div>
            </div>

            {/* Travel Connections */}
            <div className="bg-[#18251e] border border-[#E8DDC7]/20 p-6 shadow-xl space-y-4">
              <h4 className="font-serif text-lg text-[#E8DDC7] font-medium tracking-wide border-b border-[#E8DDC7]/10 pb-2">
                Transit & Access Points
              </h4>

              <div className="space-y-3 text-xs font-sans">
                <div className="flex items-start gap-3">
                  <Car className="w-4 h-4 text-[#B68A52] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#E8DDC7] block">Nairobi–Mombasa Highway (A109)</strong>
                    <span className="text-[#E8DDC7]/70 text-[11px]">
                      Direct highway access with secure, gated parking and round-the-clock guards.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Train className="w-4 h-4 text-[#B68A52] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#E8DDC7] block">Mtito Andei SGR Madaraka Express Station</strong>
                    <span className="text-[#E8DDC7]/70 text-[11px]">
                      Just 5 minutes from the train station. We can arrange guest pick-up and drop-off.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Navigation className="w-4 h-4 text-[#B68A52] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#E8DDC7] block">Tsavo West National Park (Mtito Andei Gate)</strong>
                    <span className="text-[#E8DDC7]/70 text-[11px]">
                      Prime jumping-off point for Mzima Springs, Shetani Lava Flow, and game drives.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Contact Action Box */}
            <div className="bg-[#18251e] border border-[#E8DDC7]/20 p-6 shadow-xl flex items-center justify-between">
              <div>
                <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/60 block">
                  Need directions on the road?
                </span>
                <span className="font-serif text-lg text-[#E8DDC7]">
                  Call Front Desk
                </span>
              </div>
              <a
                href={`tel:${HOTEL_INFO.contact.phone}`}
                className="px-4 py-2 bg-[#E8DDC7] hover:bg-[#B68A52] text-[#101914] hover:text-white text-xs font-sans uppercase tracking-wider font-semibold transition-colors"
              >
                {HOTEL_INFO.contact.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Interactive Google Map Embed Frame */}
          <div className="lg:col-span-7 h-[420px] sm:h-[480px] bg-[#18251e] border border-[#E8DDC7]/20 relative overflow-hidden shadow-2xl">
            <iframe
              title="Tsavo Inn Location Map - Mtito Andei, Kenya"
              src="https://maps.google.com/maps?q=-2.6911,38.1653&hl=en&z=14&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(90%)' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />

            {/* Map Overlay Badge */}
            <div className="absolute top-4 left-4 bg-[#101914]/95 border border-[#B68A52]/50 p-3 shadow-xl backdrop-blur-md max-w-xs">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#B68A52] animate-pulse" />
                <span className="font-serif text-sm font-semibold tracking-wider text-[#E8DDC7]">
                  TSAVO INN · MTITO ANDEI
                </span>
              </div>
              <p className="text-[10px] font-sans text-[#E8DDC7]/70 mt-1">
                Midway between Nairobi & Mombasa · Gateway to Tsavo
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
