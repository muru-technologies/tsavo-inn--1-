import React from 'react';
import { GATHERING_SPACES } from '../data/tsavoData';
import { ArrowRight, Check, Users } from 'lucide-react';

interface GatheringSectionProps {
  onOpenEventModal: () => void;
}

export const GatheringSection: React.FC<GatheringSectionProps> = ({ onOpenEventModal }) => {
  return (
    <section
      id="gather"
      className="relative w-full min-h-screen bg-[#171513] text-[#E8DDC7] py-24 md:py-36 border-t border-[#E8DDC7]/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Chapter Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 md:mb-20 gap-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="font-sans text-xs uppercase tracking-[0.35em] text-[#B68A52]">
                CHAPTER 06
              </span>
              <span className="w-12 h-px bg-[#B68A52]/40" />
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#E8DDC7]/40">
                THE GATHERING · SAVANNA OCHRE
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl uppercase tracking-[0.08em] leading-none text-[#E8DDC7]">
              COME TOGETHER.
            </h2>
          </div>

          <div className="max-w-md space-y-4">
            <p className="font-sans text-sm md:text-base text-[#E8DDC7]/75 font-light leading-relaxed">
              Between Nairobi and Mombasa, Tsavo Inn provides a neutral ground where corporate leadership teams, conservation forums, and milestone family celebrations find uninterrupted focus and genuine hospitality.
            </p>
            <button
              id="plan-event-cta-main"
              onClick={onOpenEventModal}
              className="font-sans text-xs uppercase tracking-[0.25em] bg-[#E8DDC7] hover:bg-[#B68A52] text-[#101914] hover:text-white px-7 py-3.5 transition-all duration-300 inline-flex items-center gap-2 border border-[#E8DDC7]"
            >
              <span>PLAN YOUR EVENT</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Gathering Spaces Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {GATHERING_SPACES.map((space, idx) => (
            <div
              key={space.id}
              className="bg-[#101914] border border-[#E8DDC7]/10 flex flex-col group overflow-hidden"
            >
              {/* Space Photo */}
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={space.image}
                  alt={space.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.85]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101914] via-transparent to-transparent opacity-70" />
                <div className="absolute top-4 left-4 font-serif text-sm text-[#B68A52] bg-[#101914]/80 px-3 py-1">
                  0{idx + 1}
                </div>
              </div>

              {/* Space Information */}
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl text-[#E8DDC7] mb-2">
                    {space.name}
                  </h3>
                  <p className="font-serif italic text-sm text-[#B68A52] mb-4">
                    {space.setting}
                  </p>
                  <p className="font-sans text-xs md:text-sm text-[#E8DDC7]/70 leading-relaxed font-light">
                    {space.description}
                  </p>
                </div>

                <div className="border-t border-[#E8DDC7]/10 pt-4 space-y-2">
                  <span className="text-[10px] uppercase font-sans tracking-widest text-[#E8DDC7]/40 block mb-2">
                    Specifications & Equipment
                  </span>
                  {space.features.map((feat, fIdx) => (
                    <div
                      key={fIdx}
                      className="flex items-start gap-2.5 text-xs text-[#E8DDC7]/75 font-sans"
                    >
                      <Check className="w-3.5 h-3.5 text-[#B68A52] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    id={`inquire-space-${space.id}`}
                    onClick={onOpenEventModal}
                    className="font-sans text-xs uppercase tracking-[0.2em] text-[#E8DDC7] hover:text-[#B68A52] inline-flex items-center gap-2 group transition-colors"
                  >
                    <span>Request Proposal for {space.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
