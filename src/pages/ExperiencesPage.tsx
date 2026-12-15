import React from 'react';
import { HOTEL_INFO } from '../data/hotel';
import { ExperienceCard } from '../components/ExperienceCard';
import { Gallery } from '../components/Gallery';
import { Link } from '../lib/router';
import { Calendar, Phone, Waves, Users, Trees, Train } from 'lucide-react';

export const ExperiencesPage: React.FC = () => {
  return (
    <div className="bg-[#101914] text-[#E8DDC7] min-h-screen pt-24 sm:pt-28 pb-20">
      {/* Header Banner */}
      <section className="py-14 sm:py-20 bg-[#142019] border-b border-[#E8DDC7]/15">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center space-y-3">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#B68A52] font-semibold">
            LEISURE, RECREATION & GATHERINGS
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#E8DDC7] font-light">
            Tsavo Inn Experiences
          </h1>
          <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/70 max-w-xl mx-auto font-light leading-relaxed">
            From leisurely poolside afternoons to corporate strategy summits and morning safari departures into Tsavo West National Park.
          </p>
        </div>
      </section>

      {/* Facilities Cards List */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        {HOTEL_INFO.facilities.map((facility, idx) => (
          <ExperienceCard
            key={facility.id}
            facility={facility}
            reversed={idx % 2 !== 0}
          />
        ))}
      </section>

      {/* Full Editorial Photography Gallery */}
      <section className="py-16 sm:py-24 bg-[#142019] border-t border-b border-[#E8DDC7]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#B68A52] font-semibold">
              COMPLETE PROPERTY ARCHIVE
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#E8DDC7] font-light mt-1">
              The Tsavo Inn Gallery
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/70 mt-2">
              Browse actual garden pathways, restaurant interiors, heritage lounges, the conference hall, and guest rooms.
            </p>
          </div>

          <Gallery />
        </div>
      </section>

      {/* Conference & Group Inquiry Banner */}
      <section className="py-16 max-w-5xl mx-auto px-5 sm:px-8">
        <div className="bg-[#18251e] border border-[#E8DDC7]/20 p-8 sm:p-12 text-center space-y-6 shadow-2xl">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#B68A52] font-semibold">
            CORPORATE RETREATS & GROUP RESERVATIONS
          </span>
          <h3 className="font-serif text-3xl sm:text-4xl text-[#E8DDC7] font-light max-w-xl mx-auto">
            Host Your Meeting, Workshop or Family Gathering in Mtito Andei
          </h3>
          <p className="font-sans text-xs sm:text-sm text-[#E8DDC7]/70 max-w-lg mx-auto font-light leading-relaxed">
            Our team coordinates tailored delegate packages including conference hall hire, multimedia projectors, Wi-Fi, morning and afternoon tea with bites, and buffet lunches.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/contact?type=conference"
              className="px-8 py-3.5 bg-[#E8DDC7] hover:bg-[#B68A52] text-[#101914] hover:text-white font-sans text-xs uppercase tracking-[0.25em] font-semibold transition-all border border-[#E8DDC7]"
            >
              REQUEST CONFERENCE PROPOSAL
            </Link>

            <a
              href={`tel:${HOTEL_INFO.contact.phone}`}
              className="px-6 py-3.5 border border-[#E8DDC7]/30 hover:border-[#B68A52] text-[#E8DDC7] font-sans text-xs uppercase tracking-[0.2em] font-medium transition-colors"
            >
              CALL EVENTS TEAM
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
