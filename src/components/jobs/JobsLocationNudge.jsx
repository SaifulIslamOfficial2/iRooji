import React from 'react';
import { FaMapMarkerAlt } from 'react-icons/fa';

export default function JobsLocationNudge({ lang, user, districtFilter }) {
  const tt = (bn, bl, en) => lang === 'bn' ? bn : lang === 'bl' ? bl : en;

  if (!user || ['admin','subadmin'].includes(user.role) || !user?.district || districtFilter !== user.district) return null;

  return (
    <div className="mb-4 inline-flex items-center gap-2 bg-[#ECFDF5] border border-[#e8fbc0] text-gray-900 px-4 py-2 rounded-lg text-sm font-bold">
      <FaMapMarkerAlt />
      {tt(
        `${user.district} জেলার চাকরি আগে দেখানো হচ্ছে`,
        `${user.district} jela r chakri age dekhano hochhe`,
        `Showing ${user.district} jobs first`,
      )}
    </div>
  );
}
