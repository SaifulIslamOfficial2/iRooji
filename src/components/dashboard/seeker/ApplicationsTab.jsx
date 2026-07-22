import React from 'react';
import { FaClipboardList, FaDownload } from 'react-icons/fa';
import StatusBadge from '../../ui/StatusBadge';

const STATUS_BN = { pending: 'বিচারাধীন', reviewed: 'পর্যালোচিত', accepted: 'গৃহীত', rejected: 'প্রত্যাখ্যাত' };

/**
 * Application accepted হলে "Download PDF" বাটন দেখায় — ক্লিক করলে
 * একটা সম্পূর্ণ আলাদা, ফাঁকা window-এ শুধু application-এর তথ্য দিয়ে
 * পরিষ্কার একটা document বানিয়ে print (Save as PDF) করা যায়।
 * এতে navbar/footer/button — কিছুই PDF-এ আসে না, শুধু আসল কাগজটাই আসে।
 */
// HTML-এ বসানোর আগে user data escape — title/নামে < > " & থাকলেও document ভাঙবে না
function esc(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function downloadApplicationPDF(app, user, lang) {
  const t = (bn, en) => (lang === 'bn' ? bn : en);
  const job = app.job || {};
  const emp = job.employer || {};
  const orgName = emp.orgName || emp.name || '—';
  const appliedDate = app.appliedAt
    ? new Date(app.appliedAt).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : '—';
  const today = new Date().toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<title>${t('আবেদনপত্র', 'Application Paper')} — ${esc(job.title)}</title>
<style>
  * { box-sizing: border-box; }
  body {
    font-family: 'Segoe UI', Arial, sans-serif;
    margin: 0; padding: 40px;
    color: #111827; background: #fff;
  }
  .header {
    display: flex; align-items: center; justify-content: space-between;
    border-bottom: 3px solid #0F766E; padding-bottom: 16px; margin-bottom: 28px;
  }
  .brand { font-size: 22px; font-weight: 800; color: #0F766E; }
  .brand span { color: #10B981; }
  .doc-label { font-size: 12px; font-weight: 700; color: #6B7280; letter-spacing: 1px; text-transform: uppercase; }
  .status-badge {
    display: inline-block; background: #ECFDF5; color: #0F766E; border: 1px solid #A7F3D0;
    font-weight: 700; font-size: 13px; padding: 6px 16px; border-radius: 999px; margin-bottom: 24px;
  }
  h1 { font-size: 22px; margin: 0 0 4px; color: #111827; }
  .org { font-size: 14px; color: #6B7280; margin-bottom: 24px; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
  td { padding: 10px 0; border-bottom: 1px solid #F3F4F6; font-size: 14px; vertical-align: top; }
  td.label { color: #6B7280; width: 180px; font-weight: 600; }
  td.value { color: #111827; font-weight: 700; }
  .footer { margin-top: 40px; padding-top: 16px; border-top: 1px solid #E5E7EB; font-size: 11px; color: #9CA3AF; text-align: center; }
  @media print { body { padding: 20px; } }
</style>
</head>
<body>
  <div class="header">
    <div class="brand">iR<span>ooji</span></div>
    <div class="doc-label">${t('আবেদন নিশ্চিতকরণ কাগজ', 'Application Confirmation')}</div>
  </div>

  <div class="status-badge">✓ ${t('আবেদন গৃহীত হয়েছে', 'Application Accepted')}</div>

  <h1>${esc(job.title)}</h1>
  <p class="org">${esc(orgName)}${job.district ? ' · ' + esc(job.district) : ''}</p>

  <table>
    <tr><td class="label">${t('আবেদনকারীর নাম', 'Applicant Name')}</td><td class="value">${esc(user?.name) || '—'}</td></tr>
    <tr><td class="label">${t('ফোন নম্বর', 'Phone')}</td><td class="value">${esc(user?.phone) || '—'}</td></tr>
    <tr><td class="label">${t('পদের নাম', 'Position')}</td><td class="value">${esc(job.title) || '—'}</td></tr>
    <tr><td class="label">${t('প্রতিষ্ঠান', 'Organization')}</td><td class="value">${esc(orgName)}</td></tr>
    <tr><td class="label">${t('জেলা', 'District')}</td><td class="value">${esc(job.district) || '—'}</td></tr>
    <tr><td class="label">${t('চাকরির ধরন', 'Job Type')}</td><td class="value">${esc(job.type) || '—'}</td></tr>
    <tr><td class="label">${t('বেতন', 'Salary')}</td><td class="value">${esc(job.salary) || '—'}</td></tr>
    <tr><td class="label">${t('আবেদনের তারিখ', 'Applied On')}</td><td class="value">${appliedDate}</td></tr>
    <tr><td class="label">${t('স্ট্যাটাস', 'Status')}</td><td class="value">${t('গৃহীত', 'Accepted')}</td></tr>
  </table>

  <div class="footer">
    ${t('জেনারেট করা হয়েছে', 'Generated on')} ${today} · iRooji.co<br/>
    ${t('এটি একটি স্বয়ংক্রিয়ভাবে তৈরি নিশ্চিতকরণ কাগজ।', 'This is an automatically generated confirmation document.')}
  </div>

  <script>
    window.onload = function () { window.print(); };
  </script>
</body>
</html>`;

  const win = window.open('', '_blank', 'width=800,height=1000');
  if (!win) return; // পপ-আপ ব্লক থাকলে চুপচাপ থামা, ক্র্যাশ নয়
  win.document.open();
  win.document.write(html);
  win.document.close();
}

export default function ApplicationsTab({ lang, apps, loading, user }) {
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
        <div key={app._id} className="bg-white border border-gray-200 rounded-2xl p-5 flex items-center justify-between gap-4 flex-wrap">
          <div className="min-w-0">
            <p className="font-bold text-gray-900">{app.job?.title}</p>
            <p className="text-sm text-gray-500">{app.job?.district}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {/* শুধু accepted application-এর জন্যই PDF ডাউনলোড দেখায় */}
            {app.status === 'accepted' && (
              <button
                onClick={() => downloadApplicationPDF(app, user, lang)}
                className="flex items-center gap-1.5 text-xs font-semibold text-teal-700 bg-teal-50 border border-teal-200 px-3 py-1.5 rounded-xl hover:bg-teal-100 transition-all"
              >
                <FaDownload className="text-[11px]" />
                {t('PDF ডাউনলোড', 'Download PDF')}
              </button>
            )}
            <StatusBadge status={lang === 'bn' ? (STATUS_BN[app.status] || app.status) : app.status} />
          </div>
        </div>
      ))}
    </div>
  );
}
