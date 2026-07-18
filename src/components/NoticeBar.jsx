import React, { useState } from 'react';
import { FaBullhorn, FaTimes } from 'react-icons/fa';
import { useSettings } from '../context/SettingsContext';

/**
 * NoticeBar — admin panel-এর "Site Notice" সাইটের একদম উপরে দেখায়।
 * Admin panel → Site Settings → Notice চালু/বন্ধ + লেখা বদলানো যায়।
 */
export default function NoticeBar() {
  const { siteNotice, siteNoticeEnabled } = useSettings();
  const [dismissed, setDismissed] = useState(false);

  if (!siteNoticeEnabled || !siteNotice?.trim() || dismissed) return null;

  return (
    <div className="relative z-50 text-center text-sm font-semibold text-white px-10 py-2.5"
      style={{ background: 'linear-gradient(90deg, #0F766E, #10B981)' }}>
      <FaBullhorn className="inline mr-2 text-xs" />
      {siteNotice}
      <button onClick={() => setDismissed(true)} aria-label="Dismiss notice"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 transition-colors hover:bg-white/15">
        <FaTimes className="text-xs" />
      </button>
    </div>
  );
}
