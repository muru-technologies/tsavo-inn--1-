import React, { useEffect } from 'react';
import { RouterProvider, usePathname } from './lib/router';
import { CurrencyProvider } from './context/CurrencyContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

// Page Views
import { HomePage } from './pages/HomePage';
import { RoomsPage } from './pages/RoomsPage';
import { RoomDetailPage } from './pages/RoomDetailPage';
import { BookingPage } from './pages/BookingPage';
import { ConfirmationPage } from './pages/ConfirmationPage';
import { DiningPage } from './pages/DiningPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const RouteDispatcher: React.FC = () => {
  const pathname = usePathname();

  // Scroll to top and update dynamic SEO title per page
  useEffect(() => {
    window.scrollTo(0, 0);

    if (pathname === '/') {
      document.title = 'Tsavo Inn · Luxury Gateway into Tsavo · Mtito Andei, Kenya';
    } else if (pathname === '/rooms') {
      document.title = 'Sanctuary Rooms & Suites · Tsavo Inn · Mtito Andei';
    } else if (pathname.startsWith('/rooms/')) {
      const roomSlug = pathname.replace('/rooms/', '');
      const formattedSlug = roomSlug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      document.title = `${formattedSlug} · Tsavo Inn · Mtito Andei, Kenya`;
    } else if (pathname === '/booking') {
      document.title = 'Reserve Your Stay · Direct Booking · Tsavo Inn';
    } else if (pathname === '/booking/confirmation') {
      document.title = 'Reservation Confirmed · Tsavo Inn · Mtito Andei';
    } else if (pathname === '/dining') {
      document.title = 'Cafe, Restaurant & Veranda Dining · Tsavo Inn';
    } else if (pathname === '/experiences') {
      document.title = 'Swimming Pool, Conferences & Safari Gateway · Tsavo Inn';
    } else if (pathname === '/about') {
      document.title = 'Our Heritage & Story · Tsavo Inn · Mtito Andei, Kenya';
    } else if (pathname === '/contact') {
      document.title = 'Location, SGR Transfers & Contact · Tsavo Inn';
    } else {
      document.title = 'Tsavo Inn · Mtito Andei, Kenya';
    }
  }, [pathname]);

  const renderRoute = () => {
    if (pathname === '/') {
      return <HomePage />;
    }
    if (pathname === '/rooms') {
      return <RoomsPage />;
    }
    if (pathname.startsWith('/rooms/')) {
      return <RoomDetailPage />;
    }
    if (pathname === '/booking/confirmation') {
      return <ConfirmationPage />;
    }
    if (pathname === '/booking') {
      return <BookingPage />;
    }
    if (pathname === '/dining') {
      return <DiningPage />;
    }
    if (pathname === '/experiences') {
      return <ExperiencesPage />;
    }
    if (pathname === '/about') {
      return <AboutPage />;
    }
    if (pathname === '/contact') {
      return <ContactPage />;
    }
    // Default fallback
    return <HomePage />;
  };

  return (
    <div className="relative min-h-screen bg-[#101914] text-[#E8DDC7] font-sans antialiased selection:bg-[#B68A52] selection:text-[#101914] flex flex-col justify-between">
      {/* Fixed Luxury Navigation Bar */}
      <Header />

      {/* Primary Route Screen */}
      <main id="main-content" className="flex-grow">
        {renderRoute()}
      </main>

      {/* Global Comprehensive Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <RouterProvider>
      <CurrencyProvider>
        <RouteDispatcher />
      </CurrencyProvider>
    </RouterProvider>
  );
}
