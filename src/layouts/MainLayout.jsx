import { useLocation } from 'react-router-dom';
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import NoticeBar from '../components/NoticeBar';
import ChatWidget from '../components/ChatWidget';

import PartnerCarousel from '../components/PartnerCarousel';

/**
 * MainLayout — the default shell for all public-facing pages.
 * Renders Navbar → content → PartnerCarousel → Footer.
 */
export default function MainLayout({ children }) {
  const { pathname } = useLocation();
  return (
    <div className="flex flex-col min-h-screen">
      <NoticeBar />
      <Navbar />
      {/* Gradient এখন পুরো page height জুড়ে (আগে 420px-এ থেমে যেত, নিচে সাদা দেখাতো) */}
      <main key={pathname} className="flex-1 relative irj-page" style={{ background: 'linear-gradient(180deg, #ECFDF5 0%, #F7FEFB 55%, #FFFFFF 100%)' }}>
        {/* Landing hero-র মতো soft gradient mesh — সব page-এর cover */}
        <div aria-hidden className="pointer-events-none absolute top-0 left-0 right-0 h-96 overflow-hidden">
          <div className="absolute -top-32 left-1/4 w-96 h-96 rounded-full opacity-30 blur-3xl" style={{ background: '#A7F3D0' }} />
          <div className="absolute top-10 right-0 w-96 h-96 rounded-full opacity-30 blur-3xl" style={{ background: '#99F6E4' }} />
        </div>
        <div className="relative">
          {children}
        </div>
      </main>
      <PartnerCarousel />
      <Footer />
      <ChatWidget />
    </div>
  );
}
