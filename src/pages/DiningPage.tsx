import React from 'react';
import { HOTEL_INFO } from '../data/hotel';
import { NextImage } from '../components/NextImage';
import { Phone, Clock, Coffee, Wine, UtensilsCrossed, Sparkles } from 'lucide-react';
import { Link } from '../lib/router';

export const DiningPage: React.FC = () => {
  return (
    <div className="bg-[#101914] text-[#E8DDC7] min-h-screen pt-24 sm:pt-28 pb-20">
      {/* Header Banner */}
      <section className="py-14 sm:py-20 bg-[#142019] border-b border-[#E8DDC7]/15">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center space-y-3">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#B68A52] font-semibold">
            CULINARY AT TSAVO INN
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#E8DDC7] font-light">
            Cafe, Restaurant & Veranda
          </h1>
          <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/70 max-w-xl mx-auto font-light leading-relaxed">
            Savor the rich aromas of Kenyan cooking, hearty breakfasts, and chilled refreshments in Mtito Andei.
          </p>

          <div className="pt-4 flex items-center justify-center gap-6 text-xs font-sans text-[#E8DDC7]/80">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#B68A52]" />
              <span>Daily Hours: 6:30 AM – 10:00 PM</span>
            </div>
            <div className="flex items-center gap-2">
              <UtensilsCrossed className="w-4 h-4 text-[#B68A52]" />
              <span>Breakfast, Lunch & Dinner</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Dining Experience Showcase */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 space-y-16">
        {/* Story 1: Main Restaurant */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 h-[360px] sm:h-[460px] relative border border-[#E8DDC7]/20 overflow-hidden shadow-2xl">
            <NextImage
              src="/images/property/dining-room.webp"
              alt="Tsavo Inn Restaurant & Dining Room"
              fill
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-5 space-y-4">
            <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#B68A52] block">
              KENYAN & CONTINENTAL FLAVORS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#E8DDC7] font-light">
              The Main Dining Room
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/80 leading-relaxed font-light">
              Our main restaurant welcomes road travelers, hotel guests, and safari adventurers. With spacious seating and attentive table service, we prepare each meal with ingredients sourced directly from surrounding Kenyan farms and coastal markets.
            </p>
            <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/80 leading-relaxed font-light">
              Enjoy freshly brewed Kenyan highland coffee, eggs prepared to order, tropical fruits, and signature dinner entrees tailored to individual dietary preferences.
            </p>
            <div className="pt-2">
              <span className="text-xs font-sans text-[#B68A52] uppercase tracking-wider block">
                • Complimentary buffet breakfast included with all room bookings
              </span>
            </div>
          </div>
        </div>

        {/* Story 2: Garden Veranda & Terrace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4 lg:order-1 order-2">
            <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#B68A52] block">
              AL FRESCO DINING
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#E8DDC7] font-light">
              Garden Veranda & Terrace
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/80 leading-relaxed font-light">
              Dine under open skies and Frenchpan trees on our garden terrace. Enjoy the gentle bush breeze as you savor tender grilled meats, Swahili spiced curries, and garden salads.
            </p>
            <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/80 leading-relaxed font-light">
              Whether stopping for an energizing lunch between Nairobi and Mombasa or unwinding after a Tsavo West game drive, our veranda is the perfect setting to pause and reflect.
            </p>
            <div className="pt-2">
              <a
                href={`tel:${HOTEL_INFO.contact.phone}`}
                className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.2em] text-[#B68A52] hover:text-[#E8DDC7] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call to Reserve a Table: {HOTEL_INFO.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-7 h-[360px] sm:h-[460px] relative border border-[#E8DDC7]/20 overflow-hidden shadow-2xl lg:order-2 order-1">
            <NextImage
              src="/images/property/garden-gazebo.webp"
              alt="Tsavo Inn Garden Veranda and Terrace"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Lounge and bar photography */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            { src: '/images/property/lounge-seating.webp', title: 'The Lounge', alt: 'Woven pendant lights and rattan lounge seating' },
            { src: '/images/property/bar-counter.webp', title: 'Bar & Refreshments', alt: 'Timber bar counter and lounge tables at Tsavo Inn' },
          ].map((photo) => (
            <figure key={photo.src} className="relative border border-[#E8DDC7]/20 shadow-xl overflow-hidden">
              <div className="relative aspect-[3/2]">
                <NextImage src={photo.src} alt={photo.alt} fill className="object-cover" />
              </div>
              <figcaption className="bg-[#18251e] px-5 py-4 font-serif text-xl text-[#E8DDC7]">
                {photo.title}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            { src: '/images/bundle/restaurant-table.webp', alt: 'Restaurant table prepared for diners', title: 'Restaurant Dining' },
            { src: '/images/bundle/chef-preparing-food.webp', alt: 'Chef preparing fresh food in the kitchen', title: 'Freshly Prepared Food' },
            { src: '/images/bundle/fresh-mango.webp', alt: 'Fresh mango served on a plate', title: 'Fresh Fruit' },
          ].map((photo) => (
            <figure key={photo.src} className="border border-[#E8DDC7]/20 overflow-hidden">
              <div className="relative aspect-[3/2]">
                <NextImage src={photo.src} alt={photo.alt} fill className="object-cover" />
              </div>
              <figcaption className="bg-[#18251e] px-4 py-3 font-serif text-lg">{photo.title}</figcaption>
            </figure>
          ))}
        </div>

        {/* Menu Highlights Grid */}
        <div className="bg-[#18251e] border border-[#E8DDC7]/20 p-8 sm:p-12 shadow-2xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#B68A52] block mb-1">
              CHEF'S SPECIALTIES
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#E8DDC7] font-light">
              Selected Menu Highlights
            </h3>
            <p className="font-sans text-xs text-[#E8DDC7]/60 mt-1">
              Sample selections from our all-day culinary offerings
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4 border-r border-[#E8DDC7]/10 pr-4 last:border-0">
              <div className="flex items-center gap-2 text-[#B68A52] border-b border-[#E8DDC7]/10 pb-2">
                <Coffee className="w-4 h-4" />
                <h4 className="font-serif text-xl text-[#E8DDC7] font-medium">
                  Morning Breakfast
                </h4>
              </div>
              <ul className="space-y-3 text-xs font-sans text-[#E8DDC7]/80">
                <li>
                  <strong className="text-[#E8DDC7] block">Full English Plate</strong>
                  <span>Farm eggs, sausages, baked beans, toast & grilled tomatoes.</span>
                </li>
                <li>
                  <strong className="text-[#E8DDC7] block">Swahili Mahamri & Chai</strong>
                  <span>Fresh cardamom doughnuts served with spiced Kenyan milk tea.</span>
                </li>
                <li>
                  <strong className="text-[#E8DDC7] block">Fresh Tropical Fruit Platter</strong>
                  <span>Ripe mangoes, pineapples, sweet bananas & watermelon.</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4 border-r border-[#E8DDC7]/10 pr-4 last:border-0">
              <div className="flex items-center gap-2 text-[#B68A52] border-b border-[#E8DDC7]/10 pb-2">
                <UtensilsCrossed className="w-4 h-4" />
                <h4 className="font-serif text-xl text-[#E8DDC7] font-medium">
                  Lunch & Dinner
                </h4>
              </div>
              <ul className="space-y-3 text-xs font-sans text-[#E8DDC7]/80">
                <li>
                  <strong className="text-[#E8DDC7] block">Grilled Nyama Choma</strong>
                  <span>Tender goat or beef roasted over charcoal, served with kachumbari & ugali.</span>
                </li>
                <li>
                  <strong className="text-[#E8DDC7] block">Swahili Coconut Fish Curry</strong>
                  <span>Fresh fillet simmered in coconut milk, garlic, turmeric & steamed rice.</span>
                </li>
                <li>
                  <strong className="text-[#E8DDC7] block">Tsavo Inn Herb Roast Chicken</strong>
                  <span>Half chicken marinated in garden herbs with crispy fries or sautéed greens.</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#B68A52] border-b border-[#E8DDC7]/10 pb-2">
                <Wine className="w-4 h-4" />
                <h4 className="font-serif text-xl text-[#E8DDC7] font-medium">
                  Bar & Refreshments
                </h4>
              </div>
              <ul className="space-y-3 text-xs font-sans text-[#E8DDC7]/80">
                <li>
                  <strong className="text-[#E8DDC7] block">Ice-Cold Tusker Lager</strong>
                  <span>Kenya's iconic beer served frosty cold by the poolside or lounge.</span>
                </li>
                <li>
                  <strong className="text-[#E8DDC7] block">Fresh Passion & Mango Crush</strong>
                  <span>Freshly squeezed tropical juice, chilled with mint.</span>
                </li>
                <li>
                  <strong className="text-[#E8DDC7] block">Dawa Signature Cocktail</strong>
                  <span>Kenyan honey, fresh lime, vodka and cane sugar over crushed ice.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
