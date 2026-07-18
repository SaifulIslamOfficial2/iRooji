import React from 'react';
import { FaClipboardList } from 'react-icons/fa';
import StatusBadge from '../../ui/StatusBadge';

const STATUS_BN = { pending: 'বিচারাধীন', reviewed: 'পর্যালোচিত', accepted: 'গৃহীত', rejected: 'প্রত্যাখ্যাত' };

export default function ApplicationsTab({ lang, apps, loading }) {
  const t = (bn, en) => lang === 'bn' ? bn : en;

  if (loading) return <p className="text-gray-400 text-sm">{t('লোড হচ্ছে...', 'Loading...')}</p>;

  if (apps.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center text-gray-400">
        <FaClipboardList className="text-4xl mx-auto mb-3" />
        <p>{t('এখনও কোনো আবেদন নেই', 'No applications yet')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {apps.map((app) => (
        <div key={app._id} className="bg-white border border-gray-200 rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <p className="font-bold text-gray-900">{app.job?.title}</p>
            <p className="text-sm text-gray-500">{app.job?.district}</p>
          </div>
          <StatusBadge status={lang === 'bn' ? (STATUS_BN[app.status] || app.status) : app.status} />
        </div>
      ))}
    </div>
  );
}
