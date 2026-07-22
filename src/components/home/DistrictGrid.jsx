import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../../context/LangContext';
import { TOP_DISTRICTS, districtLabel } from '../../utils/constants';

// আগের Unsplash link গুলো dead ছিল — এখন ছবি project-এর ভেতরেই bundled,
// তাই internet বা বাইরের service-এর উপর নির্ভর নেই, কখনো ভাঙবে না।
import imgDhaka      from '../../image/districts/dhaka.svg';
import imgChittagong from '../../image/districts/chittagong.svg';
import imgRajshahi   from '../../image/districts/rajshahi.svg';
import imgKhulna     from '../../image/districts/khulna.svg';
import imgBarisal    from '../../image/districts/barisal.svg';
import imgSylhet     from '../../image/districts/sylhet.svg';
import imgRangpur    from '../../image/districts/rangpur.svg';
import imgMymensingh from '../../image/districts/mymensingh.svg';

const DISTRICT_IMAGES = {
  Dhaka:      imgDhaka,
  Chittagong: imgChittagong,
  Rajshahi:   imgRajshahi,
  Khulna:     imgKhulna,
  Barisal:    imgBarisal,
  Sylhet:     imgSylhet,
  Rangpur:    imgRangpur,
  Mymensingh: imgMymensingh,
};

/**
 * DistrictGrid — 2×2 / 4-card grid of top districts with photo backgrounds.
 */
export default function DistrictGrid({ limit = 4 }) {
  const { lang } = useLang();
  const localLabel = lang === 'bn' ? 'এলাকার চাকরি' : lang === 'bl' ? 'Elakar job' : 'Local openings';

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {TOP_DISTRICTS.slice(0, limit).map((district) => (
        <Link
          key={district}
          to={`/jobs?district=${encodeURIComponent(district)}`}
          className="relative h-32 rounded-lg overflow-hidden border border-gray-200 group irj-card-hover irj-zoom"
        >
          <img
            src={DISTRICT_IMAGES[district]}
            alt={district}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
          <div className="absolute left-3 right-3 bottom-3 text-white">
            <p className="font-extrabold">{districtLabel(district, lang)}</p>
            <p className="text-xs text-white/75">{localLabel}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
