import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaMosque, FaBook, FaPenNib, FaHandshake, FaBookOpen, FaArrowRight } from 'react-icons/fa';
import { useLang } from '../../context/LangContext';
import api from '../../utils/api';

/**
 * CategoriesGrid — demo landing page-এর hubohu category card design,
 * কিন্তু category ও job count আসে আসল API (/jobs/categories/stats) থেকে।
 */
const META = {
  masjid:     { icon: FaMosque,    tint: 'bg-teal-50 text-teal-700' },
  madrasha:   { icon: FaBook,      tint: 'bg-emerald-50 text-emerald-700' },
  publishing: { icon: FaPenNib,    tint: 'bg-amber-50 text-amber-700' },
  ngo:        { icon: FaHandshake, tint: 'bg-cyan-50 text-cyan-700' },
  tuition:    { icon: FaBookOpen,  tint: 'bg-violet-50 text-violet-700' },
};

const COPY = {
  bn: { eyebrow: 'ক্যাটাগরি অনুযায়ী খুঁজুন', title: 'যে খাতে খুঁজছেন, সেখান থেকেই শুরু করুন',
        sub: 'দ্বীনি প্রতিষ্ঠান থেকে টিউশন — সব ধরনের চাকরি সাজানো এক জায়গায়।', roles: 'টি চাকরি' },
  en: { eyebrow: 'Browse by category', title: 'Start from the sector you care about',
        sub: 'From deen-centred institutions to tuition — every kind of role, organised in one place.', roles: 'open roles' },
  bl: { eyebrow: 'Category onujayi khujun', title: 'Je khate khujchen, sekhan thekei shuru korun',
        sub: 'Deeni protishthan theke tuition — sob dhoroner chakri ek jaigai.', roles: 'ti chakri' },
};

export default function CategoriesGrid() {
  const { lang } = useLang();
  const c = COPY[lang] || COPY.bn;
  const [cats, setCats] = useState([]);

  useEffect(() => {
    api.get('/jobs/categories/stats').then((r) => setCats(r.data || [])).catch(() => {});
  }, []);

  if (!cats.length) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-10 text-center flex flex-col items-center">
        <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wide"
          style={{ background: '#ECFDF5', color: '#0F766E', boxShadow: 'inset 0 0 0 1px #A7F3D0' }}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#10B981' }} />
          {c.eyebrow}
        </span>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">{c.title}</h2>
        <p className="mt-3 max-w-2xl text-base mx-auto" style={{ color: '#6B7280' }}>{c.sub}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {cats.map((cat) => {
          const m = META[cat.id] || META.masjid;
          const Icon = m.icon;
          const label = lang === 'bn' ? cat.labelBn : cat.label;
          return (
            <Link key={cat.id} to={`/jobs?category=${cat.id}`}
              className="group rounded-3xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-100">
              <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${m.tint}`}>
                <Icon className="text-xl" />
              </span>
              <p className="mt-4 font-bold text-gray-900 leading-snug">{label}</p>
              <p className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                {cat.jobCount} {c.roles} <FaArrowRight className="text-[10px] transition-transform group-hover:translate-x-0.5" />
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
