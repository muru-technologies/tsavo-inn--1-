import React, { useState, useEffect } from 'react';
import { Menu, X, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavigationProps {
  onOpenBooking: () => void;
  activeSection?: string;
}

export const Navigation: React.FC<NavigationProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'STAY', href: '#stay' },
    { label: 'DINE', href: '#dine' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'GATHER', href: '#gather' },
    { label: 'DISCOVER', href: '#discover' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        id="main-navigation"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out ${
          isScrolled
            ? 'bg-[#101914]/90 backdrop-blur-md py-4 border-b border-[#E8DDC7]/10 shadow-2xl'
            : 'bg-gradient-to-b from-[#101914]/70 via-[#101914]/30 to-transparent py-6 md:py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            id="brand-logo-link"
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            <div className="w-8 h-8 rounded-full border border-[#B68A52]/60 flex items-center justify-center text-[#B68A52] transition-transform duration-700 group-hover:rotate-90">
              <Compass className="w-4 h-4 stroke-[1.25]" />
            </div>
            <div>
              <span className="block font-serif text-xl md:text-2xl font-normal tracking-[0.25em] text-[#E8DDC7] transition-colors group-hover:text-white">
                TSAVO INN
              </span>
              <span className="block font-sans text-[9px] uppercase tracking-[0.3em] text-[#E8DDC7]/60 -mt-0.5">
                Mtito Andei · Kenya
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.label}
                id={`nav-link-${link.label.toLowerCase()}`}
                onClick={() => handleNavClick(link.href)}
                className="font-sans text-xs uppercase tracking-[0.25em] text-[#E8DDC7]/80 hover:text-white transition-all duration-300 relative py-1 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 w-0 h-px bg-[#B68A52] transition-all duration-300 group-hover:w-full group-hover:left-0" />
              </button>
            ))}
          </nav>

          {/* Right Action */}
          <div className="flex items-center gap-4">
            <button
              id="nav-book-button"
              onClick={onOpenBooking}
              className="hidden sm:inline-flex items-center justify-center font-sans text-xs uppercase tracking-[0.25em] text-[#101914] bg-[#E8DDC7] hover:bg-[#B68A52] hover:text-white px-6 py-2.5 transition-all duration-300 border border-[#E8DDC7]"
            >
              BOOK
            </button>

            {/* Mobile Menu Trigger */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-[#E8DDC7] hover:text-white transition-colors focus:outline-none"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-6 h-6 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-fullscreen-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#101914] text-[#E8DDC7] flex flex-col justify-between p-8 md:p-12"
          >
            {/* Top Bar inside Menu */}
            <div className="flex items-center justify-between border-b border-[#E8DDC7]/15 pb-6">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full border border-[#B68A52]/60 flex items-center justify-center text-[#B68A52]">
                  <Compass className="w-3.5 h-3.5 stroke-[1.25]" />
                </div>
                <span className="font-serif text-xl tracking-[0.25em] text-[#E8DDC7]">
                  TSAVO INN
                </span>
              </div>
              <button
                id="close-mobile-menu"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-[#E8DDC7]/70 hover:text-white transition-colors"
                aria-label="Close Menu"
              >
                <X className="w-7 h-7 stroke-[1.5]" />
              </button>
            </div>

            {/* Menu Links with huge elegant typography */}
            <div className="flex flex-col gap-6 my-auto py-8">
              {navLinks.map((link, idx) => (
                <motion.button
                  key={link.label}
                  id={`mobile-nav-${link.label.toLowerCase()}`}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * (idx + 1), duration: 0.4 }}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left font-serif text-3xl md:text-5xl tracking-[0.1em] text-[#E8DDC7]/90 hover:text-[#B68A52] hover:translate-x-3 transition-all duration-300"
                >
                  {link.label}
                </motion.button>
              ))}

              <motion.button
                id="mobile-nav-book-stay"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="text-left font-serif text-3xl md:text-5xl tracking-[0.1em] text-[#B68A52] hover:text-white transition-all duration-300 pt-4"
              >
                BOOK YOUR STAY →
              </motion.button>
            </div>

            {/* Footer inside mobile menu */}
            <div className="border-t border-[#E8DDC7]/15 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-sans tracking-[0.2em] text-[#E8DDC7]/60">
              <span>MTITO ANDEI · TSAVO WEST GATEWAY</span>
              <span>WHERE THE JOURNEY SLOWS DOWN</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
