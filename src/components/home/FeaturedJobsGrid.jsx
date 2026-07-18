import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaBookmark, FaRegBookmark, FaMapMarkerAlt, FaClock, FaArrowRight } from 'react-icons/fa';
import { useLang } from '../../context/LangContext';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';

/**
 * FeaturedJobsGrid — demo landing page-এর hubohu job card design,
 * data আসে আসল backend থেকে (featured + latest jobs)।
 * Bookmark button আসল save-job API call করে।
 */
const COPY = {
  bn: { eyebrow: 'Featured jobs', title: 'এই সপ্তাহের সেরা চাকরিগুলো', sub: 'Admin-verified প্রতিষ্ঠান থেকে বাছাই করা নতুন নিয়োগ।',
        viewAll: 'সব চাকরি দেখুন', apply: 'Quick apply', urgent: 'জরুরি', daysLeft: 'দিন বাকি', negotiable: 'আলোচনাসাপেক্ষ' },
  en: { eyebrow: 'Featured jobs', title: "This week's best openings", sub: 'Fresh roles from admin-verified institutions.',
        viewAll: 'View all jobs', apply: 'Quick apply', urgent: 'Urgent', daysLeft: 'days left', negotiable: 'Negotiable' },
  bl: { eyebrow: 'Featured jobs', title: 'Ei shoptaher shera chakrigulo', sub: 'Admin-verified protishthan theke bachai kora notun niyog.',
        viewAll: 'Sob chakri dekhun', apply: 'Quick apply', urgent: 'Joruri', daysLeft: 'din baki', negotiable: 'Alochonashapekkhe' },
};

const LOGO_BGS = ['bg-teal-700', 'bg-emerald-600', 'bg-amber-500', 'bg-violet-600', 'bg-cyan-600', 'bg-sky-600'];

function daysLeft(deadline) {
  if (!deadline) return null;
  const d = Math.ceil((new Date(deadline) - Date.now()) / 86400000);
  return d > 0 ? d : null;
}

function JobCardDemo({ job, index, c, lang }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(!!user?.savedJobs?.includes?.(job._id));
  const [busy, setBusy]   = useState(false);

  const toggleSave = async () => {
    if (!user) return navigate('/login');
    if (busy) return;
    setBusy(true);
    try {
      await api.post(`/profile/save-job/${job._id}`);
      setSaved((s) => !s);
    } catch { /* ignore */ }
    setBusy(false);
  };

  const dl = daysLeft(job.deadline);
  const org = job.employer?.orgName || job.employer?.name || '';
  const initial = (org || job.title || 'i').trim().charAt(0);
  const tags = [job.jobType, job.employerType].filter(Boolean);
  const SavedIcon = saved ? FaBookmark : FaRegBookmark;

  return (
    <article className="group relative flex flex-col rounded-3xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-100">
      {job.isUrgent && (
        <span className="absolute -top-2.5 left-5 rounded-full px-2.5 py-0.5 text-xs font-bold text-white shadow-md"
          style={{ background: '#F59E0B' }}>
          {c.urgent}
        </span>
      )}
      <div className="flex items-start justify-between gap-3">
        <Link to={`/jobs/${job._id}`} className="flex items-center gap-3 min-w-0">
          <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-lg font-bold text-white overflow-hidden ${LOGO_BGS[index % LOGO_BGS.length]}`}>
            {job.image
              ? <img src={job.image} alt="" className="h-full w-full object-cover" />
              : initial}
          </span>
          <div className="min-w-0">
            <h3 className="font-bold leading-snug text-gray-900 group-hover:text-teal-700 truncate">{job.title}</h3>
            <p className="text-sm text-gray-500 truncate">{org}</p>
          </div>
        </Link>
        <button onClick={toggleSave} aria-label="Save job"
          className={`rounded-xl p-2 transition-colors shrink-0 ${saved ? 'bg-emerald-50 text-emerald-600' : 'text-gray-300 hover:bg-gray-50 hover:text-gray-500'}`}>
          <SavedIcon />
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-600">
          <FaMapMarkerAlt className="text-[10px]" />{job.district}
        </span>
        {tags.map((t) => (
          <span key={t} className="rounded-full bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-600">{t}</span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-gray-50 pt-4">
        <div className="min-w-0">
          <p className="font-extrabold text-gray-900 truncate">{job.salary || c.negotiable}</p>
          {dl && (
            <p className="inline-flex items-center gap-1 text-xs text-gray-400">
              <FaClock className="text-[10px]" />{dl} {c.daysLeft}
            </p>
          )}
        </div>
        <Link to={`/jobs/${job._id}`}
          className="rounded-xl px-4 py-2 text-sm font-semibold transition-all shrink-0"
          style={{ background: '#ECFDF5', color: '#0F766E' }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'linear-gradient(90deg, #0F766E, #10B981)'; e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = '#ECFDF5'; e.currentTarget.style.color = '#0F766E'; }}>
          {c.apply}
        </Link>
      </div>
    </article>
  );
}

export default function FeaturedJobsGrid({ featured = [], latest = [], totalVisibleJobs }) {
  const { lang } = useLang();
  const c = COPY[lang] || COPY.bn;

  // Featured আগে, তারপর latest দিয়ে ৬টা পূরণ (duplicate বাদ)
  const safeFeatured = Array.isArray(featured) ? featured : [];
  const safeLatest = Array.isArray(latest) ? latest : [];
  const seen = new Set();
  const jobs = [...safeFeatured, ...safeLatest].filter((j) => {
    if (!j?._id || seen.has(j._id)) return false;
    seen.add(j._id);
    return true;
  }).slice(0, 6);

  if (!jobs.length) return null;

  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wide"
              style={{ background: '#ECFDF5', color: '#0F766E', boxShadow: 'inset 0 0 0 1px #A7F3D0' }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#10B981' }} />
              {c.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">{c.title}</h2>
            <p className="mt-3 max-w-2xl text-base" style={{ color: '#6B7280' }}>{c.sub}</p>
          </div>
          <Link to="/jobs" className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:text-emerald-600">
            {c.viewAll}{totalVisibleJobs ? ` (${totalVisibleJobs}+)` : ''} <FaArrowRight className="text-xs" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((j, i) => <JobCardDemo key={j._id} job={j} index={i} c={c} lang={lang} />)}
        </div>
      </div>
    </section>
  );
}
