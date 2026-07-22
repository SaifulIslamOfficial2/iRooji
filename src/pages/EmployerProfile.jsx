import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaBriefcase,
  FaBuilding, FaArrowLeft, FaCheckCircle, FaStar,
} from 'react-icons/fa';
import { useLang } from '../context/LangContext';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

function StarRating({ value, onChange, readonly = false, size = 'text-base' }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(star => (
        <button key={star} type="button"
          disabled={readonly}
          onClick={() => !readonly && onChange?.(star)}
          onMouseEnter={() => !readonly && setHover(star)}
          onMouseLeave={() => !readonly && setHover(0)}
          className={`${size} transition-colors ${readonly ? 'cursor-default' : 'cursor-pointer'} ${
            star <= (hover || value) ? 'text-amber-400' : 'text-gray-200'
          }`}>
          <FaStar />
        </button>
      ))}
    </div>
  );
}

export default function EmployerProfile() {
  const { id }       = useParams();
  const { lang }     = useLang();
  const { user }     = useAuth();
  const navigate     = useNavigate();
  const [employer, setEmployer] = useState(null);
  const [jobs, setJobs]         = useState([]);
  const [loading, setLoading]   = useState(true);
  const [notFound, setNotFound] = useState(false);

  // Reviews
  const [reviews, setReviews]       = useState([]);
  const [avgRating, setAvgRating]   = useState(0);
  const [myRating, setMyRating]     = useState(0);
  const [myComment, setMyComment]   = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [reviewMsg, setReviewMsg]   = useState('');

  useEffect(() => {
    // id পাল্টালে আগের employer-এর leftover state (notFound সহ) reset করা দরকার,
    // নাহলে আগে একটা invalid id দেখার পর valid employer-এ গেলেও "Not Found" আটকে থাকে
    setLoading(true);
    setNotFound(false);
    setEmployer(null);
    setJobs([]);
    setReviews([]);
    setAvgRating(0);
    setMyRating(0);
    setMyComment('');
    setReviewMsg('');

    const fetchAll = async () => {
      try {
        const [empRes, jobsRes, reviewRes] = await Promise.all([
          api.get(`/profile/user/${id}`),
          api.get(`/jobs?employerId=${id}&status=approved&limit=20`),
          api.get(`/reviews/${id}`),
        ]);
        setEmployer(empRes.data);
        setJobs(jobsRes.data?.jobs || []);
        setReviews(reviewRes.data?.reviews || []);
        setAvgRating(reviewRes.data?.average || 0);
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [id]);

  const submitReview = async () => {
    if (!myRating) return;
    setSubmitting(true);
    setReviewMsg('');
    try {
      await api.post(`/reviews/${id}`, { rating: myRating, comment: myComment });
      const { data } = await api.get(`/reviews/${id}`);
      setReviews(data.reviews || []);
      setAvgRating(data.average || 0);
      setReviewMsg(lang === 'bn' ? 'রিভিউ সফলভাবে জমা হয়েছে!' : 'Review submitted!');
    } catch (err) {
      setReviewMsg(err.response?.data?.message || (lang === 'bn' ? 'ত্রুটি হয়েছে' : 'Error submitting review'));
    } finally {
      setSubmitting(false);
    }
  };

  const t = (bn, en) => lang === 'bn' ? bn : en;

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-10 h-10 border-4 border-[#e8fbc0] border-t-primary-600 rounded-full animate-spin" />
    </div>
  );

  if (notFound) return (
    <div className="max-w-2xl mx-auto px-5 py-20 text-center">
      <FaBuilding className="text-5xl text-gray-200 mx-auto mb-4" />
      <h1 className="text-xl font-bold text-gray-700 mb-2">{t('নিয়োগকর্তা পাওয়া যায়নি', 'Employer not found')}</h1>
      <Link to="/jobs" className="text-gray-900 font-semibold hover:underline">{t('← সব চাকরি দেখুন', '← Browse Jobs')}</Link>
    </div>
  );

  const initials = employer.name?.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
  const approvedJobs = jobs.filter(j => j.status === 'approved' || !j.status);

  return (
    <div className="fade-in">
      {/* Banner */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-700 to-primary-500 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="relative max-w-5xl mx-auto px-5 py-12">
          <button onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white/70 hover:text-white text-sm mb-8 transition-colors">
            <FaArrowLeft /> {t('ফিরে যান', 'Go Back')}
          </button>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Logo / avatar */}
            <div className="w-24 h-24 rounded-3xl overflow-hidden border-4 border-white/30 flex-shrink-0 shadow-xl">
              {employer.profilePic ? (
                <img referrerPolicy="no-referrer" src={employer.profilePic} alt={employer.orgName || employer.name}
                  className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-white/20 backdrop-blur flex items-center justify-center text-3xl font-extrabold text-white">
                  {initials}
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h1 className="text-2xl md:text-3xl font-extrabold" style={{ fontFamily: "'Hind Siliguri',sans-serif" }}>
                  {employer.orgName || employer.name}
                </h1>
                {employer.isActive && (
                  <span className="inline-flex items-center gap-1.5 bg-green-400/20 text-green-200 text-xs font-bold px-3 py-1 rounded-full border border-green-400/30">
                    <FaCheckCircle className="text-green-300" /> {t('যাচাইকৃত', 'Verified')}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
                {employer.orgType && (
                  <span className="flex items-center gap-1.5">
                    <FaBuilding className="text-white/60" /> {employer.orgType}
                  </span>
                )}
                {employer.district && (
                  <span className="flex items-center gap-1.5">
                    <FaMapMarkerAlt className="text-white/60" /> {employer.district}
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <FaBriefcase className="text-white/60" /> {approvedJobs.length} {t('টি চাকরি', 'Jobs')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Cover-এর নিচের নতুন design — approved mockup অনুযায়ী ═══ */}
      <div className="max-w-5xl mx-auto px-5 pb-12">

        {/* Stat strip — cover-এর গায়ে অর্ধেক উঠে থাকা ৩টা card */}
        <div className="grid grid-cols-3 gap-3 -mt-8 relative z-10 mb-8">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-gray-200 rounded-2xl px-3 py-3.5 text-center shadow-sm">
            <p className="text-xl font-extrabold text-gray-900">{approvedJobs.length}</p>
            <p className="text-xs text-gray-500 mt-0.5">{t('সক্রিয় চাকরি', 'Active jobs')}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
            className="bg-white border border-gray-200 rounded-2xl px-3 py-3.5 text-center shadow-sm">
            <p className="text-xl font-extrabold text-gray-900 flex items-center justify-center gap-1.5">
              {reviews.length ? avgRating : '—'}
              {reviews.length > 0 && <FaStar className="text-amber-400 text-sm" />}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">
              {t('রেটিং', 'Rating')}{reviews.length ? ` (${reviews.length})` : ''}
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="bg-white border border-gray-200 rounded-2xl px-3 py-3.5 text-center shadow-sm">
            <p className="text-xl font-extrabold text-gray-900">
              {new Date(employer.createdAt).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { month: 'short', year: 'numeric' })}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">{t('যোগদান', 'Member since')}</p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-[240px,1fr] gap-6 items-start">

          {/* Slim sidebar — শুধু যোগাযোগ + পরিচিতি */}
          <motion.div initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }}
            className="bg-white border border-gray-200 rounded-2xl p-5 md:sticky md:top-24">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-3">{t('যোগাযোগ', 'Contact')}</p>
            <div className="space-y-2.5">
              {employer.phone && (
                <a href={`tel:${employer.phone}`} className="flex items-center gap-2.5 text-sm text-gray-700 hover:text-teal-800 transition-colors">
                  <FaPhone className="text-[#0F766E] text-xs shrink-0" />
                  <span className="font-medium truncate">{employer.phone}</span>
                </a>
              )}
              {employer.email && (
                <a href={`mailto:${employer.email}`} className="flex items-center gap-2.5 text-sm text-gray-700 hover:text-teal-800 transition-colors">
                  <FaEnvelope className="text-[#0F766E] text-xs shrink-0" />
                  <span className="font-medium truncate">{employer.email}</span>
                </a>
              )}
              {employer.district && (
                <p className="flex items-center gap-2.5 text-sm text-gray-700">
                  <FaMapMarkerAlt className="text-[#0F766E] text-xs shrink-0" />
                  <span className="font-medium">{employer.district}</span>
                </p>
              )}
              {!employer.phone && !employer.email && !employer.district && (
                <p className="text-xs text-gray-400">{t('যোগাযোগের তথ্য নেই', 'No contact info')}</p>
              )}
            </div>
            {employer.bio && (
              <div className="border-t border-gray-100 mt-4 pt-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">{t('পরিচিতি', 'About')}</p>
                <p className="text-sm text-gray-600 leading-relaxed" style={{ fontFamily: "'Hind Siliguri',sans-serif" }}>
                  {employer.bio}
                </p>
              </div>
            )}
          </motion.div>

          {/* Main content */}
          <div className="space-y-6 min-w-0">

            {/* Jobs — compact এক-লাইন row */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5">
              <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2 mb-4">
                <FaBriefcase className="text-[#0F766E]" />
                {t('প্রকাশিত চাকরি', 'Posted jobs')}
                <span className="text-sm font-semibold text-gray-400">({approvedJobs.length})</span>
              </h2>
              {approvedJobs.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-8">{t('এখন কোনো চাকরি নেই', 'No active jobs right now')}</p>
              ) : (
                <div className="space-y-2.5">
                  {approvedJobs.map((job) => (
                    <Link key={job._id} to={`/jobs/${job._id}`}
                      className="flex items-center justify-between gap-3 border border-gray-100 rounded-xl px-4 py-3 hover:border-[#A7F3D0] hover:bg-[#F8FEFB] transition-all group">
                      <div className="min-w-0">
                        <p className="font-bold text-gray-900 text-sm truncate group-hover:text-teal-800 transition-colors">{job.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5 truncate">
                          {job.jobType}{job.district ? ` · ${job.district}` : ''}
                          {job.deadline ? ` · ${t('শেষ তারিখ', 'Deadline')} ${new Date(job.deadline).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB')}` : ''}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#0F766E] whitespace-nowrap shrink-0">
                        {t('দেখুন', 'View')} →
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Reviews */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                  <FaStar className="text-amber-400" />
                  {t('রিভিউ ও রেটিং', 'Reviews & ratings')}
                </h2>
                {reviews.length > 0 && (
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-extrabold text-gray-900">{avgRating}</span>
                    <StarRating value={avgRating} readonly />
                    <span className="text-xs text-gray-400">({reviews.length})</span>
                  </div>
                )}
              </div>

              {/* এক লাইনের compact review composer — আগের বিশাল box-এর বদলে */}
              {user && !['admin','subadmin'].includes(user.role) && (
                <div className="mb-4">
                  <div className="flex flex-wrap items-center gap-2 border border-gray-200 rounded-full pl-4 pr-1.5 py-1.5 focus-within:border-[#10B981] transition-colors">
                    <StarRating value={myRating} onChange={setMyRating} />
                    <input
                      value={myComment}
                      onChange={(e) => setMyComment(e.target.value)}
                      placeholder={t('মন্তব্য লিখুন (ঐচ্ছিক)', 'Write a comment (optional)')}
                      className="flex-1 min-w-[120px] bg-transparent text-sm outline-none border-none py-1.5"
                      style={{ boxShadow: 'none' }}
                    />
                    <button
                      onClick={submitReview}
                      disabled={!myRating || submitting}
                      className="bg-teal-800 text-white font-bold text-xs px-4 py-2 rounded-full hover:bg-teal-900 disabled:opacity-40 transition-all whitespace-nowrap">
                      {submitting ? '...' : t('জমা দিন', 'Submit')}
                    </button>
                  </div>
                  {reviewMsg && (
                    <p className={`text-xs mt-2 font-semibold ${!/error|failed|ত্রুটি|ব্যর্থ|করেননি|যায় না/i.test(reviewMsg || '') ? 'text-green-600' : 'text-red-600'}`}>
                      {reviewMsg}
                    </p>
                  )}
                </div>
              )}

              {reviews.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-6">{t('এখনো কোনো রিভিউ নেই', 'No reviews yet')}</p>
              ) : (
                <div className="divide-y divide-gray-100">
                  {reviews.map((r) => (
                    <div key={r._id} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
                      <div className="w-8 h-8 rounded-full bg-[#ECFDF5] text-[#085041] flex items-center justify-center text-xs font-bold shrink-0 overflow-hidden">
                        {r.reviewer?.profilePic
                          ? <img referrerPolicy="no-referrer" src={r.reviewer.profilePic} alt={r.reviewer?.name || ''} className="w-full h-full object-cover" />
                          : (r.reviewer?.name?.[0] || '?').toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-bold text-gray-900 text-sm">{r.reviewer?.name || t('ব্যবহারকারী', 'User')}</p>
                          <StarRating value={r.rating} readonly size="text-xs" />
                        </div>
                        {r.comment && <p className="text-sm text-gray-600 mt-0.5 leading-relaxed">{r.comment}</p>}
                        <p className="text-[11px] text-gray-400 mt-1">
                          {new Date(r.createdAt).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
