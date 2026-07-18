import React from 'react';
import { FaHandshake } from 'react-icons/fa';
import { PARTNERS } from '../utils/content';

export default function PartnerCarousel() {
  const items = [...PARTNERS, ...PARTNERS];
  return (
    <section className="bg-white border-t border-gray-200 py-10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-gray-900 font-extrabold text-sm uppercase">Collaboration</p>
          <h2 className="text-2xl font-extrabold text-gray-950">Institutions we aim to serve with</h2>
        </div>
        <FaHandshake className="text-[#0F766E] text-3xl" />
      </div>
      <div className="relative">
        <div className="flex gap-4 animate-[scrollPartners_28s_linear_infinite] w-max">
          {items.map((partner, index) => (
            <div key={`${partner}-${index}`} className="w-56 bg-gray-50 border border-gray-200 rounded-lg px-5 py-4 text-center font-extrabold text-gray-700">
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
