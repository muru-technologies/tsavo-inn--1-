import React from 'react';
import { Phone, Mail, MapPin, Calendar, Clock, Compass } from 'lucide-react';
import { Link } from '../lib/router';
import { HOTEL_INFO } from '../data/hotel';
import { NextImage } from './NextImage';
import { useCurrency } from '../context/CurrencyContext';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { getRoomPrice } = useCurrency();

  return (
    <footer id="main-footer" className="bg-[#0b110d] text-[#E8DDC7] border-t border-[#E8DDC7]/15">
      {/* Top Banner: Direct Reservation CTA */}
      <div className="border-b border-[#E8DDC7]/10 bg-[#101914] py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#B68A52]">
              DIRECT HOTEL RESERVATIONS
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#E8DDC7] font-light">
              Plan Your Tsavo Journey
            </h3>
            <p className="font-sans text-xs text-[#E8DDC7]/70 font-light">
              Best guaranteed rates, flexible cancellation, and authentic Kenyan hospitality in Mtito Andei.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a
              href={`tel:${HOTEL_INFO.contact.phone}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-sans uppercase tracking-[0.2em] text-[#E8DDC7] border border-[#E8DDC7]/30 hover:border-[#B68A52] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#B68A52]" />
              <span>CALL {HOTEL_INFO.contact.phoneDisplay}</span>
            </a>

            <Link
              href="/booking"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-xs font-sans uppercase tracking-[0.25em] font-semibold text-[#101914] bg-[#E8DDC7] hover:bg-[#B68A52] hover:text-white transition-all shadow-xl border border-[#E8DDC7]"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>BOOK YOUR STAY</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Info Grid */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Col 1: Brand & Identity */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 relative flex-shrink-0">
                <NextImage
                  src={HOTEL_INFO.logo}
                  fallbackSrc={HOTEL_INFO.logoFallback}
                  alt="Tsavo Inn Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-[0.2em] text-[#E8DDC7] block uppercase">
                  TSAVO INN
                </span>
                <span className="font-sans text-[9px] uppercase tracking-[0.3em] text-[#B68A52] block">
                  THE GATEWAY TO THE WILD
                </span>
              </div>
            </div>

            <p className="font-sans text-xs text-[#E8DDC7]/75 leading-relaxed font-light">
              Nestled in the historic safari hub of Mtito Andei, Kenya. A peaceful oasis offering refined room accommodation, sparkling swimming pool, dining restaurant, and modern conference facilities halfway between Nairobi and Mombasa.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs font-sans text-[#B68A52]">
              <Compass className="w-4 h-4" />
              <span>Gateway to Tsavo West & Tsavo East National Parks</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-lg text-[#E8DDC7] font-medium tracking-wider">
              EXPLORE
            </h4>
            <ul className="space-y-2.5 text-xs font-sans uppercase tracking-[0.15em] text-[#E8DDC7]/70">
              <li>
                <Link href="/rooms" className="hover:text-[#B68A52] transition-colors">
                  Rooms & Suites
                </Link>
              </li>
              <li>
                <Link href="/dining" className="hover:text-[#B68A52] transition-colors">
                  Dining & Restaurant
                </Link>
              </li>
              <li>
                <Link href="/experiences" className="hover:text-[#B68A52] transition-colors">
                  Pool & Conferences
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#B68A52] transition-colors">
                  About Tsavo Inn
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#B68A52] transition-colors">
                  Location & Contact
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-[#B68A52] transition-colors">
                  Reservation Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Accommodations Quick Access */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-lg text-[#E8DDC7] font-medium tracking-wider">
              SANCTUARY ROOMS
            </h4>
            <ul className="space-y-2.5 text-xs font-sans text-[#E8DDC7]/70">
              <li>
                <Link
                  href="/rooms/deluxe-family-rooms"
                  className="hover:text-[#B68A52] transition-colors block"
                >
                  <span className="font-medium text-[#E8DDC7]">Deluxe Family Room</span>
                  <span className="block text-[11px] text-[#E8DDC7]/50">
                    From {getRoomPrice('triple').formatted} / night
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/rooms/exclusive-deluxe-rooms"
                  className="hover:text-[#B68A52] transition-colors block"
                >
                  <span className="font-medium text-[#E8DDC7]">Exclusive Deluxe Room</span>
                  <span className="block text-[11px] text-[#E8DDC7]/50">
                    From {getRoomPrice('double').formatted} / night
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/rooms/double-suite-rooms"
                  className="hover:text-[#B68A52] transition-colors block"
                >
                  <span className="font-medium text-[#E8DDC7]">Double Suite Room</span>
                  <span className="block text-[11px] text-[#E8DDC7]/50">
                    From {getRoomPrice('double').formatted} / night
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/rooms/signature-suites-rooms"
                  className="hover:text-[#B68A52] transition-colors block"
                >
                  <span className="font-medium text-[#E8DDC7]">Signature Suite Room</span>
                  <span className="block text-[11px] text-[#E8DDC7]/50">
                    From {getRoomPrice('single').formatted} / night
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Verified Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-lg text-[#E8DDC7] font-medium tracking-wider">
              HOTEL DIRECTORY
            </h4>
            <div className="space-y-3 text-xs font-sans text-[#E8DDC7]/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B68A52] flex-shrink-0 mt-0.5" />
                <span>
                  {HOTEL_INFO.contact.address}
                  <br />
                  Mtito Andei, Kenya
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#B68A52] flex-shrink-0" />
                <a
                  href={`tel:${HOTEL_INFO.contact.phone}`}
                  className="hover:text-white transition-colors"
                >
                  {HOTEL_INFO.contact.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#B68A52] flex-shrink-0" />
                <a
                  href={`mailto:${HOTEL_INFO.contact.email}`}
                  className="hover:text-white transition-colors"
                >
                  {HOTEL_INFO.contact.email}
                </a>
              </div>

              <div className="flex items-center gap-3 text-[11px] text-[#E8DDC7]/60 pt-2 border-t border-[#E8DDC7]/10">
                <Clock className="w-3.5 h-3.5 text-[#B68A52] flex-shrink-0" />
                <span>Front Desk: 24 Hours / 7 Days</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Developer Credit */}
        <div className="border-t border-[#E8DDC7]/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-[#E8DDC7]/60">
          <p>
            © {currentYear} Tsavo Inn. All rights reserved. Mtito Andei, Tsavo · Kenya.
          </p>
          <div className="flex items-center gap-2">
            <span>Developed by</span>
            <a
              id="footer-muru-tech-link"
              href="https://murutechinc.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B68A52] hover:text-[#E8DDC7] transition-colors font-medium underline underline-offset-4 decoration-[#B68A52]/40 hover:decoration-[#E8DDC7]"
              title="Visit Muru Technology Limited"
            >
              Muru Technology Limited
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
