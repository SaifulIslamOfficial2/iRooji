import React, { useState, useEffect } from 'react';
import { FaBell } from 'react-icons/fa';
import usePushNotification from '../hooks/usePushNotification';

export default function PushNotifBanner() {
  const { isSupported, permission, requestPermission } = usePushNotification();
  const [dismissed, setDismissed] = useState(
    () => localStorage.getItem('notif_dismissed') === '1'
  );
  const [asking, setAsking] = useState(false);

  if (!isSupported || permission === 'granted' || permission === 'denied' || dismissed) return null;

  async function handleAllow() {
    setAsking(true);
    await requestPermission();
    setAsking(false);
    setDismissed(true);
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-sm z-50">
      <div className="bg-emerald-700 text-white rounded-2xl p-4 shadow-xl flex items-start gap-3">
        <span className="text-2xl flex-shrink-0"><FaBell className="inline align-[-2px]" /></span>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm">Push Notification চালু করুন</p>
          <p className="text-emerald-200 text-xs mt-0.5">নতুন চাকরির আপডেট সঙ্গে সঙ্গে পাবেন</p>
          <div className="flex gap-2 mt-3">
            <button
              onClick={handleAllow}
              disabled={asking}
              className="px-3 py-1.5 bg-white text-emerald-700 rounded-lg text-xs font-semibold hover:bg-emerald-50 transition-colors disabled:opacity-70"
            >
              {asking ? 'অপেক্ষা করুন...' : 'চালু করুন'}
            </button>
            <button
              onClick={() => { setDismissed(true); localStorage.setItem('notif_dismissed', '1'); }}
              className="px-3 py-1.5 text-emerald-200 text-xs hover:text-white transition-colors"
            >
              পরে করব
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
