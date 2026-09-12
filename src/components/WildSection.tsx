import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WILD_EXPERIENCES } from '../data/tsavoData';
import { WildExperience } from '../types';
import { ArrowRight, Compass, MapPin, Eye } from 'lucide-react';

interface WildSectionProps {
  onSelectExperience: (experience: WildExperience) => void;
}

export const WildSection: React.FC<WildSectionProps> = ({ onSelectExperience }) => {
  const [selectedExp, setSelectedExp] = useState<WildExperience>(WILD_EXPERIENCES[0]);

  return (
    <section
      id="discover"
      className="relative w-full min-h-screen bg-[#101914] text-[#E8DDC7] py-24 md:py-36 border-t border-[#E8DDC7]/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Chapter Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 md:mb-20 gap-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="font-sans text-xs uppercase tracking-[0.35em] text-[#B68A52]">
                CHAPTER 05
              </span>
              <span className="w-12 h-px bg-[#B68A52]/40" />
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#E8DDC7]/40">
                THE WILD · NEAR BLACK & OCHRE
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl uppercase tracking-[0.08em] leading-none text-[#E8DDC7]">
              THE WILD IS WAITING.
            </h2>
          </div>

          <div className="max-w-md">
            <p className="font-sans text-sm md:text-base text-[#E8DDC7]/75 font-light leading-relaxed">
              Mtito Andei is the storied eastern gateway into Tsavo West. Just minutes past our threshold lies one of the largest protected wilderness frontiers on earth—where volcanic hills tumble into crystal springs and red-dusted giants walk undisturbed.
            </p>
          </div>
        </div>

        {/* Selected Excursion Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-16">
          {/* Main Large Visual Stage (8 cols) */}
          <div className="lg:col-span-8 relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-[#171513] group">
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedExp.id}
                src={selectedExp.image}
                alt={selectedExp.title}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
                className="w-full h-full object-cover object-center filter brightness-[0.85] contrast-[1.05]"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-[#101914] via-[#101914]/20 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#B68A52] block mb-1">
                  {selectedExp.duration}
                </span>
                <h3 className="font-serif text-2xl sm:text-4xl text-[#E8DDC7]">
                  {selectedExp.title}
                </h3>
              </div>

              <button
                id={`discover-experience-${selectedExp.id}`}
                onClick={() => onSelectExperience(selectedExp)}
                className="self-start sm:self-auto font-sans text-xs uppercase tracking-[0.25em] bg-[#B68A52] hover:bg-[#8C4320] text-white px-5 py-3 transition-colors flex items-center gap-2 border border-[#B68A52]"
              >
                <span>DISCOVER TSAVO</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive Navigation List (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#E8DDC7]/40 block mb-3">
                Select Wilderness Expedition
              </span>
              {WILD_EXPERIENCES.map((exp, idx) => {
                const isActive = exp.id === selectedExp.id;
                return (
                  <button
                    key={exp.id}
                    id={`wild-exp-tab-${exp.id}`}
                    onClick={() => setSelectedExp(exp)}
                    className={`w-full text-left p-4 md:p-5 transition-all duration-300 border ${
                      isActive
                        ? 'bg-[#18251e] border-[#B68A52] text-[#E8DDC7]'
                        : 'bg-transparent border-[#E8DDC7]/10 hover:border-[#E8DDC7]/30 text-[#E8DDC7]/60 hover:text-[#E8DDC7]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-serif text-xs text-[#B68A52]">
                        0{idx + 1}
                      </span>
                      <span className="text-[10px] font-sans uppercase tracking-wider text-[#E8DDC7]/40">
                        {exp.duration.split('·')[0]}
                      </span>
                    </div>
                    <h4 className="font-serif text-lg text-[#E8DDC7] font-normal mb-1">
                      {exp.title}
                    </h4>
                    <p className="font-sans text-xs text-[#E8DDC7]/60 line-clamp-2">
                      {exp.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="p-4 bg-[#18251e]/50 border border-[#E8DDC7]/10 text-xs font-sans text-[#E8DDC7]/60">
              <span className="text-[#B68A52] font-medium block mb-1">
                KWS Gate Proximity
              </span>
              Tsavo Inn provides convenient morning departure access to Tsavo West National Park (Mtito Andei Gate).
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
