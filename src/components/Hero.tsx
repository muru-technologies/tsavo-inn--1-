import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Compass, ShieldCheck, Pause, Play } from 'lucide-react';
import { Link } from '../lib/router';
import { HOTEL_INFO } from '../data/hotel';

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [allowMotion, setAllowMotion] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => {
      setAllowMotion(!preference.matches);
      if (preference.matches) {
        setPlaying(false);
        setHasPlayed(false);
      }
    };
    syncPreference();
    preference.addEventListener('change', syncPreference);
    return () => preference.removeEventListener('change', syncPreference);
  }, []);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  };

  return (
    <section className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center overflow-hidden bg-[#101914] text-[#E8DDC7]">
      {/* Homepage-only background video with an image fallback */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <img
          src="/images/property/heritage-sign.webp"
          alt=""
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.62] contrast-[1.08]"
        />
        {allowMotion && !failed && (
          <video
            ref={videoRef}
            src="/videos/homepage-hero.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onPlaying={() => { setPlaying(true); setHasPlayed(true); }}
            onPause={() => setPlaying(false)}
            onError={() => { setFailed(true); setPlaying(false); setHasPlayed(false); }}
            className={`absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.62] contrast-[1.08] transition-opacity duration-500 ${hasPlayed ? 'opacity-100' : 'opacity-0'}`}
          />
        )}

        {/* Sophisticated Dark Gradient & Vignette Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#101914] via-[#101914]/40 to-[#101914]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(16,25,20,0.8)_100%)]" />
      </div>

      {allowMotion && !failed && (
        <button
          type="button"
          onClick={toggleVideo}
          aria-label={playing ? 'Pause background video' : 'Play background video'}
          title={playing ? 'Pause background video' : 'Play background video'}
          className="absolute z-20 bottom-5 right-5 sm:bottom-8 sm:right-8 w-10 h-10 flex items-center justify-center border border-[#E8DDC7]/40 bg-[#101914]/70 text-[#E8DDC7] hover:bg-[#18251e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68A52]"
        >
          {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
      )}

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24 pb-16 flex flex-col items-center">
        {/* Geographic Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 border border-[#B68A52]/40 bg-[#101914]/60 backdrop-blur-md mb-6 sm:mb-8"
        >
          <Compass className="w-3.5 h-3.5 text-[#B68A52]" />
          <span className="font-sans text-[10px] sm:text-xs uppercase tracking-[0.35em] text-[#E8DDC7] font-medium">
            MTITO ANDEI · KENYA
          </span>
        </motion.div>

        {/* Grand Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="font-serif text-5xl sm:text-7xl md:text-8xl tracking-[0.15em] uppercase font-light text-[#E8DDC7] mb-4 drop-shadow-lg"
        >
          TSAVO INN
        </motion.h1>

        {/* Poetic Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="space-y-3 max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <p className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-[#B68A52] font-light">
            THE GATEWAY TO THE WILD
          </p>
          <p className="font-sans text-xs sm:text-sm uppercase tracking-[0.25em] text-[#E8DDC7]/80 font-light max-w-xl mx-auto">
            Where the journey slows down between Nairobi and Mombasa · Historic sanctuary for rest & discovery
          </p>
        </motion.div>

        {/* Primary Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          <Link
            id="hero-book-stay"
            href="/booking"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-4 text-xs font-sans uppercase tracking-[0.3em] font-semibold text-[#101914] bg-[#E8DDC7] hover:bg-[#B68A52] hover:text-white transition-all duration-300 shadow-2xl border border-[#E8DDC7]"
          >
            <span>BOOK YOUR STAY</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <Link
            id="hero-explore-rooms"
            href="/rooms"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 sm:px-10 py-4 text-xs font-sans uppercase tracking-[0.3em] font-medium text-[#E8DDC7] bg-[#101914]/70 hover:bg-[#18251e] hover:border-[#B68A52] border border-[#E8DDC7]/30 backdrop-blur-md transition-all duration-300"
          >
            <span>EXPLORE ROOMS</span>
          </Link>
        </motion.div>

        {/* Subtle trust badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-12 sm:mt-16 flex items-center gap-2 text-[11px] font-sans text-[#E8DDC7]/60 tracking-wider"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-[#B68A52]" />
          <span>Direct Hotel Reservation · Instant Confirmation · Best Rate Verified</span>
        </motion.div>
      </div>
    </section>
  );
};
