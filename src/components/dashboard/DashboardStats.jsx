import React from 'react';

export default function DashboardStats({ stats }) {
  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      {stats.map(({ value, label, icon }) => (
        <div key={label} className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3">
          <span className="text-gray-900 text-xl">{icon}</span>
          <div>
            <p className="text-2xl font-extrabold text-gray-900">{value}</p>
            <p className="text-xs text-gray-500">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
