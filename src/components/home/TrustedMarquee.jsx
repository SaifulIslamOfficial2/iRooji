import React, { useEffect, useState } from 'react';
import { useLang } from '../../context/LangContext';
import api from '../../utils/api';

const FALLBACK = [
  'Darul Uloom', 'Noor Academy', 'Al-Hera School', 'Baitul Falah',
  'Islamic Relief BD', 'Maktabatul Islam', 'As-Sunnah Welfare', 'Hidayah Publications',
];

/**
 * TrustedMarquee — the demo landing page's scrolling "Trusted by" strip.
 * Pulls real company names from /api/companies; falls back to static names.
 */
export default function TrustedMarquee() {
  const { lang } = useLang();
  const [names, setNames] = useState(FALLBACK);

  useEffect(() => {
    api.get('/companies')
      .then((res) => {
        const list = (res.data || []).map((c) => c.name).filter(Boolean);
        if (list.length >= 4) setNames(list);
      })
      .catch(() => {});
  }, []);

  const caption =
    lang === 'bn' ? 'বাংলাদেশজুড়ে ৮৫০+ প্রতিষ্ঠানের আস্থা'
    : lang === 'bl' ? 'Bangladesh jure 850+ protishthaner astha'
    : 'Trusted by 850+ institutions across Bangladesh';

  const row = [...names, ...names]; // seamless loop

  return (
    <section className="bg-white py-8" style={{ borderTop: '1px solid #F3F4F6', borderBottom: '1px solid #F3F4F6' }}>
      <p className="mb-6 text-center text-xs font-bold uppercase tracking-widest" style={{ color: '#9CA3AF' }}>
        {caption}
      </p>
      <div className="irj-fade-edges relative overflow-hidden">
        <div className="irj-marquee flex w-max items-center gap-12">
          {row.map((n, i) => (
            <span key={i} className="flex items-center gap-2 whitespace-nowrap text-sm font-bold tracking-tight"
              style={{ color: '#D1D5DB' }}>
              <span className="h-2 w-2 rounded-sm" style={{ background: '#E5E7EB' }} /> {n}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
