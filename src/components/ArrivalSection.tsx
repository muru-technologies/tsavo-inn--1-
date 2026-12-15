import React from 'react';
import { motion } from 'motion/react';
import { IMAGES } from '../data/imagery';

export const ArrivalSection: React.FC = () => {
  return (
    <section
      id="arrival"
      className="relative w-full min-h-screen flex flex-col justify-center bg-[#101914] text-[#E8DDC7] py-28 md:py-36 overflow-hidden"
    >
      {/* Editorial Chapter Marker */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full mb-12 md:mb-16">
        <div className="flex items-center gap-4">
          <span className="font-sans text-xs uppercase tracking-[0.35em] text-[#B68A52]">
            CHAPTER 01
          </span>
          <span className="w-12 h-px bg-[#B68A52]/40" />
          <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#E8DDC7]/40">
            ARRIVAL · WARM SAND
          </span>
        </div>
      </div>

      {/* Main Narrative Block: Minimalist, Bold & Generous Whitespace */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 w-full mb-16 md:mb-24">
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-[0.1em] uppercase text-[#E8DDC7] mb-8 md:mb-12">
          THE ARRIVAL
        </h2>
        <blockquote className="font-serif italic text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-[#E8DDC7]/90 leading-[1.25] max-w-4xl font-light border-l-2 border-[#B68A52]/50 pl-6 sm:pl-10 my-8">
          “Between Nairobi and Mombasa, where the road meets the wild, there is a place to pause.”
        </blockquote>
        <p className="font-sans text-sm md:text-base text-[#E8DDC7]/70 max-w-2xl leading-relaxed tracking-wide mt-8 font-light pl-6 sm:pl-10">
          Set at the threshold of Mtito Andei, Tsavo Inn stands as an unhurried sanctuary. Here, the hum of the highway dissolves into the call of equatorial birds, the scent of Frenchpan blossoms, and the red horizons of Kenya’s legendary wilderness.
        </p>
      </div>

      {/* Full-width Immersive Visual with Slow Scaling Mask */}
      <div className="relative w-full h-[55vh] md:h-[75vh] max-h-[820px] overflow-hidden">
        <motion.div
          initial={{ scale: 1.05 }}
          whileInView={{ scale: 1.0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
          className="w-full h-full"
        >
          <img
            src={IMAGES.wildLandscape}
            alt="The wild landscape of Tsavo welcoming the traveler at arrival"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center filter brightness-[0.8] contrast-[1.08]"
          />
        </motion.div>

        {/* Cinematic Vignette Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#101914] via-transparent to-[#101914]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101914]/40 via-transparent to-[#101914]/40" />

        {/* Inset Subtitle Overlay */}
        <div className="absolute bottom-8 left-6 md:left-12 max-w-md">
          <span className="block font-sans text-[10px] uppercase tracking-[0.3em] text-[#B68A52] mb-1">
            2°41'28.0"S 38°09'55.0"E
          </span>
          <p className="font-serif italic text-lg md:text-xl text-[#E8DDC7]">
            The historical crossroads of Mtito Andei
          </p>
        </div>
      </div>
    </section>
  );
};
