import React from 'react';
import { FaCheckCircle, FaPhoneAlt, FaUsers } from 'react-icons/fa';

export default function TrustBadges({ lang }) {
  const badges = [
    [<FaCheckCircle />, lang === 'bn' ? 'ফ্রি ও যাচাইকৃত চাকরি' : lang === 'bl' ? 'Free o verified chakri' : 'Free and verified jobs'],
    [<FaPhoneAlt />,   lang === 'bn' ? 'সরাসরি যোগাযোগ' : lang === 'bl' ? 'Sorasori jogajog' : 'Direct employer contact'],
    [<FaUsers />,      lang === 'bn' ? 'প্রার্থী ও প্রতিষ্ঠান একসাথে' : lang === 'bl' ? 'Prarthi o protishthan ekosathe' : 'Candidates and employers together'],
  ];

  return (
    <section className="bg-white" style={{ borderBottom: '1px solid #E5E7EB' }}>
      <div className="max-w-6xl mx-auto px-5 py-5 grid sm:grid-cols-3 gap-4">
        {badges.map(([icon, label]) => (
          <div key={label} className="flex items-center gap-3 text-sm font-bold" style={{ color: '#111827' }}>
            <span className="w-10 h-10 rounded-xl flex items-center justify-center text-base"
              style={{ background: 'linear-gradient(135deg, #0F766E, #10B981)', color: '#ffffff' }}>
              {icon}
            </span>
            {label}
          </div>
        ))}
      </div>
    </section>
  );
}
