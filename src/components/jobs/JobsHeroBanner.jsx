import React from 'react';
import { FaSearch } from 'react-icons/fa';

export default function JobsHeroBanner({ lang }) {
  const tt = (bn, bl, en) => lang === 'bn' ? bn : lang === 'bl' ? bl : en;

  return (
    <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #115E59 0%, #0F766E 45%, #10B981 100%)' }}>
      {/* lime glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)' }} />

      <div className="relative max-w-6xl mx-auto px-5 py-12 md:py-14">
        <p className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-extrabold uppercase tracking-wide mb-4"
          style={{ background: 'rgba(16,185,129,0.15)', color: '#10B981', border: '1px solid rgba(16,185,129,0.25)' }}>
          <FaSearch className="text-xs" /> {tt('সকল চাকরি', 'Sob Chakri', 'All Jobs')}
        </p>
        <h1 className="text-3xl md:text-4xl font-extrabold leading-tight text-white">
          {tt('আপনার পছন্দের ইসলামিক চাকরি খুঁজুন', 'Apnar Islamic Chakri Khujun', 'Find Your Islamic Career')}
        </h1>
        <p className="mt-3 text-base max-w-2xl" style={{ color: 'rgba(255,255,255,0.7)' }}>
          {tt(
            'ইমাম, শিক্ষক, প্রকাশক, মুয়াজ্জিন সহ সকল বিভাগে চাকরি পাওয়া যাচ্ছে।',
            'Imam, Teacher, Publisher, Muazzin shob bibhage chakri paoa jacche.',
            'Jobs available for Imam, Teacher, Publisher, Muazzin and all categories.',
          )}
        </p>
      </div>
    </section>
  );
}
