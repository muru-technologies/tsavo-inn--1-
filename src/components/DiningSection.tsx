import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DINING_HIGHLIGHTS } from '../data/tsavoData';
import { IMAGES } from '../data/imagery';
import { Clock, Utensils, Sparkles } from 'lucide-react';

export const DiningSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const current = DINING_HIGHLIGHTS[activeTab];

  return (
    <section
      id="dine"
      className="relative w-full min-h-screen bg-[#171513] text-[#E8DDC7] py-24 md:py-36 border-t border-[#E8DDC7]/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Chapter Header */}
        <div className="max-w-3xl mb-14 md:mb-20">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-sans text-xs uppercase tracking-[0.35em] text-[#B68A52]">
              CHAPTER 03
            </span>
            <span className="w-12 h-px bg-[#B68A52]/40" />
            <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#E8DDC7]/40">
              THE TABLE · BURNT ORANGE
            </span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl uppercase tracking-[0.1em] text-[#E8DDC7] mb-6">
            THE TABLE
          </h2>

          <p className="font-serif italic text-xl sm:text-2xl md:text-3xl text-[#E8DDC7]/90 font-light">
            “Local ingredients. Thoughtful plates. Unhurried evenings.”
          </p>
        </div>

        {/* Dining Timeframe Switcher Tabs */}
        <div className="flex flex-wrap gap-4 md:gap-8 border-b border-[#E8DDC7]/15 pb-4 mb-12">
          {DINING_HIGHLIGHTS.map((item, idx) => (
            <button
              key={item.id}
              id={`dining-tab-${item.id}`}
              onClick={() => setActiveTab(idx)}
              className={`font-sans text-xs uppercase tracking-[0.25em] pb-3 transition-all relative ${
                activeTab === idx
                  ? 'text-[#B68A52] font-semibold'
                  : 'text-[#E8DDC7]/60 hover:text-white'
              }`}
            >
              {item.title}
              {activeTab === idx && (
                <motion.div
                  layoutId="activeDiningIndicator"
                  className="absolute -bottom-4 left-0 right-0 h-0.5 bg-[#B68A52]"
                />
              )}
            </button>
          ))}
        </div>

        {/* Dynamic Editorial Feature Block */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
          >
            {/* Editorial Content (5 cols) */}
            <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.2em] text-[#B68A52] bg-[#101914] px-3.5 py-1.5 border border-[#B68A52]/30">
                <Clock className="w-3.5 h-3.5" />
                <span>{current.timeframe}</span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl text-[#E8DDC7] font-normal">
                {current.title}
              </h3>

              <p className="font-serif italic text-lg text-[#E8DDC7]/80">
                {current.subtitle}
              </p>

              <p className="font-sans text-sm md:text-base text-[#E8DDC7]/70 leading-relaxed font-light">
                {current.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {current.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-sans tracking-wider text-[#E8DDC7]/70 px-3 py-1 bg-[#101914] border border-[#E8DDC7]/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E8DDC7]/10">
                <p className="text-xs text-[#E8DDC7]/50 font-sans tracking-wide">
                  Private dining, bush breakfasts, and fireside celebrations arranged on request.
                </p>
              </div>
            </div>

            {/* Immersive Photography (7 cols) */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden shadow-2xl">
                <img
                  src={current.image}
                  alt={current.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171513]/70 via-transparent to-transparent opacity-50" />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Atmospheric Secondary Dining Grid: Veranda, Evening & Cellar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 pt-12 border-t border-[#E8DDC7]/10">
          <div className="relative group overflow-hidden aspect-[4/3] bg-[#101914]">
            <img
              src={IMAGES.dining.main}
              alt="Intimate candlelit dining"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter brightness-[0.8] group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101914] via-[#101914]/40 to-transparent p-6 flex flex-col justify-end">
              <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#B68A52] mb-1">
                The Open Hearth
              </span>
              <h4 className="font-serif text-xl text-[#E8DDC7]">Candlelit Veranda</h4>
            </div>
          </div>

          <div className="relative group overflow-hidden aspect-[4/3] bg-[#101914]">
            <img
              src={IMAGES.dining.drinks}
              alt="Craft cocktails and wine"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter brightness-[0.8] group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101914] via-[#101914]/40 to-transparent p-6 flex flex-col justify-end">
              <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#B68A52] mb-1">
                Cellar & Botanicals
              </span>
              <h4 className="font-serif text-xl text-[#E8DDC7]">Savanna Sundowners</h4>
            </div>
          </div>

          <div className="relative group overflow-hidden aspect-[4/3] bg-[#101914]">
            <img
              src={IMAGES.dining.breakfast}
              alt="Highland morning harvests"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter brightness-[0.8] group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101914] via-[#101914]/40 to-transparent p-6 flex flex-col justify-end">
              <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#B68A52] mb-1">
                Dawn Harvest
              </span>
              <h4 className="font-serif text-xl text-[#E8DDC7]">Kenyan Estate Arabica</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
