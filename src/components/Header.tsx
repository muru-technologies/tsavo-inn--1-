import React, { useState, useEffect } from 'react';
import { Menu, Calendar, Phone } from 'lucide-react';
import { Link, usePathname } from '../lib/router';
import { HOTEL_INFO } from '../data/hotel';
import { MobileMenu } from './MobileMenu';
import { CurrencyToggle } from './CurrencyToggle';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { name: 'ROOMS', href: '/rooms' },
    { name: 'DINING', href: '/dining' },
    { name: 'EXPERIENCES', href: '/experiences' },
    { name: 'ABOUT', href: '/about' },
    { name: 'CONTACT', href: '/contact' },
  ];

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#101914]/95 backdrop-blur-md py-3.5 border-b border-[#E8DDC7]/15 shadow-xl'
            : 'bg-gradient-to-b from-[#101914]/80 via-[#101914]/40 to-transparent py-5 sm:py-7'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">

          {/* TSAVO INN BRAND - NO LOGO IMAGE */}
          <Link
            href="/"
            className="flex flex-col group flex-shrink-0"
          >
            <span
              className="
                font-serif
                text-xl
                sm:text-2xl
                lg:text-3xl
                font-bold
                tracking-[0.18em]
                uppercase
                text-[#E8DDC7]
                group-hover:text-white
                transition-colors
                leading-none
              "
            >
              TSAVO INN
            </span>

            <span
              className="
                font-sans
                text-[7px]
                sm:text-[8px]
                lg:text-[9px]
                uppercase
                tracking-[0.3em]
                text-[#B68A52]
                font-medium
                mt-2
              "
            >
              MTITO ANDEI · KENYA
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            {navLinks.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`
                    font-sans
                    text-xs
                    uppercase
                    tracking-[0.22em]
                    transition-all
                    duration-300
                    relative
                    py-1.5
                    ${
                      active
                        ? 'text-[#B68A52] font-semibold'
                        : 'text-[#E8DDC7]/80 hover:text-white'
                    }
                  `}
                >
                  <span>{link.name}</span>

                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#B68A52]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden lg:flex items-center gap-5">

            {/* Currency */}
            <CurrencyToggle compact />

            {/* Phone */}
            <a
              href={`tel:${HOTEL_INFO.contact.phone}`}
              className="
                flex
                items-center
                gap-2
                text-xs
                font-sans
                text-[#E8DDC7]/70
                hover:text-white
                transition-colors
              "
              title="Call Tsavo Inn Front Desk"
            >
              <Phone className="w-3.5 h-3.5 text-[#B68A52]" />

              <span className="tracking-wider">
                {HOTEL_INFO.contact.phoneDisplay}
              </span>
            </a>

            {/* BOOK NOW */}
            <Link
              id="header-book-now"
              href="/booking"
              className="
                group
                inline-flex
                items-center
                gap-2
                px-6
                py-2.5
                text-xs
                font-sans
                uppercase
                tracking-[0.25em]
                font-medium
                text-[#101914]
                bg-[#E8DDC7]
                hover:bg-[#B68A52]
                hover:text-white
                transition-all
                duration-300
                border
                border-[#E8DDC7]
              "
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>BOOK NOW</span>
            </Link>
          </div>

          {/* MOBILE CONTROLS */}
          <div className="flex items-center gap-2.5 lg:hidden">

            {/* Currency */}
            <CurrencyToggle compact />

            {/* BOOK */}
            <Link
              href="/booking"
              id="mobile-header-book-btn"
              className="
                px-3
                py-1.5
                text-[10px]
                font-sans
                uppercase
                tracking-[0.15em]
                font-medium
                text-[#101914]
                bg-[#E8DDC7]
                hover:bg-[#B68A52]
                hover:text-white
                transition-colors
                border
                border-[#E8DDC7]
              "
            >
              BOOK
            </Link>

            {/* HAMBURGER */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(true)}
              className="
                w-9
                h-9
                border
                border-[#E8DDC7]/20
                flex
                items-center
                justify-center
                text-[#E8DDC7]
                hover:text-white
                hover:border-[#B68A52]
                transition-colors
              "
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-4 h-4 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
};