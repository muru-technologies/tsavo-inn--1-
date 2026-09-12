import React, { useState, useEffect } from 'react';
import { JOURNEY_CHAPTERS } from '../data/tsavoData';
import { JourneyStage } from '../types';
import { Compass, SunMedium, Moon, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TsavoSunIndicatorProps {
  currentStage: JourneyStage;
  onSelectStage: (stageId: JourneyStage) => void;
}

export const TsavoSunIndicator: React.FC<TsavoSunIndicatorProps> = ({
  currentStage,
  onSelectStage,
}) => {
  const [expanded, setExpanded] = useState(false);
  const activeChapter = JOURNEY_CHAPTERS.find((c) => c.id === currentStage) || JOURNEY_CHAPTERS[0];

  // Rotation angle corresponding to sun cycle
  const stageAngles: Record<JourneyStage, number> = {
    ARRIVAL: 45,
    STAY: 110,
    TASTE: 180,
    UNWIND: 225,
    DISCOVER: 270,
    GATHER: 315,
    ESCAPE: 360,
  };

  const rotation = stageAngles[currentStage] || 45;

  return (
    <div
      id="tsavo-sun-container"
      className="fixed bottom-6 right-6 z-30 flex flex-col items-end pointer-events-auto"
    >
      <AnimatePresence>
        {expanded && (
          <motion.div
            id="tsavo-sun-expanded-panel"
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 15 }}
            transition={{ duration: 0.25 }}
            className="mb-3 p-5 rounded-2xl bg-[#101914]/95 backdrop-blur-xl border border-[#B68A52]/30 shadow-2xl text-[#E8DDC7] w-72 md:w-80"
          >
            <div className="flex items-center justify-between border-b border-[#E8DDC7]/10 pb-3 mb-3">
              <div className="flex items-center gap-2">
                <SunMedium className="w-4 h-4 text-[#B68A52]" />
                <span className="font-serif text-sm tracking-[0.2em] text-[#E8DDC7] uppercase">
                  The Tsavo Sun
                </span>
              </div>
              <span className="text-[10px] tracking-widest text-[#B68A52] uppercase font-sans">
                Journey Path
              </span>
            </div>

            <p className="text-xs text-[#E8DDC7]/70 mb-4 font-sans leading-relaxed">
              {activeChapter.theme.atmosphere}
            </p>

            <div className="space-y-1">
              {JOURNEY_CHAPTERS.map((ch) => {
                const isActive = ch.id === currentStage;
                return (
                  <button
                    key={ch.id}
                    onClick={() => {
                      onSelectStage(ch.id);
                      setExpanded(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded transition-all text-left group ${
                      isActive
                        ? 'bg-[#B68A52]/20 text-white font-medium'
                        : 'text-[#E8DDC7]/70 hover:bg-[#E8DDC7]/5 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-2 h-2 rounded-full transition-transform group-hover:scale-125"
                        style={{ backgroundColor: ch.theme.accentColor }}
                      />
                      <span className="font-serif tracking-wider">{ch.name}</span>
                    </div>
                    <span className="text-[10px] tracking-widest text-[#E8DDC7]/40 uppercase font-sans">
                      {ch.theme.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Button: Subtle celestial sun compass */}
      <button
        id="tsavo-sun-trigger"
        onClick={() => setExpanded(!expanded)}
        className="group relative flex items-center gap-3 bg-[#101914]/80 hover:bg-[#101914] backdrop-blur-md px-3.5 py-2.5 rounded-full border border-[#B68A52]/40 hover:border-[#B68A52] shadow-xl transition-all duration-300"
        aria-label="Toggle Tsavo Sun Journey tracker"
      >
        <div className="relative w-8 h-8 flex items-center justify-center">
          {/* Subtle Outer Orbit Ring */}
          <motion.div
            animate={{ rotate: rotation }}
            transition={{ type: 'spring', stiffness: 90, damping: 20 }}
            className="absolute inset-0 rounded-full border border-dashed border-[#B68A52]/50"
          >
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#B68A52] shadow-[0_0_8px_#B68A52]" />
          </motion.div>

          {/* Center Sun Core */}
          <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-[#6B3E25] via-[#B68A52] to-[#E8DDC7] shadow-inner" />
        </div>

        <div className="hidden sm:flex flex-col text-left pr-1">
          <span className="text-[9px] uppercase tracking-[0.25em] text-[#B68A52] font-sans">
            THE TSAVO SUN
          </span>
          <span className="text-xs font-serif text-[#E8DDC7] tracking-wider -mt-0.5">
            {activeChapter.theme.sunPhase}
          </span>
        </div>
      </button>
    </div>
  );
};
