import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaGraduationCap, FaArrowRight, FaBolt, FaCertificate, FaChartBar,
  FaBell, FaMobileAlt,
} from 'react-icons/fa';
import { useLang } from '../../context/LangContext';
import api from '../../utils/api';

const cx = (...c) => c.filter(Boolean).join(' ');

function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wide"
      style={{ background: '#ECFDF5', color: '#0F766E', boxShadow: 'inset 0 0 0 1px #A7F3D0' }}>
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#10B981' }} />
      {children}
    </span>
  );
}

/* ── Tuition — demo layout, আসল tuition চাকরি ──────────────── */

const TUITION_COPY = {
  bn: { eyebrow: 'Tuition marketplace', title: 'পড়িয়ে আয় করুন — নিজের সময়মতো',
        sub: 'অভিভাবক ও প্রতিষ্ঠান সরাসরি টিউটর খোঁজেন। প্রোফাইল বানান, এলাকা বাছুন, অফার পান।',
        cta: 'টিউটর হোন', apply: 'Apply', negotiable: 'আলোচনাসাপেক্ষ' },
  en: { eyebrow: 'Tuition marketplace', title: 'Earn by teaching — on your schedule',
        sub: 'Guardians and institutions look for tutors directly. Build a profile, pick your area, get offers.',
        cta: 'Become a tutor', apply: 'Apply', negotiable: 'Negotiable' },
  bl: { eyebrow: 'Tuition marketplace', title: 'Poriye ay korun — nijer somoymoto',
        sub: 'Ovibhabok o protishthan sorasori tutor khojen. Profile banan, elaka bachun, offer pan.',
        cta: 'Tutor hon', apply: 'Apply', negotiable: 'Alochonashapekkhe' },
};

