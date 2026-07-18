import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaMosque, FaUsers, FaMapMarkerAlt, FaStar } from 'react-icons/fa';
import { useLang } from '../../context/LangContext';
import api from '../../utils/api';

const COPY = {
  bn: {
    label: 'দ্বীনি চাকরি · Islamic Jobs',
    title1: 'দ্বীনের খেদমতও একটি',
    titleAcc: 'সম্মানজনক ক্যারিয়ার',
    sub: 'দেশের ৬৪ জেলার মসজিদ ও মাদ্রাসার নিয়োগ এখন এক প্ল্যাটফর্মে। বেতন, থাকা-খাওয়া, শর্ত — সব পোস্টেই স্পষ্ট লেখা থাকে।',
    cta: 'দ্বীনি চাকরি দেখুন',
    s1: 'মসজিদ ও মাদ্রাসার চাকরি', s2: 'আলেম ও হাফেজ প্রার্থী', s3: 'জেলায় সক্রিয় নিয়োগ', s4: 'যাচাইকৃত পোস্ট',
  },
  en: {
    label: 'Deen-centred careers · Islamic Jobs',
    title1: 'Serving the deen is also a',
    titleAcc: 'respected career',
    sub: 'Mosque and madrasa openings from all 64 districts on one platform. Salary, housing and terms — clearly written on every post.',
    cta: 'Browse Islamic jobs',
    s1: 'Mosque & madrasa jobs', s2: 'Alim & hafez candidates', s3: 'Districts hiring now', s4: 'Verified posts',
  },
  bl: {
    label: 'Deeni chakri · Islamic Jobs',
    title1: 'Deen-er khedmot-o ekta',
    titleAcc: 'sommanjonok career',
    sub: 'Desher 64 jelar masjid o madrasar niyog ekhon ek platform-e. Beton, thaka-khawa, shorto — sob post-ei clear lekha thake.',
    cta: 'Deeni chakri dekhun',
    s1: 'Masjid o madrasar chakri', s2: 'Alem o hafez prarthi', s3: 'Jelay active niyog', s4: 'Verified post',
  },
};

const FILTERS = [
  { bn: 'ইমাম ও খতিব', en: 'Imam & Khatib', bl: 'Imam o Khatib', to: '/jobs?category=masjid&subcategory=Imam' },
  { bn: 'মুয়াজ্জিন', en: 'Muazzin', bl: 'Muazzin', to: '/jobs?category=masjid&subcategory=Muazzin' },
  { bn: 'হিফজ শিক্ষক', en: 'Hifz Teacher', bl: 'Hifz Teacher', to: '/jobs?category=madrasha&subcategory=Hifz%20Teacher' },
  { bn: 'কিতাব শিক্ষক', en: 'Kitab Teacher', bl: 'Kitab Teacher', to: '/jobs?category=madrasha&subcategory=Kitab%20Teacher' },
  { bn: 'খাদেম', en: 'Khadem', bl: 'Khadem', to: '/jobs?category=masjid&subcategory=Khadem%20(Caretaker)' },
  { bn: 'মুহতামিম', en: 'Muhatamim', bl: 'Muhatamim', to: '/jobs?category=madrasha&subcategory=Muhatamim%20(Principal)' },
];

export default function IslamicSection() {
  const { lang } = useLang();
  const c = COPY[lang] || COPY.bn;
  const [deeniCount, setDeeniCount] = useState(null);

  useEffect(() => {
    api.get('/jobs/categories/stats')
      .then((res) => {
        const rows = res.data || [];
        const total = rows
          .filter((r) => ['masjid', 'madrasha'].includes(r.id))
          .reduce((sum, r) => sum + (r.jobCount || 0), 0);
        if (total) setDeeniCount(total);
      })
      .catch(() => {});
  }, []);

  const stats = [
    { icon: FaMosque, n: deeniCount ? `${deeniCount}+` : '900+', l: c.s1 },
    { icon: FaUsers, n: '12k+', l: c.s2 },
    { icon: FaMapMarkerAlt, n: '৬৪', l: c.s3 },
    { icon: FaStar, n: '100%', l: c.s4 },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <motion.div
        initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.55 }}
        className="relative overflow-hidden rounded-3xl"
        style={{
          background: 'linear-gradient(135deg, #134E4A 0%, #0F766E 50%, #059669 100%)',
          boxShadow: '0 30px 70px -24px rgba(16,185,129,0.55)',
        }}>
        {/* mihrab-arch lattice */}
        <svg aria-hidden className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="irjArches" width="72" height="72" patternUnits="userSpaceOnUse">
              <path d="M0 72 V40 Q0 8 36 8 Q72 8 72 40 V72" fill="none" stroke="white" strokeWidth="1.4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#irjArches)" />
        </svg>

        <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold"
              style={{ background: 'rgba(255,255,255,0.12)', color: '#A7F3D0', border: '1px solid rgba(255,255,255,0.2)' }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#6EE7B7' }} />
              {c.label}
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold leading-tight text-white">
              {c.title1} <span style={{ color: '#FCD34D' }}>{c.titleAcc}</span>
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed" style={{ color: '#D1FAE5' }}>
              {c.sub}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <Link key={f.en} to={f.to}
                  className="rounded-full px-3.5 py-1.5 text-sm font-medium text-white transition-all hover:bg-white hover:text-teal-900"
                  style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.25)' }}>
                  {f[lang] || f.en}
                </Link>
              ))}
            </div>
            <Link to="/jobs?category=masjid"
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-extrabold transition-all hover:-translate-y-0.5 hover:shadow-xl"
              style={{ color: '#115E59' }}>
              {c.cta} <FaArrowRight className="text-xs" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((s) => (
              <div key={s.l} className="rounded-2xl p-5 transition-colors"
                style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}>
                <s.icon className="text-xl" style={{ color: '#FCD34D' }} />
                <p className="mt-3 text-2xl font-extrabold text-white">{s.n}</p>
                <p className="mt-1 text-sm" style={{ color: '#D1FAE5' }}>{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
