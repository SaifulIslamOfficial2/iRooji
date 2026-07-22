import React, { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  FaUsers, FaEye, FaChartBar, FaCalendarDay,
  FaCalendarWeek, FaGlobe, FaSync,
  FaMapMarkerAlt, FaShareAlt, FaMobileAlt,
} from 'react-icons/fa';
import api from '../utils/api';

// tiny bar chart (pure CSS, no extra lib needed)
function MiniBarChart({ data, valueKey, label }) {
  const max = Math.max(...data.map(d => d[valueKey]), 1);
  return (
    <div>
      <div className="flex items-end gap-1 h-24">
        {data.map((d, i) => (
          <div key={i} className="flex-1 flex flex-col items-center justify-end gap-0.5 group relative">
            <div
              className="w-full rounded-t-sm bg-[#10B981] group-hover:bg-teal-800 transition-all cursor-default"
              style={{ height: `${(d[valueKey] / max) * 100}%`, minHeight: d[valueKey] > 0 ? 3 : 0 }}
            />
            {/* tooltip */}
            <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
              {d.label}: {d[valueKey]}
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-1 mt-1">
        {data.map((d, i) => (
          <div key={i} className="flex-1 text-center text-[9px] text-gray-400 truncate">{d.label}</div>
        ))}
      </div>
      <p className="text-xs text-gray-400 mt-1 text-center">{label}</p>
    </div>
  );
}

// Job Stats bars (Category & District)
function JobStatsSection({ jobStats, lang }) {
  const t = (bn, en) => lang === 'bn' ? bn : en;
  const categoryLabels = {
    masjid: 'মসজিদ', madrasha: 'মাদ্রাসা',
    publishing: 'ইসলামিক প্রকাশনী', ngo: 'ইসলামিক NGO', tuition: 'টিউশন',
  };

  if (!jobStats.byCategory.length && !jobStats.byDistrict.length) return null;

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {jobStats.byCategory.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-2xl p-5">
          <h3 className="font-bold text-gray-900 mb-4 text-sm">
            {t('ক্যাটাগরি অনুযায়ী চাকরি', 'Jobs by Category')}
          </h3>
          <div className="space-y-2.5">
            {jobStats.byCategory.map(({ _id, count }) => {
              const maxVal = jobStats.byCategory[0]?.count || 1;
              const lbl = lang === 'bn' ? (categoryLabels[_id] || _id) : _id;
              return (
                <div key={_id}>
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span className="font-medium capitalize">{lbl}</span>
                    <span className="font-bold">{count}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#10B981] rounded-full transition-all"
                      style={{ width: `${(count / maxVal) * 100}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {jobStats.byDistrict.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-2xl p-5">
          <h3 className="font-bold text-gray-900 mb-4 text-sm">
            {t('জেলা অনুযায়ী চাকরি (শীর্ষ ১০)', 'Jobs by District (Top 10)')}
          </h3>
          <div className="space-y-2.5">
            {jobStats.byDistrict.map(({ _id, count }) => {
              const maxVal = jobStats.byDistrict[0]?.count || 1;
              return (
                <div key={_id}>
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span className="font-medium">{_id}</span>
                    <span className="font-bold">{count}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full transition-all"
                      style={{ width: `${(count / maxVal) * 100}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// Generic horizontal bar list — sources / devices / locations-এ ব্যবহার হয়
function BarList({ rows, nameKey = 'name', valueKey = 'visitors', suffix = '' }) {
  if (!rows?.length) return <p className="text-center text-gray-400 py-6 text-sm">No data yet</p>;
  const max = rows[0]?.[valueKey] || 1;
  return (
    <div className="space-y-2.5">
      {rows.map((r, i) => (
        <div key={i}>
          <div className="flex justify-between text-xs text-gray-600 mb-1">
            <span className="font-medium truncate">{r[nameKey]}</span>
            <span className="font-bold shrink-0 ml-2">{r[valueKey]}{suffix}</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-[#10B981] rounded-full transition-all"
              style={{ width: `${Math.round((r[valueKey] / max) * 100)}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function StatCard({ icon, value, label, sub, color = 'primary' }) {
  const colors = {
    primary: 'bg-[#ECFDF5] text-gray-900 border-[#f0fde0]',
    green:   'bg-green-50 text-green-700 border-green-100',
    amber:   'bg-amber-50 text-amber-700 border-amber-100',
    blue:    'bg-blue-50 text-blue-700 border-blue-100',
  };
  return (
    <motion.div whileHover={{ y: -2 }}
      className={`rounded-2xl border p-5 ${colors[color]}`}>
      <div className="text-xl mb-2">{icon}</div>
      <div className="text-2xl font-extrabold">{value ?? '—'}</div>
      <div className="text-sm font-semibold mt-0.5">{label}</div>
      {sub && <div className="text-xs mt-1 opacity-70">{sub}</div>}
    </motion.div>
  );
}

export default function AnalyticsTab({ lang }) {
  const [summary,  setSummary]  = useState(null);
  const [daily7,   setDaily7]   = useState([]);
  const [daily30,  setDaily30]  = useState([]);
  const [topPages, setTopPages] = useState([]);
  const [roles,    setRoles]    = useState({});
  const [loading,  setLoading]  = useState(true);
  const [jobStats, setJobStats] = useState({ byCategory: [], byDistrict: [] });
  const [sources,  setSources]  = useState(null);
  const [devices,  setDevices]  = useState(null);
  const [locs,     setLocs]     = useState(null);
  const [range,    setRange]    = useState(7);

  const t = (bn, en) => lang === 'bn' ? bn : en;

  const load = useCallback(async () => {
    setLoading(true);
    try {
      // FIX: destructure all 6 results — jobStatsRes was missing before
      const [sumRes, d7Res, d30Res, pagesRes, rolesRes, jobStatsRes, srcRes, devRes, locRes] = await Promise.all([
        api.get('/analytics/summary'),
        api.get('/analytics/daily?days=7'),
        api.get('/analytics/daily?days=30'),
        api.get('/analytics/top-pages?limit=10'),
        api.get('/analytics/user-roles'),
        api.get('/analytics/job-stats').catch(() => ({ data: { byCategory: [], byDistrict: [] } })),
        api.get('/analytics/sources?days=30').catch(() => ({ data: null })),
        api.get('/analytics/devices?days=30').catch(() => ({ data: null })),
        api.get('/analytics/locations?days=30').catch(() => ({ data: null })),
      ]);
      setSummary(sumRes.data);
      setJobStats(jobStatsRes.data || { byCategory: [], byDistrict: [] });
      setDaily7(d7Res.data);
      setDaily30(d30Res.data);
      setTopPages(pagesRes.data);
      setRoles(rolesRes.data);
      setSources(srcRes.data);
      setDevices(devRes.data);
      setLocs(locRes.data);
    } catch (err) {
      console.error('Analytics load error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-gray-400">
        <div className="w-8 h-8 border-4 border-teal-700 border-t-transparent rounded-full animate-spin mr-3" />
        {t('লোড হচ্ছে...', 'Loading analytics...')}
      </div>
    );
  }

  const chartData = range === 7 ? daily7 : daily30;
  const totalUsers = (roles.seeker || 0) + (roles.employer || 0) + (roles.admin || 0);

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-extrabold text-gray-900">
            {t('ট্রাফিক ও ব্যবহারকারী বিশ্লেষণ', 'Traffic & User Analytics')}
          </h2>
          <p className="text-sm text-gray-400 mt-0.5">
            {t('রিয়েল টাইম পেজ ভিজিট ও ইউজার ডেটা', 'Real-time page visits and user data')}
          </p>
        </div>
        <button onClick={load}
          className="flex items-center gap-2 text-xs font-semibold text-gray-900 bg-[#ECFDF5] border border-[#e8fbc0] px-3 py-2 rounded-xl hover:bg-[#ECFDF5] transition-all">
          <FaSync /> {t('রিফ্রেশ', 'Refresh')}
        </button>
      </div>

      {/* Summary stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={<FaUsers />} value={summary?.totalUsers}
          label={t('মোট ইউজার', 'Total Users')}
          sub={`+${summary?.newUsersToday || 0} ${t('আজ', 'today')}`} color="primary" />
        <StatCard icon={<FaGlobe />} value={summary?.uniqueVisitorsTotal}
          label={t('মোট ভিজিটর', 'Total Visitors')}
          sub={`${summary?.uniqueVisitorsToday || 0} ${t('আজ', 'today')}`} color="blue" />
        <StatCard icon={<FaEye />} value={summary?.totalViews}
          label={t('মোট পেজ ভিউ', 'Total Page Views')}
          sub={`${summary?.todayViews || 0} ${t('আজ', 'today')}`} color="green" />
        <StatCard icon={<FaCalendarWeek />} value={summary?.weekViews}
          label={t('এই সপ্তাহ ভিউ', 'This Week Views')}
          sub={`${summary?.uniqueVisitorsWeek || 0} ${t('ভিজিটর', 'visitors')}`} color="amber" />
      </div>

      {/* User role breakdown */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5">
        <h3 className="font-extrabold text-gray-800 mb-4 flex items-center gap-2">
          <FaUsers className="text-[#0F766E]" />
          {t('ইউজার বিভাজন', 'User Breakdown')}
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {[
            { role: 'seeker',   label: t('চাকরিপ্রার্থী', 'Seekers'),   color: 'bg-green-100 text-green-700' },
            { role: 'employer', label: t('নিয়োগকর্তা',   'Employers'), color: 'bg-blue-100 text-blue-700'  },
            { role: 'admin',    label: t('অ্যাডমিন',      'Admins'),    color: 'bg-red-100 text-red-700'    },
          ].map(({ role, label, color }) => {
            const count = roles[role] || 0;
            const pct   = totalUsers > 0 ? Math.round((count / totalUsers) * 100) : 0;
            return (
              <div key={role} className={`rounded-xl p-4 ${color}`}>
                <div className="text-xl font-extrabold">{count}</div>
                <div className="text-sm font-semibold">{label}</div>
                <div className="text-xs mt-1 opacity-70">{pct}%</div>
                <div className="mt-2 h-1.5 bg-black/10 rounded-full">
                  <div className="h-full bg-current rounded-full opacity-50" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Daily chart */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-extrabold text-gray-800 flex items-center gap-2">
            <FaChartBar className="text-[#0F766E]" />
            {t('দৈনিক ট্রাফিক', 'Daily Traffic')}
          </h3>
          <div className="flex gap-1">
            {[7, 30].map(d => (
              <button key={d} onClick={() => setRange(d)}
                className={`text-xs px-3 py-1.5 rounded-xl font-semibold border transition-all ${
                  range === d
                    ? 'bg-teal-800 text-white border-teal-700'
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}>
                {d === 7 ? t('৭ দিন', '7 Days') : t('৩০ দিন', '30 Days')}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase mb-3">
              {t('পেজ ভিউ', 'Page Views')}
            </p>
            <MiniBarChart data={chartData} valueKey="views"
              label={t(`গত ${range} দিনের ভিউ`, `Views over last ${range} days`)} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase mb-3">
              {t('ইউনিক ভিজিটর', 'Unique Visitors')}
            </p>
            <MiniBarChart data={chartData} valueKey="visitors"
              label={t(`গত ${range} দিনের ভিজিটর`, `Visitors over last ${range} days`)} />
          </div>
        </div>

        {range === 7 && (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-2 text-xs text-gray-400 font-semibold">{t('তারিখ', 'Date')}</th>
                  <th className="text-right py-2 text-xs text-gray-400 font-semibold">{t('ভিউ', 'Views')}</th>
                  <th className="text-right py-2 text-xs text-gray-400 font-semibold">{t('ভিজিটর', 'Visitors')}</th>
                </tr>
              </thead>
              <tbody>
                {[...daily7].reverse().map((d, i) => (
                  <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-2 font-medium text-gray-700">{d.label}</td>
                    <td className="py-2 text-right font-bold text-gray-900">{d.views}</td>
                    <td className="py-2 text-right text-gray-500">{d.visitors}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Top pages */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5">
        <h3 className="font-extrabold text-gray-800 mb-4 flex items-center gap-2">
          <FaCalendarDay className="text-[#0F766E]" />
          {t('সর্বাধিক ভিজিট করা পেজ', 'Most Visited Pages')}
        </h3>
        {topPages.length === 0 ? (
          <p className="text-center text-gray-400 py-8 text-sm">
            {t('এখনো কোনো ডেটা নেই', 'No data yet')}
          </p>
        ) : (
          <div className="space-y-2">
            {topPages.map((p, i) => {
              const maxViews = topPages[0]?.views || 1;
              const pct = Math.round((p.views / maxViews) * 100);
              return (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-xs font-bold text-gray-400 w-5 shrink-0">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold text-gray-800 truncate">{p.page || '/'}</span>
                      <span className="text-xs text-gray-500 shrink-0 ml-2">
                        {p.views} {t('ভিউ', 'views')} · {p.visitors} {t('ভিজিটর', 'visitors')}
                      </span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full">
                      <div className="h-full bg-[#10B981] rounded-full transition-all"
                        style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── কোথা থেকে visitor আসছে (দেশ / শহর) ── */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5">
        <h3 className="font-extrabold text-gray-800 mb-1 flex items-center gap-2">
          <FaMapMarkerAlt className="text-[#0F766E]" />
          {t('ভিজিটর কোথা থেকে আসছে', 'Visitor Locations')}
        </h3>
        <p className="text-xs text-gray-400 mb-4">{t('গত ৩০ দিন · IP থেকে দেশ/শহর', 'Last 30 days · country/city from IP')}</p>
        {locs && locs.available === false ? (
          <div className="bg-amber-50 border border-amber-200 text-amber-700 rounded-xl p-4 text-sm">
            {locs.message}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase mb-3">{t('দেশ', 'Countries')}</p>
              <BarList rows={locs?.countries} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase mb-3">{t('শহর', 'Cities')}</p>
              <BarList rows={locs?.cities} />
            </div>
          </div>
        )}
        {locs?.unknown > 0 && (
          <p className="text-[11px] text-gray-400 mt-3">
            {locs.unknown} {t('জন visitor-এর location শনাক্ত করা যায়নি (local/private IP)', 'visitors could not be located (local/private IP)')}
          </p>
        )}
      </div>

      {/* ── কোন app/site থেকে আসছে + কোন device ── */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-2xl p-5">
          <h3 className="font-extrabold text-gray-800 mb-1 flex items-center gap-2">
            <FaShareAlt className="text-[#0F766E]" />
            {t('ট্রাফিক সোর্স', 'Traffic Sources')}
          </h3>
          <p className="text-xs text-gray-400 mb-4">
            {t('কোন app বা website থেকে visitor এসেছে (গত ৩০ দিন)', 'Which app or website visitors came from (last 30 days)')}
          </p>
          <BarList rows={sources?.rows} nameKey="source" />
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-5">
          <h3 className="font-extrabold text-gray-800 mb-1 flex items-center gap-2">
            <FaMobileAlt className="text-[#0F766E]" />
            {t('ডিভাইস', 'Devices')}
          </h3>
          <p className="text-xs text-gray-400 mb-4">
            {t('Mobile / Desktop / Tablet + অপারেটিং সিস্টেম', 'Mobile / Desktop / Tablet + operating system')}
          </p>
          <div className="grid grid-cols-2 gap-5">
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase mb-3">{t('ডিভাইস', 'Device')}</p>
              <BarList rows={devices?.devices} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase mb-3">OS</p>
              <BarList rows={devices?.os} />
            </div>
          </div>
        </div>
      </div>

      {/* Job Stats — Category & District (separate component, correct scope) */}
      <JobStatsSection jobStats={jobStats} lang={lang} />

    </div>
  );
}
