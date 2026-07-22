import React, { useState } from 'react';
import { FaBell, FaTimes } from 'react-icons/fa';
import usePushNotification from '../hooks/usePushNotification';
import { useLang } from '../context/LangContext';

/**
 * PushNotifBanner — bottom-LEFT-এ দেখায়, যাতে bottom-right-এর
 * AI chatbot button-এর সাথে কখনো overlap না হয়।
 * z-40 রাখা হয়েছে (chatbot z-50) — chatbot সবসময় উপরে থাকবে।
 */
export default function PushNotifBanner() {
  const { isSupported, permission, requestPermission } = usePushNotification();
  const { lang } = useLang();
  const [dismissed, setDismissed] = useState(
    () => localStorage.getItem('notif_dismissed') === '1'
  );
  const [asking, setAsking] = useState(false);

  if (!isSupported || permission === 'granted' || permission === 'denied' || dismissed) return null;

  const c = {
    bn: { title: 'Push Notification চালু করুন', sub: 'নতুন চাকরির আপডেট সঙ্গে সঙ্গে পাবেন', on: 'চালু করুন', wait: 'অপেক্ষা করুন...', later: 'পরে করব' },
    en: { title: 'Turn on Push Notifications', sub: 'Get instant updates on new jobs',       on: 'Turn on',   wait: 'Please wait...',   later: 'I will do it later' },
    bl: { title: 'Push Notification chalu korun', sub: 'Notun chakrir update sathe sathe paben', on: 'Chalu korun', wait: 'Opekkha korun...', later: 'Pore korbo' },
  }[lang] || { title: 'Push Notification চালু করুন', sub: 'নতুন চাকরির আপডেট সঙ্গে সঙ্গে পাবেন', on: 'চালু করুন', wait: 'অপেক্ষা করুন...', later: 'পরে করব' };

  function dismiss() {
    setDismissed(true);
    localStorage.setItem('notif_dismissed', '1');
  }

  async function handleAllow() {
    setAsking(true);
    await requestPermission();
    setAsking(false);
    dismiss();
  }

  return (
    /* bottom-left + right side খালি রাখা — chatbot (bottom-right) কখনো ঢাকা পড়বে না */
    <div className="fixed bottom-4 left-4 z-40 w-[calc(100vw-7rem)] max-w-sm">
      <div className="bg-emerald-700 text-white rounded-2xl p-4 shadow-xl flex items-start gap-3">
        <span className="text-2xl flex-shrink-0"><FaBell className="inline align-[-2px]" /></span>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm">{c.title}</p>
          <p className="text-emerald-200 text-xs mt-0.5">{c.sub}</p>
          <div className="flex gap-2 mt-3">
            <button
              onClick={handleAllow}
              disabled={asking}
              className="px-3 py-1.5 bg-white text-emerald-700 rounded-lg text-xs font-semibold hover:bg-emerald-50 transition-colors disabled:opacity-70"
            >
              {asking ? c.wait : c.on}
            </button>
            <button
              onClick={dismiss}
              className="px-3 py-1.5 text-emerald-200 text-xs hover:text-white transition-colors"
            >
              {c.later}
            </button>
          </div>
        </div>
        <button onClick={dismiss} aria-label="Close"
          className="flex-shrink-0 text-emerald-200 hover:text-white transition-colors">
          <FaTimes />
        </button>
      </div>
    </div>
  );
}