export function TuitionSection() {
  const { lang } = useLang();
  const c = TUITION_COPY[lang] || TUITION_COPY.bn;
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get('/jobs?category=tuition&limit=3')
      .then((r) => setItems(r.data?.jobs || r.data || []))
      .catch(() => {});
  }, []);

  if (!items.length) return null; // tuition চাকরি না থাকলে section লুকাও

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="grid items-center gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">{c.title}</h2>
          <p className="mt-3 max-w-2xl text-base mb-8" style={{ color: '#6B7280' }}>{c.sub}</p>
          <Link to="/register" className="btn-primary text-sm">
            {c.cta} <FaArrowRight className="text-xs" />
          </Link>
        </div>
        <div className="grid gap-4 lg:col-span-3">
          {items.slice(0, 3).map((t) => (
            <Link key={t._id} to={`/jobs/${t._id}`}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-lg">
              <div className="flex items-center gap-4 min-w-0">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                  <FaGraduationCap />
                </span>
                <div className="min-w-0">
                  <p className="font-bold text-gray-900 truncate">{t.title}</p>
                  <p className="text-sm text-gray-500 truncate">{t.district}{t.jobType ? ` · ${t.jobType}` : ''}</p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="font-extrabold text-gray-900">{t.salary || c.negotiable}</p>
                <p className="text-xs font-semibold text-violet-600 opacity-0 transition-opacity group-hover:opacity-100">{c.apply} →</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Employer Bento — demo layout ──────────────────────────── */

const BENTO_COPY = {
  bn: {
    eyebrow: 'নিয়োগদাতাদের জন্য', title: 'নিয়োগ দিন আধুনিক টুল দিয়ে',
    sub: 'আন্তর্জাতিক মানের dashboard — কিন্তু বাংলাদেশের প্রতিষ্ঠানের জন্য বানানো।',
    items: [
      { icon: FaBolt, t: '২ মিনিটে job post', b: 'সহজ ফর্ম, সাথে সাথে preview। Approve হওয়া মাত্র হাজারো যাচাইকৃত প্রার্থীর কাছে পৌঁছে যায়।', span: 'md:col-span-2', dark: true },
      { icon: FaCertificate, t: 'যাচাইকৃত প্রার্থী', b: 'প্রতিটি প্রোফাইল check করা হয় — সনদ, অভিজ্ঞতা, availability।', span: '', dark: false },
      { icon: FaChartBar, t: 'Live analytics', b: 'প্রতি চাকরির views, application — real time-এ আপডেট।', span: '', dark: false },
      { icon: FaBell, t: 'Smart alert', b: 'আপনার চাকরি live হওয়া মাত্র মিলে-যাওয়া প্রার্থীদের কাছে email চলে যায়।', span: 'md:col-span-2', dark: false },
    ],
  },
  en: {
    eyebrow: 'For employers', title: 'Hire with modern tools',
    sub: 'A world-class dashboard — built for institutions in Bangladesh.',
    items: [
      { icon: FaBolt, t: 'Post a job in 2 minutes', b: "Simple form, instant preview. Your vacancy reaches thousands of verified candidates the moment it's approved.", span: 'md:col-span-2', dark: true },
      { icon: FaCertificate, t: 'Verified candidates', b: 'Every seeker profile is checked — certificates, experience, availability.', span: '', dark: false },
      { icon: FaChartBar, t: 'Live analytics', b: 'Views and applications per job — updated in real time.', span: '', dark: false },
      { icon: FaBell, t: 'Smart alerts', b: 'Matching candidates are notified by email the moment your job goes live.', span: 'md:col-span-2', dark: false },
    ],
  },
  bl: {
    eyebrow: 'Niyogdata der jonno', title: 'Niyog din adhunik tool diye',
    sub: 'World-class dashboard — kintu Bangladesher protishthaner jonno banano.',
    items: [
      { icon: FaBolt, t: '2 minute-e job post', b: 'Sohoj form, sathe sathe preview. Approve howa matro hajaro verified prarthir kache pouche jay.', span: 'md:col-span-2', dark: true },
      { icon: FaCertificate, t: 'Verified prarthi', b: 'Protiti profile check kora hoy — sonod, ovigyota, availability.', span: '', dark: false },
      { icon: FaChartBar, t: 'Live analytics', b: 'Proti chakrir views, application — real time-e update.', span: '', dark: false },
      { icon: FaBell, t: 'Smart alert', b: 'Apnar chakri live howa matro mile-jawa prarthider kache email chole jay.', span: 'md:col-span-2', dark: false },
    ],
  },
};

export function EmployerBento() {
  const { lang } = useLang();
  const c = BENTO_COPY[lang] || BENTO_COPY.bn;
  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 text-center flex flex-col items-center">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">{c.title}</h2>
          <p className="mt-3 max-w-2xl text-base mx-auto" style={{ color: '#6B7280' }}>{c.sub}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {c.items.map((b) => (
            <div key={b.t} className={cx(
              'group rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1',
              b.span,
              b.dark ? 'text-white shadow-xl' : 'border border-gray-100 bg-white shadow-sm hover:shadow-xl hover:shadow-emerald-100'
            )}
              style={b.dark ? { background: 'linear-gradient(135deg, #111827, #134E4A)' } : {}}>
              <span className={cx('inline-flex h-11 w-11 items-center justify-center rounded-2xl',
                b.dark ? 'text-emerald-300' : 'bg-teal-50 text-teal-700')}
                style={b.dark ? { background: 'rgba(255,255,255,0.1)' } : {}}>
                <b.icon />
              </span>
              <h3 className={cx('mt-4 text-lg font-bold', b.dark ? 'text-white' : 'text-gray-900')}>{b.t}</h3>
              <p className={cx('mt-2 text-sm leading-relaxed')} style={{ color: b.dark ? '#A7F3D0' : '#6B7280' }}>{b.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── App promo — demo layout (coming soon) ─────────────────── */

const APP_COPY = {
  bn: { eyebrow: 'Mobile app · শীঘ্রই আসছে', title1: 'চাকরির নোটিফিকেশন,', title2: 'পকেটেই',
        sub: 'নতুন চাকরি পোস্ট হওয়া মাত্র push notification। অ্যাপ্লাই করুন এক ট্যাপে — যেখানেই থাকুন।',
        dl: 'Download on', hello: 'আস্‌সালামু আলাইকুম', newJobs: 'আজ নতুন চাকরি এসেছে' },
  en: { eyebrow: 'Mobile app · Coming soon', title1: 'Job notifications,', title2: 'in your pocket',
        sub: 'Push notification the moment a new job is posted. Apply in one tap — wherever you are.',
        dl: 'Download on', hello: 'Assalamu alaikum', newJobs: 'New jobs today' },
  bl: { eyebrow: 'Mobile app · Shighroi ashche', title1: 'Chakrir notification,', title2: 'pocket-ei',
        sub: 'Notun chakri post howa matro push notification. Apply korun ek tap-e — jekhanei thakun.',
        dl: 'Download on', hello: 'Assalamu alaikum', newJobs: 'Aj notun chakri esheche' },
};

export function AppPromo() {
  const { lang } = useLang();
  const c = APP_COPY[lang] || APP_COPY.bn;
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="grid items-center gap-12 overflow-hidden rounded-3xl border border-gray-100 bg-white p-8 shadow-sm sm:p-12 lg:grid-cols-2">
        <div>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            {c.title1} <br className="hidden sm:block" />{c.title2}
          </h2>
          <p className="mt-4 max-w-md" style={{ color: '#6B7280' }}>{c.sub}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {['Google Play', 'App Store'].map((store) => (
              <button key={store} type="button"
                className="flex items-center gap-3 rounded-2xl bg-gray-900 px-5 py-3 text-left text-white transition-all hover:-translate-y-0.5 hover:bg-gray-800 cursor-default">
                <FaMobileAlt className="text-xl" />
                <span>
                  <span className="block text-xs text-gray-400">{c.dl}</span>
                  <span className="block text-sm font-bold">{store}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <div className="irj-float w-64 rounded-3xl bg-white shadow-2xl" style={{ border: '8px solid #111827' }}>
            <div className="rounded-t-2xl p-4 pb-8" style={{ background: 'linear-gradient(90deg, #0F766E, #10B981)' }}>
              <div className="mx-auto mb-3 h-1.5 w-16 rounded-full" style={{ background: 'rgba(255,255,255,0.3)' }} />
              <p className="text-xs font-semibold" style={{ color: '#A7F3D0' }}>{c.hello}</p>
              <p className="text-sm font-extrabold text-white">{c.newJobs}</p>
            </div>
            <div className="-mt-4 space-y-2 rounded-t-2xl bg-white p-3">
              {[['Imam & Khatib', '৳25k', '#0F766E'], ['Hifz Teacher', '৳20k', '#059669'], ['Quran Tutor', '৳300', '#7C3AED']].map(([t, p, col]) => (
                <div key={t} className="flex items-center gap-2 rounded-xl border border-gray-100 p-2.5">
                  <span className="h-8 w-8 shrink-0 rounded-lg" style={{ background: col }} />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-gray-900">{t}</p>
                    <p className="text-xs text-emerald-600">{p}</p>
                  </div>
                  <span className="ml-auto rounded-full px-2 py-0.5 text-xs font-semibold" style={{ background: '#ECFDF5', color: '#0F766E' }}>Apply</span>
                </div>
              ))}
              <div className="h-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Newsletter — demo layout, CTA আসল register-এ যায় ──────── */

const NEWS_COPY = {
  bn: { title: 'সপ্তাহের সেরা চাকরিগুলো — সরাসরি ইনবক্সে', sub: 'ফ্রি account খুলে job alert চালু করুন। স্প্যাম নেই, যেকোনো সময় বন্ধ করা যায়।',
        ph: 'আপনার ইমেইল', btn: 'Subscribe' },
  en: { title: "The week's best jobs — straight to your inbox", sub: 'Create a free account and turn on job alerts. No spam, unsubscribe anytime.',
        ph: 'Your email', btn: 'Subscribe' },
  bl: { title: 'Shoptaher shera chakrigulo — sorasori inbox-e', sub: 'Free account khule job alert chalu korun. Spam nei, jekono somoy bondho kora jay.',
        ph: 'Apnar email', btn: 'Subscribe' },
};

export function NewsletterCTA() {
  const { lang } = useLang();
  const c = NEWS_COPY[lang] || NEWS_COPY.bn;
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const submit = (e) => {
    e.preventDefault();
    // Email টা register page-এ নিয়ে যাই — সেখানে account খুলে job alert set হবে
    if (email.trim()) sessionStorage.setItem('irj_prefill_email', email.trim());
    navigate('/register');
  };

  return (
    <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
      <div className="rounded-3xl p-8 text-center sm:p-12"
        style={{ background: 'linear-gradient(90deg, #0F766E, #059669)', boxShadow: '0 30px 70px -24px rgba(16,185,129,0.6)' }}>
        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">{c.title}</h2>
        <p className="mx-auto mt-3 max-w-md text-sm" style={{ color: '#D1FAE5' }}>{c.sub}</p>
        <form className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row" onSubmit={submit}>
          <input type="email" required placeholder={c.ph} value={email} onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-2xl px-5 py-3.5 text-sm text-white outline-none focus:bg-white focus:text-gray-900"
            style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)' }} />
          <button type="submit"
            className="shrink-0 rounded-2xl bg-white px-6 py-3.5 text-sm font-bold transition-all hover:-translate-y-0.5 hover:shadow-xl"
            style={{ color: '#115E59' }}>
            {c.btn}
          </button>
        </form>
      </div>
    </section>
  );
}
