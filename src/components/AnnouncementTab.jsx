import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBell, FaEnvelope, FaCheckCircle, FaExclamationTriangle, FaPaperPlane } from 'react-icons/fa';
import api from '../utils/api';

const ROLES = [
  { value: 'all',      labelBn: 'সবাই',           labelEn: 'Everyone' },
  { value: 'seeker',   labelBn: 'চাকরিপ্রার্থী',  labelEn: 'Seekers only' },
  { value: 'employer', labelBn: 'নিয়োগকর্তা',     labelEn: 'Employers only' },
];

function ResultBanner({ result }) {
  if (!result) return null;
  const isError = result.type === 'error';
  return (
    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
      className={`flex items-start gap-3 p-4 rounded-xl border mb-4 ${isError ? 'bg-red-50 border-red-200 text-red-700' : 'bg-green-50 border-green-200 text-green-700'}`}>
      {isError ? <FaExclamationTriangle className="mt-0.5 flex-shrink-0" /> : <FaCheckCircle className="mt-0.5 flex-shrink-0" />}
      <p className="text-sm font-medium">{result.message}</p>
    </motion.div>
  );
}

export default function AnnouncementTab({ lang }) {
  const t = (bn, en) => lang === 'bn' ? bn : en;

  // In-app notification form
  const [notifForm, setNotifForm] = useState({ title: '', message: '', role: 'all', link: '' });
  const [notifLoading, setNotifLoading] = useState(false);
  const [notifResult, setNotifResult]   = useState(null);

  // Email form
  const [emailForm, setEmailForm] = useState({ subject: '', body: '', role: 'all' });
  const [emailLoading, setEmailLoading] = useState(false);
  const [emailResult, setEmailResult]   = useState(null);

  const sendNotif = async (e) => {
    e.preventDefault();
    if (!notifForm.title.trim() || !notifForm.message.trim()) return;
    setNotifLoading(true); setNotifResult(null);
    try {
      const { data } = await api.post('/announcement/notify', notifForm);
      setNotifResult({ type: 'success', message: data.message });
      setNotifForm({ title: '', message: '', role: 'all', link: '' });
    } catch (err) {
      setNotifResult({ type: 'error', message: err.response?.data?.message || 'Error occurred' });
    } finally { setNotifLoading(false); }
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    if (!emailForm.subject.trim() || !emailForm.body.trim()) return;
    if (!window.confirm(t('সত্যিই email পাঠাবেন?', 'Send email to all selected users?'))) return;
    setEmailLoading(true); setEmailResult(null);
    try {
      const { data } = await api.post('/announcement/email', emailForm);
      setEmailResult({ type: 'success', message: data.message });
      setEmailForm({ subject: '', body: '', role: 'all' });
    } catch (err) {
      setEmailResult({ type: 'error', message: err.response?.data?.message || 'Email failed. Check .env EMAIL settings.' });
    } finally { setEmailLoading(false); }
  };

  const RoleSelector = ({ value, onChange }) => (
    <div className="flex gap-2 flex-wrap">
      {ROLES.map(r => (
        <button key={r.value} type="button" onClick={() => onChange(r.value)}
          className={`text-sm px-4 py-2 rounded-xl font-semibold border transition-all ${value === r.value ? 'bg-teal-800 text-white border-teal-700' : 'bg-white text-gray-600 border-gray-200 hover:border-[#d4f78a]'}`}>
          {lang === 'bn' ? r.labelBn : r.labelEn}
        </button>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-extrabold text-gray-900">{t('বিজ্ঞপ্তি পাঠান', 'Send Announcement')}</h2>
        <p className="text-sm text-gray-400 mt-1">{t('In-app notification বা email সবাইকে পাঠান', 'Send in-app notification or email to users')}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">

        {/* In-App Notification */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-gray-200 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-[#ECFDF5] rounded-xl flex items-center justify-center">
              <FaBell className="text-gray-900" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">{t('In-App Notification', 'In-App Notification')}</h3>
              <p className="text-xs text-gray-400">{t('Bell icon এ দেখাবে', 'Shows in notification bell')}</p>
            </div>
          </div>

          <ResultBanner result={notifResult} />

          <form onSubmit={sendNotif} className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{t('প্রাপক', 'Recipients')}</label>
              <RoleSelector value={notifForm.role} onChange={v => setNotifForm(f => ({ ...f, role: v }))} />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{t('শিরোনাম *', 'Title *')}</label>
              <input required value={notifForm.title} onChange={e => setNotifForm(f => ({ ...f, title: e.target.value }))}
                placeholder={t('যেমন: নতুন ফিচার যোগ হয়েছে!', 'e.g. New feature added!')}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none"
                style={{ fontFamily: "'Hind Siliguri',sans-serif" }} />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{t('বিস্তারিত *', 'Message *')}</label>
              <textarea required rows={3} value={notifForm.message} onChange={e => setNotifForm(f => ({ ...f, message: e.target.value }))}
                placeholder={t('বিজ্ঞপ্তির বিস্তারিত লিখুন...', 'Write notification details...')}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none resize-none"
                style={{ fontFamily: "'Hind Siliguri',sans-serif" }} />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{t('লিংক (ঐচ্ছিক)', 'Link (Optional)')}</label>
              <input value={notifForm.link} onChange={e => setNotifForm(f => ({ ...f, link: e.target.value }))}
                placeholder="/jobs বা /dashboard"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none" />
            </div>
            <button type="submit" disabled={notifLoading}
              className="w-full bg-teal-800 text-white font-bold py-3 rounded-xl hover:bg-teal-900 disabled:opacity-60 transition-all flex items-center justify-center gap-2">
              {notifLoading
                ? <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                : <><FaPaperPlane /> {t('Notification পাঠান', 'Send Notification')}</>
              }
            </button>
          </form>
        </motion.div>

        {/* Bulk Email */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white border border-gray-200 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <FaEnvelope className="text-blue-700" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">{t('Bulk Email', 'Bulk Email')}</h3>
              <p className="text-xs text-gray-400">{t('Gmail এ পাঠাবে — .env এ EMAIL দিতে হবে', 'Sends via Gmail — needs EMAIL in .env')}</p>
            </div>
          </div>

          <ResultBanner result={emailResult} />

          <form onSubmit={sendEmail} className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{t('প্রাপক', 'Recipients')}</label>
              <RoleSelector value={emailForm.role} onChange={v => setEmailForm(f => ({ ...f, role: v }))} />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{t('Subject *', 'Subject *')}</label>
              <input required value={emailForm.subject} onChange={e => setEmailForm(f => ({ ...f, subject: e.target.value }))}
                placeholder={t('Email এর বিষয়', 'Email subject line')}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none"
                style={{ fontFamily: "'Hind Siliguri',sans-serif" }} />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{t('Email বার্তা *', 'Email Body *')}</label>
              <textarea required rows={5} value={emailForm.body} onChange={e => setEmailForm(f => ({ ...f, body: e.target.value }))}
                placeholder={t('Email এর বিস্তারিত লিখুন... (বাংলা সমর্থিত)', 'Write email body... (Bangla supported)')}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none resize-none"
                style={{ fontFamily: "'Hind Siliguri',sans-serif" }} />
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
              <p className="text-xs text-amber-700 font-medium">
                <FaExclamationTriangle className="inline align-[-2px]" /> {t('একবার email পাঠানো গেলে undo করা সম্ভব না। নিশ্চিত হয়ে পাঠান।', 'Once sent, emails cannot be undone. Send with caution.')}
              </p>
            </div>
            <button type="submit" disabled={emailLoading}
              className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 disabled:opacity-60 transition-all flex items-center justify-center gap-2">
              {emailLoading
                ? <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                : <><FaEnvelope /> {t('Email পাঠান', 'Send Email')}</>
              }
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
