import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Phone, Mail, MapPin, ArrowRight, Calendar } from 'lucide-react';
import { Link, usePathname } from '../lib/router';
import { HOTEL_INFO } from '../data/hotel';
import { NextImage } from './NextImage';
import { CurrencyToggle } from './CurrencyToggle';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();

  const navLinks = [
    { name: 'ROOMS & SUITES', href: '/rooms', subtitle: 'Sanctuary accommodations' },
    { name: 'DINING', href: '/dining', subtitle: 'Veranda cafe & restaurant' },
    { name: 'EXPERIENCES', href: '/experiences', subtitle: 'Pool, conferences & safaris' },
    { name: 'ABOUT US', href: '/about', subtitle: 'Our history & hospitality' },
    { name: 'CONTACT', href: '/contact', subtitle: 'Mtito Andei location' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-[#101914] text-[#E8DDC7] flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
        >
          {/* Top Bar with Logo and Close */}
          <div className="flex items-center justify-between border-b border-[#E8DDC7]/15 pb-5">
            <Link href="/" onClick={onClose} className="flex items-center gap-3">
              <div className="w-10 h-10 relative">
                <NextImage
                  src={HOTEL_INFO.logo}
                  fallbackSrc={HOTEL_INFO.logoFallback}
                  alt="Tsavo Inn Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <span className="font-serif text-lg tracking-[0.2em] font-semibold text-[#E8DDC7] block uppercase">
                  TSAVO INN
                </span>
                <span className="font-sans text-[9px] uppercase tracking-[0.25em] text-[#B68A52] block">
                  MTITO ANDEI · KENYA
                </span>
              </div>
            </Link>

            <button
              id="mobile-menu-close"
              onClick={onClose}
              className="w-11 h-11 rounded-full border border-[#E8DDC7]/20 flex items-center justify-center text-[#E8DDC7] hover:text-white hover:border-[#B68A52] transition-colors"
              aria-label="Close menu"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          {/* Residency Selector in Mobile Menu */}
          <div className="py-4 border-b border-[#E8DDC7]/10 flex items-center justify-between">
            <span className="text-[11px] font-sans uppercase tracking-wider text-[#E8DDC7]/60">
              Pricing Residency:
            </span>
            <CurrencyToggle />
          </div>

          {/* Navigation Links */}
          <div className="py-6 space-y-3 my-auto">
            {navLinks.map((item, idx) => {
              const active = pathname === item.href;
              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`group block py-2 border-b border-[#E8DDC7]/10 transition-colors ${
                      active ? 'text-[#B68A52]' : 'text-[#E8DDC7] hover:text-[#B68A52]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-2xl sm:text-3xl tracking-[0.1em] uppercase font-light">
                        {item.name}
                      </span>
                      <ArrowRight className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </div>
                    <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#E8DDC7]/40 block mt-0.5">
                      {item.subtitle}
                    </span>
                  </Link>
                </motion.div>
              );
            })}

            {/* Mobile Book Now Action */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.35 }}
              className="pt-6"
            >
              <Link
                href="/booking"
                onClick={onClose}
                className="w-full flex items-center justify-center gap-3 py-4 text-xs font-sans uppercase tracking-[0.3em] font-semibold bg-[#E8DDC7] hover:bg-[#B68A52] text-[#101914] hover:text-white transition-all shadow-xl border border-[#E8DDC7]"
              >
                <Calendar className="w-4 h-4" />
                <span>BOOK YOUR STAY</span>
              </Link>
            </motion.div>
          </div>

          {/* Bottom Verified Contact Details */}
          <div className="border-t border-[#E8DDC7]/15 pt-6 space-y-2 text-xs font-sans text-[#E8DDC7]/70">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#B68A52]" />
              <a href={`tel:${HOTEL_INFO.contact.phone}`} className="hover:text-white transition-colors">
                {HOTEL_INFO.contact.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#B68A52]" />
              <a href={`mailto:${HOTEL_INFO.contact.email}`} className="hover:text-white transition-colors">
                {HOTEL_INFO.contact.email}
              </a>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[#E8DDC7]/50 pt-1">
              <MapPin className="w-3.5 h-3.5 text-[#B68A52]" />
              <span>Nairobi–Mombasa Highway, Mtito Andei, Kenya</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
