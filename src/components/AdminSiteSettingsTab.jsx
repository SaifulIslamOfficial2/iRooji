import React, { useState, useEffect } from 'react';
import {
  FaCog, FaLock, FaUnlock, FaBriefcase, FaMobileAlt, FaBullhorn,
  FaSave, FaLightbulb, FaSpinner, FaGlobe, FaChartBar, FaAddressBook,
  FaEye, FaRobot, FaExclamationTriangle, FaCheckCircle, FaCreditCard, FaComments,
} from 'react-icons/fa';
import api from '../utils/api';

export default function AdminSiteSettingsTab({ lang }) {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading]   = useState(true);
  const [saving, setSaving]     = useState(false);
  const [msg, setMsg]           = useState(null); // { ok: bool, text: string }

  useEffect(() => {
    api.get('/site-settings').then(r => setSettings(r.data)).finally(() => setLoading(false));
  }, []);

  function update(key, value) {
    setSettings(s => ({ ...s, [key]: value }));
  }

  async function save() {
    setSaving(true); setMsg(null);
    try {
      const r = await api.put('/site-settings', settings);
      setSettings(r.data);
      setMsg({ ok: true, text: 'Settings সংরক্ষিত হয়েছে!' });
      setTimeout(() => setMsg(null), 3000);
    } catch (e) {
      setMsg({ ok: false, text: e.response?.data?.message || 'Error' });
    } finally { setSaving(false); }
  }

  if (loading) return (
    <div className="text-center py-16 text-gray-400">
      <FaSpinner className="inline animate-spin mr-2" /> লোড হচ্ছে...
    </div>
  );
  if (!settings) return null;

  const input = "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500";
  const label = "block text-xs text-gray-500 mb-1";

  /* Homepage section toggles */
  const SECTIONS = [
    ['showCategories',     'Popular Categories',       '৫টি ক্যাটাগরি কার্ড'],
    ['showJobSections',    'Job Sections',             'Featured / Latest / কাছের চাকরি'],
    ['showIslamicSection', 'Islamic Jobs Section',     'গাঢ় সবুজ দ্বীনি চাকরি section'],
    ['showDistricts',      'District Grid',            'জেলা অনুযায়ী চাকরি'],
    ['showQawmi',          'Qawmi PathFinder',         'যোগ্যতা অনুযায়ী filter pill'],
    ['showWhy',            'Why iRooji',               '৪টি feature কার্ড'],
    ['showTestimonials',   'Testimonials',             'ব্যবহারকারীদের রিভিউ carousel'],
    ['showCTABanner',      'Register CTA Banner',      'নিচের register banner'],
    ['showTuition',        'Tuition Section',          'টিউশন marketplace (আসল tuition চাকরি)'],
    ['showEmployerBento',  'Employer Bento',           'নিয়োগদাতাদের feature grid'],
    ['showAppPromo',       'App Promo',                'Mobile app coming soon section'],
    ['showNewsletter',     'Newsletter CTA',           'Email subscribe box'],
  ];

  return (
    <div className="max-w-2xl">
      <h2 className="font-bold text-gray-900 text-lg mb-1 flex items-center gap-2">
        <FaCog className="text-emerald-600" /> Site Settings
      </h2>
      <p className="text-sm text-gray-500 mb-6">এখান থেকে পুরো website control করতে পারবেন — payment, homepage section, contact info, AI chat সব।</p>

      {msg && (
        <div className={`mb-4 px-4 py-2.5 rounded-lg text-sm flex items-center gap-2 ${msg.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
          {msg.ok ? <FaCheckCircle /> : <FaExclamationTriangle />} {msg.text}
        </div>
      )}

      {/* ════════ PAYMENT CONTROL ════════ */}
      <SectionTitle icon={FaLock} title="Payment Control" />

      {/* Auto Payment Gateway */}
      <Card highlight>
        <Row title="Automatic Payment Gateway (SSLCommerz)" icon={FaLock}
          sub={<>চালু করলে — সব payment <strong>instantly automatic</strong> verify হবে (bKash, Nagad, Rocket, Card একসাথে)। Manual approve লাগবে না।</>}
          right={<ToggleSwitch checked={settings.useAutoPaymentGateway} onChange={v => update('useAutoPaymentGateway', v)} />} />
        {settings.useAutoPaymentGateway && (
          <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-amber-700 bg-amber-50 rounded-lg p-2.5 flex gap-2">
            <FaExclamationTriangle className="shrink-0 mt-0.5" />
            <span>চালু করার আগে নিশ্চিত করুন backend <code className="bg-amber-100 px-1 rounded">.env</code>-এ <code className="bg-amber-100 px-1 rounded">SSLCOMMERZ_STORE_ID</code> ও <code className="bg-amber-100 px-1 rounded">SSLCOMMERZ_STORE_PASSWORD</code> বসানো আছে।</span>
          </div>
        )}
      </Card>

      {/* Contact Unlock */}
      <Card>
        <Row title="Contact Unlock Payment" icon={FaUnlock}
          sub="চালু করলে — Seeker job-এর phone/contact দেখতে payment করতে হবে"
          right={<ToggleSwitch checked={settings.contactUnlockEnabled} onChange={v => update('contactUnlockEnabled', v)} />} />
        {settings.contactUnlockEnabled && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <label className={label}>প্রতি Contact Unlock-এর দাম (৳)</label>
            <input type="number" value={settings.contactUnlockPrice}
              onChange={e => update('contactUnlockPrice', Number(e.target.value))} className="w-32 border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>
        )}
      </Card>

      {/* Messaging feature on/off — সমস্যা হলে admin পুরো site-এ বন্ধ করে দিতে পারবে */}
      <Card>
        <Row title="বার্তা / Messaging" icon={FaComments}
          sub="বন্ধ করলে — Seeker Dashboard-এর 'বার্তা' tab এবং Employer-এর 'Message' বাটন সাইট-জুড়ে লুকানো থাকবে, নতুন কোনো বার্তা পাঠানো যাবে না"
          right={<ToggleSwitch checked={settings.messagingEnabled !== false} onChange={v => update('messagingEnabled', v)} />} />
      </Card>

      {/* Job Post Payment */}
      <Card>
        <Row title="Job Post Payment" icon={FaBriefcase}
          sub="চালু করলে — ফ্রি limit শেষ হওয়ার পর Employer-কে payment করতে হবে"
          right={<ToggleSwitch checked={settings.jobPostPaymentEnabled} onChange={v => update('jobPostPaymentEnabled', v)} />} />
        <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-2 gap-3">
          <div>
            <label className={label}>ফ্রি Job Post সংখ্যা</label>
            <input type="number" value={settings.freeJobPostLimit}
              onChange={e => update('freeJobPostLimit', Number(e.target.value))} className={input} />
          </div>
          {settings.jobPostPaymentEnabled && (
            <div>
              <label className={label}>প্রতি Job Post-এর দাম (৳)</label>
              <input type="number" value={settings.jobPostPrice}
                onChange={e => update('jobPostPrice', Number(e.target.value))} className={input} />
            </div>
          )}
        </div>
      </Card>

      {/* Payment Numbers */}
      <Card>
        <Row title="Subscription Plan Pricing" icon={FaCreditCard}
          sub="Basic ও Premium plan-এর দাম আর job limit — এখান থেকে বাড়াও-কমাও, Plan page-এ সাথে সাথে বদলে যাবে" />
        <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-2 md:grid-cols-3 gap-3">
          <div>
            <label className={label}>Free plan job limit</label>
            <input type="number" min="0" value={settings.freePlanJobLimit ?? 2}
              onChange={e => update('freePlanJobLimit', Number(e.target.value))} className={input} />
          </div>
          <div>
            <label className={label}>Basic দাম (৳/মাস)</label>
            <input type="number" min="0" value={settings.basicPrice ?? 299}
              onChange={e => update('basicPrice', Number(e.target.value))} className={input} />
          </div>
          <div>
            <label className={label}>Basic job limit</label>
            <input type="number" min="0" value={settings.basicJobLimit ?? 10}
              onChange={e => update('basicJobLimit', Number(e.target.value))} className={input} />
          </div>
          <div>
            <label className={label}>Premium দাম (৳/মাস)</label>
            <input type="number" min="0" value={settings.premiumPrice ?? 799}
              onChange={e => update('premiumPrice', Number(e.target.value))} className={input} />
          </div>
          <div>
            <label className={label}>Premium job limit</label>
            <input type="number" min="0" value={settings.premiumJobLimit ?? 50}
              onChange={e => update('premiumJobLimit', Number(e.target.value))} className={input} />
          </div>
        </div>
      </Card>

      <Card>
        <Row title="Payment Numbers" icon={FaMobileAlt}
          sub={settings.useAutoPaymentGateway
            ? 'SSLCommerz চালু থাকায় এই numbers display হবে না'
            : 'Manual mode-এ user এই numbers-এ টাকা পাঠাবে'} />
        <div className="space-y-3 mt-3">
          {[['bkashNumber', 'bKash Number'], ['nagadNumber', 'Nagad Number'], ['rocketNumber', 'Rocket Number']].map(([k, l]) => (
            <div key={k}>
              <label className={label}>{l}</label>
              <input type="text" value={settings[k]} onChange={e => update(k, e.target.value)}
                placeholder="01XXXXXXXXX" className={input} />
            </div>
          ))}
        </div>
      </Card>

      {/* ════════ WEBSITE CONTROL ════════ */}
      <SectionTitle icon={FaGlobe} title="Website Control" />

      {/* Branding */}
      <Card>
        <Row title="Site Info" icon={FaGlobe} sub="সাইটের নাম Footer-সহ সব জায়গায় দেখাবে" />
        <div className="mt-3">
          <label className={label}>Site Name</label>
          <input type="text" value={settings.siteName || ''} onChange={e => update('siteName', e.target.value)} className={input} />
        </div>
      </Card>

      {/* Hero stats */}
      <Card>
        <Row title="Homepage Hero Stats" icon={FaChartBar}
          sub="Hero-র নিচের সংখ্যাগুলো — Active jobs আসল database থেকে আসে, বাকি দুটো এখান থেকে" />
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div>
            <label className={label}>প্রতিষ্ঠান (যেমন: 850+)</label>
            <input type="text" value={settings.heroInstitutions || ''} onChange={e => update('heroInstitutions', e.target.value)} className={input} />
          </div>
          <div>
            <label className={label}>চাকরিপ্রার্থী (যেমন: 45k+)</label>
            <input type="text" value={settings.heroSeekers || ''} onChange={e => update('heroSeekers', e.target.value)} className={input} />
          </div>
        </div>
      </Card>

      {/* Contact & socials */}
      <Card>
        <Row title="Contact & Social Links" icon={FaAddressBook}
          sub="Footer ও Contact page-এ দেখাবে — খালি রাখলে সেই link/তথ্য লুকানো থাকবে" />
        <div className="mt-3 space-y-3">
          {[
            ['supportEmail', 'Support Email', 'support@irooji.co'],
            ['supportPhone', 'Support Phone', '+8801XXXXXXXXX'],
            ['address', 'Address', 'Dhaka, Bangladesh'],
            ['socialFacebook', 'Facebook Page URL', 'https://facebook.com/…'],
            ['socialYoutube', 'YouTube Channel URL', 'https://youtube.com/…'],
            ['socialWhatsapp', 'WhatsApp Number', '8801XXXXXXXXX'],
          ].map(([k, l, ph]) => (
            <div key={k}>
              <label className={label}>{l}</label>
              <input type="text" value={settings[k] || ''} onChange={e => update(k, e.target.value)}
                placeholder={ph} className={input} />
            </div>
          ))}
        </div>
      </Card>

      {/* Homepage sections */}
      <Card>
        <Row title="Homepage Sections" icon={FaEye}
          sub="যে section বন্ধ করবেন সেটা homepage থেকে সাথে সাথে সরে যাবে" />
        <div className="mt-3 divide-y divide-gray-50">
          {SECTIONS.map(([k, t, sub]) => (
            <div key={k} className="flex items-center justify-between gap-4 py-2.5">
              <div>
                <p className="text-sm font-semibold text-gray-800">{t}</p>
                <p className="text-xs text-gray-400">{sub}</p>
              </div>
              <ToggleSwitch checked={settings[k] !== false} onChange={v => update(k, v)} />
            </div>
          ))}
        </div>
      </Card>

      {/* AI chat */}
      <Card>
        <Row title="AI Career Assistant (OpenAI)" icon={FaRobot}
          sub="সাইটের ডান-নিচে ভাসমান AI chatbot। বন্ধ করলে button-ও লুকাবে, API-ও বন্ধ হবে। চলতে backend .env-এ OPENAI_API_KEY লাগবে।"
          right={<ToggleSwitch checked={settings.aiChatEnabled !== false} onChange={v => update('aiChatEnabled', v)} />} />
        <div className="mt-3 pt-3 border-t border-gray-100">
          <label className={label}>Chatbot-এর অতিরিক্ত জ্ঞান (ঐচ্ছিক)</label>
          <p className="text-xs text-gray-400 mb-2">
            এখানে যা লিখবেন chatbot সেটাও জেনে উত্তর দেবে — যেমন অফিসের সময়, বিশেষ অফার, নিয়মকানুন।
            Site-এর চাকরি, দাম, payment তথ্য সে এমনিতেই database থেকে live জানে।
          </p>
          <textarea value={settings.chatbotKnowledge || ''} onChange={e => update('chatbotKnowledge', e.target.value)}
            placeholder={'যেমন:\n- অফিস সময়: শনি-বৃহস্পতি সকাল ৯টা - সন্ধ্যা ৬টা\n- ঈদ অফারে job post ৫০% ছাড়'}
            rows={4} className={input} />
        </div>
      </Card>

      {/* Site Notice */}
      <Card>
        <Row title="Site Notice" icon={FaBullhorn}
          sub="সাইটের একদম উপরে সবুজ notice bar — জরুরি ঘোষণার জন্য"
          right={<ToggleSwitch checked={!!settings.siteNoticeEnabled} onChange={v => update('siteNoticeEnabled', v)} />} />
        <textarea value={settings.siteNotice} onChange={e => update('siteNotice', e.target.value)}
          placeholder="যেমন: ঈদ উপলক্ষে সব job post ফ্রি!" rows={2} className={`${input} mt-3`} />
      </Card>

      <button onClick={save} disabled={saving}
        className="w-full py-3 text-white font-bold rounded-xl transition-all disabled:opacity-60 flex items-center justify-center gap-2"
        style={{ background: 'linear-gradient(135deg, #0F766E, #10B981)' }}>
        {saving ? <><FaSpinner className="animate-spin" /> সংরক্ষণ হচ্ছে...</> : <><FaSave /> Settings সংরক্ষণ করুন</>}
      </button>

      <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-700 flex gap-2">
        <FaLightbulb className="shrink-0 mt-0.5" />
        <span><strong>টিপস:</strong> Payment toggle বন্ধ মানে পুরো site free। Monetize করতে চাইলে শুধু toggle চালু করুন — কোনো code change লাগবে না। Homepage section গুলোও একইভাবে চালু/বন্ধ হয়।</span>
      </div>
    </div>
  );
}

/* ── UI helpers ── */

function SectionTitle({ icon: Icon, title }) {
  return (
    <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-gray-400 mt-8 mb-3">
      <Icon className="text-emerald-600" /> {title}
    </p>
  );
}

function Card({ children, highlight }) {
  return (
    <div className={`bg-white rounded-2xl p-5 mb-4 ${highlight ? 'border-2 border-emerald-200' : 'border border-gray-200'}`}>
      {children}
    </div>
  );
}

function Row({ icon: Icon, title, sub, right }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="font-semibold text-gray-900 flex items-center gap-2">
          {Icon && <Icon className="text-emerald-600 text-sm" />} {title}
        </p>
        {sub && <p className="text-xs text-gray-500 mt-1">{sub}</p>}
      </div>
      {right}
    </div>
  );
}

function ToggleSwitch({ checked, onChange }) {
  return (
    <button type="button" onClick={() => onChange(!checked)}
      className={`relative w-12 h-6 rounded-full transition-colors flex-shrink-0 ${checked ? 'bg-emerald-600' : 'bg-gray-300'}`}>
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${checked ? 'translate-x-6' : ''}`} />
    </button>
  );
}
