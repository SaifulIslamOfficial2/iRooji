import React from 'react';
import VerifiedBadge from './VerifiedBadge';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaClock, FaBriefcase, FaBookmark, FaRegBookmark, FaFire, FaMoneyBillWave, FaMosque, FaStar} from 'react-icons/fa';
import { useLang } from '../context/LangContext';
import useCategories from '../hooks/useCategories';

export default function JobCard({ job, saved, onSave, compact = false }) {
  const { lang } = useLang();
  const cats = useCategories();
  if (!job) return null;

  const isExpired = job.deadline && new Date(job.deadline) < new Date();

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={`group bg-white rounded-3xl border transition-all duration-300 overflow-hidden ${compact ? 'p-4' : 'p-5 sm:p-6'}`}
      style={{ borderColor: '#E5E7EB', boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.04)' }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = '#10B981'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.08)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = '#E5E7EB'; e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.04)'; }}>

      <div className="flex items-start justify-between gap-3 mb-4">
        {/* Avatar */}
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden"
          style={{ background: '#ECFDF5', border: '1px solid #E5E7EB' }}>
          {job.employer?.profilePic
            ? <img referrerPolicy="no-referrer" src={job.employer.profilePic} alt="" className="w-full h-full object-cover" />
            : <span className="text-xl"><FaMosque className="inline align-[-2px]" /></span>}
        </div>

        <div className="flex-1 min-w-0">
          <Link to={`/jobs/${job._id}`}>
            <h3 className="font-bold leading-snug line-clamp-2 mb-0.5 text-base transition-colors"
              style={{ color: '#111827' }}
              onMouseEnter={e => e.target.style.color = '#0F766E'}
              onMouseLeave={e => e.target.style.color = '#111827'}>
              {job.title}
            </h3>
          </Link>
          <p className="text-sm truncate" style={{ color: '#6B7280' }}>
            <span className="inline-flex items-center gap-1">
              {job.employer?.orgName || job.employer?.name || '—'}
              {job.employer?.isVerified && <VerifiedBadge size="sm" />}
            </span>
          </p>
        </div>

        {onSave && (
          <button onClick={() => onSave(job._id)}
            className="shrink-0 p-2 rounded-xl transition-all"
            style={{ color: saved ? '#0F766E' : '#9CA3AF' }}>
            {saved ? <FaBookmark /> : <FaRegBookmark />}
          </button>
        )}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {job.isUrgent && (
          <span className="text-xs font-bold px-2.5 py-1 rounded-full"
            style={{ background: 'linear-gradient(135deg, #0F766E, #10B981)', color: '#ffffff' }}>
            <FaFire className="inline align-[-2px]" /> {lang === 'bn' ? 'জরুরি' : 'Urgent'}
          </span>
        )}
        {job.featured && (
          <span className="text-xs font-bold px-2.5 py-1 rounded-full"
            style={{ background: '#134E4A', color: 'white' }}>
            <FaStar className="inline align-[-2px]" /> {lang === 'bn' ? 'ফিচার্ড' : 'Featured'}
          </span>
        )}
        {job.jobType && (
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full border"
            style={{ background: '#F9FAFB', color: '#6B7280', borderColor: '#E5E7EB' }}>
            {job.jobType}
          </span>
        )}
        {job.category && (
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full border"
            style={{ background: '#F9FAFB', color: '#6B7280', borderColor: '#E5E7EB' }}>
            {cats.labelOf(job.category, lang)}
          </span>
        )}
      </div>

      {/* Meta */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs mb-4" style={{ color: '#6B7280' }}>
        {job.district && (
          <span className="flex items-center gap-1">
            <FaMapMarkerAlt style={{ color: '#10B981' }} /> {job.district}
          </span>
        )}
        {job.salary && (
          <span className="flex items-center gap-1 font-bold" style={{ color: '#111827' }}>
            <FaMoneyBillWave className="inline align-[-2px]" /> {job.salary}
          </span>
        )}
        {job.createdAt && (
          <span className="flex items-center gap-1">
            <FaClock style={{ color: '#D1D5DB' }} />
            {Math.max(0, Math.floor((Date.now() - new Date(job.createdAt)) / 86400000))}d ago
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4" style={{ borderTop: '1px solid #F9FAFB' }}>
        {isExpired
          ? <span className="text-xs font-semibold" style={{ color: '#ef4444' }}>Expired</span>
          : job.deadline
            ? <span className="text-xs" style={{ color: '#9CA3AF' }}>
                {lang === 'bn' ? 'শেষ তারিখ:' : 'Deadline:'} {new Date(job.deadline).toLocaleDateString('bn-BD')}
              </span>
            : <span className="text-xs font-semibold" style={{ color: '#0F766E' }}>
                {lang === 'bn' ? 'চলমান' : 'Open'}
              </span>
        }
        <Link to={`/jobs/${job._id}`}
          className="text-sm font-bold flex items-center gap-1 transition-all group/link"
          style={{ color: '#111827' }}>
          {lang === 'bn' ? 'দেখুন' : 'View'}
          <span className="group-hover/link:translate-x-0.5 transition-transform inline-block">→</span>
        </Link>
      </div>
    </motion.div>
  );
}
