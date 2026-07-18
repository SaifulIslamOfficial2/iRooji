import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaShieldAlt, FaHandHoldingUsd, FaMagic, FaChartLine,
  FaStar, FaChevronLeft, FaChevronRight,
} from 'react-icons/fa';
import { useLang } from '../../context/LangContext';

/* ── Why iRooji ─────────────────────────────────────────── */

const WHY = {
  bn: {
    label: 'কেন iRooji', title: 'কেন হাজারো মানুষ iRooji বেছে নিচ্ছে',
    items: [
      { icon: FaShieldAlt, t: 'বিশ্বস্ত ও যাচাইকৃত', b: 'প্রতিটি প্রতিষ্ঠান ও চাকরি admin-verified — ভুয়া বিজ্ঞাপনের জায়গা নেই।' },
      { icon: FaHandHoldingUsd, t: 'ফ্রি-তে শুরু', b: 'চাকরি খোঁজা সম্পূর্ণ ফ্রি, প্রথম job post-গুলোও ফ্রি। লুকানো চার্জ নেই।' },
      { icon: FaMagic, t: 'AI ক্যারিয়ার সহকারী', b: 'CV লেখা থেকে ইন্টারভিউ প্রস্তুতি — বাংলায় AI সাহায্য ২৪/৭।' },
      { icon: FaChartLine, t: 'দ্রুত নিয়োগ', b: 'Job alert, সরাসরি যোগাযোগ ও applicant tracking — নিয়োগ হয় দ্রুত।' },
    ],
  },
  en: {
    label: 'Why iRooji', title: 'Why thousands choose iRooji',
    items: [
      { icon: FaShieldAlt, t: 'Trusted & verified', b: 'Every institution and job is admin-verified — no room for fake listings.' },
      { icon: FaHandHoldingUsd, t: 'Free to start', b: 'Job search is completely free, and so are your first job posts. No hidden fees.' },
      { icon: FaMagic, t: 'AI career assistant', b: 'From CV writing to interview prep — AI help in Bangla and English, 24/7.' },
      { icon: FaChartLine, t: 'Faster hiring', b: 'Job alerts, direct contact and applicant tracking make hiring quick.' },
    ],
  },
  bl: {
    label: 'Keno iRooji', title: 'Keno hajaro manush iRooji beche nicche',
    items: [
      { icon: FaShieldAlt, t: 'Trusted o verified', b: 'Protiti protishthan o chakri admin-verified — fake post-er jaiga nei.' },
      { icon: FaHandHoldingUsd, t: 'Free-te shuru', b: 'Chakri khoja puro free, prothom job post-gulo-o free. Lukano charge nei.' },
      { icon: FaMagic, t: 'AI career assistant', b: 'CV lekha theke interview prep — Bangla-y AI shahajjo 24/7.' },
      { icon: FaChartLine, t: 'Druto niyog', b: 'Job alert, sorasori jogajog ar applicant tracking — niyog hoy druto.' },
    ],
  },
};

export function WhyIrooji() {
  const { lang } = useLang();
  const c = WHY[lang] || WHY.bn;
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <div className="text-center mb-10">
        <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#0F766E' }}>{c.label}</p>
        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-950">{c.title}</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {c.items.map((w, i) => (
          <motion.div key={w.t}
            initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
            className="rounded-3xl border border-gray-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1"
            style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.04)' }}>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white"
              style={{ background: 'linear-gradient(135deg, #0F766E, #10B981)', boxShadow: '0 8px 20px -6px rgba(16,185,129,0.5)' }}>
              <w.icon className="text-lg" />
            </span>
            <h3 className="mt-4 font-bold text-gray-900">{w.t}</h3>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: '#6B7280' }}>{w.b}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ── Testimonials ───────────────────────────────────────── */

