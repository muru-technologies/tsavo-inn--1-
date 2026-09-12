import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { HotelFacility } from '../data/hotel';
import { Link } from '../lib/router';
import { NextImage } from './NextImage';

interface ExperienceCardProps {
  facility: HotelFacility;
  reversed?: boolean;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({ facility, reversed = false }) => {
  return (
    <div
      id={`experience-${facility.id}`}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center py-10 sm:py-16 border-b border-[#E8DDC7]/15 last:border-0 ${
        reversed ? 'lg:flex-row-reverse' : ''
      }`}
    >
      {/* Visual Photography Column */}
      <div
        className={`lg:col-span-7 relative ${
          reversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div className="relative h-[320px] sm:h-[420px] w-full overflow-hidden border border-[#E8DDC7]/20 shadow-2xl group">
          <NextImage
            src={facility.image}
            alt={facility.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/80 via-transparent to-transparent opacity-60" />
        </div>

        {facility.secondaryImage && (
          <div className="hidden sm:block absolute -bottom-6 -right-6 w-48 h-36 border-2 border-[#18251e] shadow-2xl overflow-hidden z-10">
            <NextImage
              src={facility.secondaryImage}
              alt={`${facility.name} detail`}
              fill
              className="object-cover"
            />
          </div>
        )}
      </div>

      {/* Content Narrative Column */}
      <div
        className={`lg:col-span-5 space-y-5 ${
          reversed ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-[#B68A52] block font-medium">
          TSAVO INN FACILITY
        </span>

        <h3 className="font-serif text-3xl sm:text-4xl text-[#E8DDC7] font-light leading-tight">
          {facility.name}
        </h3>

        <p className="font-sans text-xs sm:text-sm uppercase tracking-[0.15em] text-[#E8DDC7]/60">
          {facility.tagline}
        </p>

        <p className="font-sans text-sm text-[#E8DDC7]/80 leading-relaxed font-light">
          {facility.description}
        </p>

        {/* Highlight Bullets */}
        <ul className="space-y-2.5 pt-2 border-t border-[#E8DDC7]/10">
          {facility.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2.5 text-xs text-[#E8DDC7]/85 font-light">
              <Check className="w-3.5 h-3.5 text-[#B68A52] flex-shrink-0 mt-0.5" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="pt-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.2em] text-[#B68A52] hover:text-[#E8DDC7] transition-colors border-b border-[#B68A52]/40 pb-1"
          >
            <span>INQUIRE ABOUT THIS FACILITY</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
