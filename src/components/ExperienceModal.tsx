import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Clock, Compass, Check, ArrowRight } from 'lucide-react';
import { WildExperience } from '../types';

interface ExperienceModalProps {
  experience: WildExperience | null;
  onClose: () => void;
  onOpenBooking: () => void;
}

export const ExperienceModal: React.FC<ExperienceModalProps> = ({
  experience,
  onClose,
  onOpenBooking,
}) => {
  if (!experience) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#101914]/90 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.35 }}
          className="relative w-full max-w-3xl bg-[#171513] border border-[#B68A52]/40 shadow-2xl overflow-hidden text-[#E8DDC7] my-8"
        >
          <button
            id="close-experience-modal"
            onClick={onClose}
            className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-[#101914]/80 border border-[#E8DDC7]/20 flex items-center justify-center text-[#E8DDC7] hover:text-white hover:border-[#B68A52] transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top Visual */}
          <div className="relative aspect-[16/9] w-full bg-[#101914]">
            <img
              src={experience.image}
              alt={experience.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter brightness-[0.85]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171513] via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 md:bottom-8 md:left-10">
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-[#B68A52] block mb-1">
                Tsavo West Safari Discovery
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#E8DDC7]">
                {experience.title}
              </h2>
            </div>
          </div>

          <div className="p-6 md:p-10 space-y-6">
            <div className="flex items-center gap-6 text-xs font-sans border-b border-[#E8DDC7]/15 pb-4">
              <div className="flex items-center gap-2 text-[#B68A52]">
                <Clock className="w-4 h-4" />
                <span>{experience.duration}</span>
              </div>
              <div className="flex items-center gap-2 text-[#E8DDC7]/70">
                <MapPin className="w-4 h-4 text-[#B68A52]" />
                <span>Mtito Andei Gateway</span>
              </div>
            </div>

            <div>
              <h4 className="font-serif italic text-lg text-[#E8DDC7] mb-2">
                {experience.subtitle}
              </h4>
              <p className="font-sans text-sm text-[#E8DDC7]/75 leading-relaxed font-light">
                {experience.description}
              </p>
            </div>

            {/* Highlights List */}
            <div className="space-y-3 p-5 bg-[#101914] border border-[#E8DDC7]/10">
              <span className="text-[10px] uppercase font-sans tracking-widest text-[#B68A52] block mb-1">
                Key Safari Highlights
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {experience.highlights.map((hl, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-[#E8DDC7]/80 font-sans">
                    <Check className="w-3.5 h-3.5 text-[#B68A52] shrink-0" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-xs text-[#E8DDC7]/50 font-sans leading-relaxed">
              Safari game drive vehicles and authorized Kenya Wildlife Service (KWS) park guides can be coordinated through the Tsavo Inn hospitality desk for staying guests.
            </div>

            <div className="pt-4 border-t border-[#E8DDC7]/15 flex items-center justify-between">
              <button
                onClick={onClose}
                className="font-sans text-xs uppercase tracking-widest text-[#E8DDC7]/60 hover:text-white"
              >
                Close
              </button>

              <button
                onClick={() => {
                  onClose();
                  onOpenBooking();
                }}
                className="font-sans text-xs uppercase tracking-[0.25em] bg-[#E8DDC7] hover:bg-[#B68A52] text-[#101914] hover:text-white px-7 py-3.5 transition-all duration-300 font-medium inline-flex items-center gap-2 border border-[#E8DDC7]"
              >
                <span>BOOK STAY WITH SAFARI ACCESS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
