import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../../context/LangContext';
import { TOP_DISTRICTS } from '../../utils/constants';

const DISTRICT_IMAGES = {
  Dhaka:       'https://images.unsplash.com/photo-1580979813561-08cc09e6a09d?w=600&q=80',
  Chittagong:  'https://images.unsplash.com/photo-1593111775985-2f84c2df3c1e?w=600&q=80',
  Rajshahi:    'https://images.unsplash.com/photo-1575551459922-424b3f1d8a76?w=600&q=80',
  Khulna:      'https://images.unsplash.com/photo-1574076422930-c9dd1e1d50d2?w=600&q=80',
  Barisal:     'https://images.unsplash.com/photo-1603204077779-bed963ea7d0e?w=600&q=80',
  Sylhet:      'https://images.unsplash.com/photo-1626544827763-d516dce335e2?w=600&q=80',
  Rangpur:     'https://images.unsplash.com/photo-1568699994660-e3b76168fc72?w=600&q=80',
  Mymensingh:  'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=600&q=80',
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
          className="relative h-32 rounded-lg overflow-hidden border border-gray-200 group"
        >
          <img
            src={DISTRICT_IMAGES[district]}
            alt={district}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
          <div className="absolute left-3 right-3 bottom-3 text-white">
            <p className="font-extrabold">{district}</p>
            <p className="text-xs text-white/75">{localLabel}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
