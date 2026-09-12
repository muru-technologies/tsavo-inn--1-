import React from 'react';
import { motion } from 'motion/react';
import { IMAGES } from '../data/imagery';
import { Droplets, Sparkles, Wind } from 'lucide-react';

export const PoolSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="relative w-full min-h-screen bg-[#101914] text-[#E8DDC7] py-24 md:py-36 border-t border-[#E8DDC7]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Chapter Header */}
        <div className="max-w-3xl mb-12 md:mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-sans text-xs uppercase tracking-[0.35em] text-[#B68A52]">
              CHAPTER 04
            </span>
            <span className="w-12 h-px bg-[#B68A52]/40" />
            <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#E8DDC7]/40">
              THE WATER · REFLECTIVE INDIGO
            </span>
          </div>

          <h2 className="font-serif text-5xl sm:text-7xl md:text-8xl uppercase tracking-[0.1em] text-[#E8DDC7] leading-none mb-6">
            SLOW DOWN.
          </h2>

          <p className="font-sans text-sm md:text-base text-[#E8DDC7]/75 font-light tracking-wide max-w-xl">
            A quiet sanctuary carved into the volcanic landscape. Cool waters mirroring the shifting skies of Mtito Andei, framed by ancient shade trees and the gentle whisper of savanna breezes.
          </p>
        </div>

        {/* 3 Core Pillars: POOL · LEISURE · RELAXATION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 border-b border-[#E8DDC7]/15 pb-8">
          <div className="flex items-start gap-4">
            <span className="font-serif text-xl text-[#B68A52]">01</span>
            <div>
              <h3 className="font-serif text-2xl uppercase tracking-wider text-[#E8DDC7] mb-1">
                POOL
              </h3>
              <p className="font-sans text-xs text-[#E8DDC7]/60 leading-relaxed">
                A dark slate lap pool designed to reflect the vast horizon and absorb the warmth of equatorial sun.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <span className="font-serif text-xl text-[#B68A52]">02</span>
            <div>
              <h3 className="font-serif text-2xl uppercase tracking-wider text-[#E8DDC7] mb-1">
                LEISURE
              </h3>
              <p className="font-sans text-xs text-[#E8DDC7]/60 leading-relaxed">
                Sunken daybeds and shaded timber pergolas where long afternoons drift uncounted with a good book.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <span className="font-serif text-xl text-[#B68A52]">03</span>
            <div>
              <h3 className="font-serif text-2xl uppercase tracking-wider text-[#E8DDC7] mb-1">
                RELAXATION
              </h3>
              <p className="font-sans text-xs text-[#E8DDC7]/60 leading-relaxed">
                Cool infused towels, artisanal chilled botanicals, and birdsong filtering through the canopy.
              </p>
            </div>
          </div>
        </div>

        {/* Cinematic Hero Pool Visual with Gentle Ripple & Reflection Framing */}
        <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] overflow-hidden group">
          <motion.div
            initial={{ scale: 1.04 }}
            whileInView={{ scale: 1.0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: 'easeOut' }}
            className="w-full h-full"
          >
            <img
              src={IMAGES.pool.hero}
              alt="Minimalist dark slate pool at Tsavo Inn reflecting twilight colors"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.05]"
            />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-[#101914] via-transparent to-transparent opacity-60" />

          <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 max-w-lg">
            <span className="block font-sans text-[10px] uppercase tracking-[0.3em] text-[#B68A52] mb-1">
              Sanctuary for the Senses
            </span>
            <p className="font-serif italic text-xl md:text-2xl text-[#E8DDC7]">
              Where time expands under the Kenyan sky
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
