import React, { useState } from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaCheckCircle } from 'react-icons/fa';
import { useLang } from '../context/LangContext';
import api from '../utils/api';

export default function Contact() {
  const { t } = useLang();
  const [form, setForm]     = useState({ name: '', contact: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent]       = useState(false);
  const [error, setError]     = useState('');

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.message.trim()) {
      setError(t.contactRequired || 'নাম এবং বার্তা লিখুন।');
      return;
    }
    setSending(true);
    setError('');
    try {
      await api.post('/contact', form);
      setSent(true);
    } catch {
      setError(t.contactError || 'কিছু একটা সমস্যা হয়েছে, আবার চেষ্টা করুন।');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fade-in">

      {/* Banner */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #115E59 0%, #0F766E 45%, #10B981 100%)' }}>
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)' }} />
        <div className="relative max-w-6xl mx-auto px-5 py-14 md:py-16">
          <p className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-extrabold uppercase tracking-wide mb-4"
            style={{ background: 'rgba(16,185,129,0.15)', color: '#10B981', border: '1px solid rgba(16,185,129,0.25)' }}>
            <FaEnvelope className="text-xs" /> {t.contactLabel}
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold leading-tight text-white">{t.contactTitle}</h1>
          <p className="mt-3 text-lg max-w-2xl" style={{ color: 'rgba(255,255,255,0.7)' }}>{t.contactSub}</p>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-3 sm:px-5 py-8 sm:py-12">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8">

          {/* Left — contact info */}
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-950">{t.contactTitle}</h2>
            <p className="text-gray-600 mt-4">{t.contactSub}</p>
            <div className="space-y-3 mt-8">
              {[
                { icon: <FaPhoneAlt />, text: '+880 1863-184444', href: 'tel:+8801863184444' },
                { icon: <FaEnvelope />, text: 'support@irooji.co',  href: 'mailto:support@irooji.co' },
                { icon: <FaMapMarkerAlt />, text: 'Dhaka, Bangladesh', href: null },
              ].map(({ icon, text, href }) => (
                <div key={text} className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-4">
                  <span className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: '#ECFDF5', color: '#111827' }}>{icon}</span>
                  {href
                    ? <a href={href} className="font-bold text-gray-800 hover:underline">{text}</a>
                    : <span className="font-bold text-gray-800">{text}</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full py-10 text-center gap-4">
                <FaCheckCircle className="text-5xl" style={{ color: '#10B981' }} />
                <h3 className="text-xl font-extrabold text-gray-900">
                  {t.contactSent || 'বার্তা পাঠানো হয়েছে!'}
                </h3>
                <p className="text-gray-500 text-sm">
                  {t.contactSentSub || '১–২ কার্যদিবসের মধ্যে আমরা যোগাযোগ করব।'}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder={t.yourName}
                    className="border border-gray-200 rounded-xl px-4 py-3 text-sm w-full focus:outline-none"
                    style={{ '--tw-ring-color': '#10B981' }}
                    onFocus={e => e.target.style.borderColor = '#10B981'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                  <input
                    value={form.contact}
                    onChange={e => setForm(f => ({ ...f, contact: e.target.value }))}
                    placeholder={t.phoneOrEmail}
                    className="border border-gray-200 rounded-xl px-4 py-3 text-sm w-full focus:outline-none"
                    onFocus={e => e.target.style.borderColor = '#10B981'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                </div>
                <input
                  value={form.subject}
                  onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                  placeholder={t.subject}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none"
                  onFocus={e => e.target.style.borderColor = '#10B981'}
                  onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                />
                <textarea
                  rows={6}
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  placeholder={t.message}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm resize-none focus:outline-none"
                  onFocus={e => e.target.style.borderColor = '#10B981'}
                  onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                />
                {error && <p className="text-red-500 text-sm">{error}</p>}
                <button
                  onClick={handleSubmit}
                  disabled={sending}
                  className="font-extrabold px-6 py-3 rounded-xl transition-all disabled:opacity-60"
                  style={{ background: 'linear-gradient(135deg, #0F766E, #10B981)', color: '#ffffff' }}
                  onMouseEnter={e => !sending && (e.target.style.background = '#a0d940')}
                  onMouseLeave={e => e.target.style.background = '#10B981'}
                >
                  {sending ? '...' : t.sendMessage}
                </button>
              </div>
            )}
          </div>

        </div>
      </div>

    </div>
  );
}