const TESTIMONIALS = {
  bn: {
    label: 'ব্যবহারকারীদের কথা', title: 'iRooji নিয়ে তাঁরা যা বলছেন',
    items: [
      { q: 'আগে ইমাম নিয়োগের বিজ্ঞাপন মসজিদের দেয়ালে লাগাতাম। iRooji-তে পোস্ট দেওয়ার ৩ দিনের মধ্যে ১৪ জন যোগ্য প্রার্থী পেয়েছি।', n: 'মাওলানা হাবিবুর রহমান', r: 'মুতাওয়াল্লি, বাইতুল আমান জামে মসজিদ', i: 'হ' },
      { q: 'হিফজ শেষ করে চাকরি খোঁজা কঠিন ছিল। এখানে আমার জেলার সব মাদ্রাসার চাকরি এক জায়গায় পেয়ে ২ সপ্তাহে জয়েন করেছি।', n: 'হাফেজ আব্দুল্লাহ আল মামুন', r: 'হিফজ শিক্ষক, কুমিল্লা', i: 'আ' },
      { q: 'Dashboard-টা সত্যিকারের SaaS product-এর মতো — applicant tracking, alert, সব আছে। আমাদের সেক্টরে এমন কিছু ছিলই না।', n: 'সাদিয়া ইসলাম', r: 'এইচআর লিড, ইসলামিক এনজিও', i: 'স' },
    ],
  },
  en: {
    label: 'Testimonials', title: 'What our users are saying',
    items: [
      { q: 'We used to paste imam vacancy notices on the mosque wall. Within 3 days of posting on iRooji, we had 14 qualified candidates.', n: 'Mawlana Habibur Rahman', r: 'Motawalli, Baitul Aman Jame Masjid', i: 'H' },
      { q: 'After finishing hifz, finding a job was hard. Here I found every madrasa opening in my district in one place and joined within 2 weeks.', n: 'Hafez Abdullah Al Mamun', r: 'Hifz Teacher, Cumilla', i: 'A' },
      { q: 'The dashboard feels like a real SaaS product — applicant tracking, alerts, everything. Nothing like this existed for our sector.', n: 'Sadia Islam', r: 'HR Lead, Islamic NGO', i: 'S' },
    ],
  },
  bl: {
    label: 'Testimonials', title: 'User-ra ja bolche',
    items: [
      { q: 'Age imam niyog-er bigyapon masjid-er dewale lagatam. iRooji-te post dewar 3 din-er moddhe 14 jon joggo prarthi peyechi.', n: 'Mawlana Habibur Rahman', r: 'Motawalli, Baitul Aman Jame Masjid', i: 'H' },
      { q: 'Hifz shesh kore chakri khoja kothin chilo. Ekhane amar jelar sob madrasar chakri ek jaigai peye 2 shoptahe join korechi.', n: 'Hafez Abdullah Al Mamun', r: 'Hifz Teacher, Cumilla', i: 'A' },
      { q: 'Dashboard-ta real SaaS product-er moto — applicant tracking, alert, sob ache. Amader sector-e emon kichu chilo-i na.', n: 'Sadia Islam', r: 'HR Lead, Islamic NGO', i: 'S' },
    ],
  },
};

export function Testimonials() {
  const { lang } = useLang();
  const c = TESTIMONIALS[lang] || TESTIMONIALS.bn;
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % c.items.length), 6000);
    return () => clearInterval(id);
  }, [c.items.length]);

  const item = c.items[i % c.items.length];

  return (
    <section className="bg-gray-50 py-14">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#0F766E' }}>{c.label}</p>
        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-950 mb-8">{c.title}</h2>

        <div className="relative rounded-3xl border border-gray-100 bg-white p-8 sm:p-10"
          style={{ boxShadow: '0 20px 50px -20px rgba(15,118,110,0.18)' }}>
          <div className="mb-4 flex justify-center gap-1">
            {[...Array(5)].map((_, s) => <FaStar key={s} style={{ color: '#F59E0B' }} className="text-sm" />)}
          </div>
          <blockquote key={i} className="irj-rise text-lg font-medium leading-relaxed text-gray-800">
            “{item.q}”
          </blockquote>
          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #0F766E, #10B981)' }}>
              {item.i}
            </span>
            <div className="text-left">
              <p className="text-sm font-bold text-gray-900">{item.n}</p>
              <p className="text-xs" style={{ color: '#6B7280' }}>{item.r}</p>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button aria-label="Previous" onClick={() => setI((i - 1 + c.items.length) % c.items.length)}
              className="rounded-full border border-gray-200 p-2 text-gray-500 transition-colors hover:border-emerald-300 hover:text-emerald-600">
              <FaChevronLeft className="text-xs" />
            </button>
            <div className="flex gap-1.5">
              {c.items.map((_, d) => (
                <button key={d} aria-label={`Slide ${d + 1}`} onClick={() => setI(d)}
                  className="h-1.5 rounded-full transition-all"
                  style={{ width: d === i ? 24 : 6, background: d === i ? '#10B981' : '#E5E7EB' }} />
              ))}
            </div>
            <button aria-label="Next" onClick={() => setI((i + 1) % c.items.length)}
              className="rounded-full border border-gray-200 p-2 text-gray-500 transition-colors hover:border-emerald-300 hover:text-emerald-600">
              <FaChevronRight className="text-xs" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
