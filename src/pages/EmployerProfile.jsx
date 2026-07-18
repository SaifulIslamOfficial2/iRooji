import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaBriefcase,
  FaBuilding, FaArrowLeft, FaUsers, FaCheckCircle, FaStar,
} from 'react-icons/fa';
import { useLang } from '../context/LangContext';
import { useAuth } from '../context/AuthContext';
import { CATEGORY_COLORS, JOB_CATEGORIES_BN } from '../utils/constants';
import api from '../utils/api';
import JobCard from '../components/JobCard';

function StarRating({ value, onChange, readonly = false }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1">
      {[1,2,3,4,5].map(star => (
        <button key={star} type="button"
          disabled={readonly}
          onClick={() => !readonly && onChange?.(star)}
          onMouseEnter={() => !readonly && setHover(star)}
          onMouseLeave={() => !readonly && setHover(0)}
          className={`text-xl transition-colors ${readonly ? 'cursor-default' : 'cursor-pointer'} ${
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
                <img src={employer.profilePic} alt={employer.orgName || employer.name}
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

      <div className="max-w-5xl mx-auto px-5 py-10">
        <div className="grid md:grid-cols-3 gap-8">

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Contact card */}
            <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
              className="bg-white border border-gray-200 rounded-2xl p-5">
              <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide text-gray-500">
                {t('যোগাযোগ', 'Contact')}
              </h3>
              <div className="space-y-3">
                {employer.phone && (
                  <a href={`tel:${employer.phone}`}
                    className="flex items-center gap-3 text-sm text-gray-700 hover:text-gray-900 transition-colors">
                    <div className="w-8 h-8 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
                      <FaPhone className="text-green-600 text-xs" />
                    </div>
                    <span className="font-medium">{employer.phone}</span>
                  </a>
                )}
                {employer.email && (
                  <a href={`mailto:${employer.email}`}
                    className="flex items-center gap-3 text-sm text-gray-700 hover:text-gray-900 transition-colors">
                    <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <FaEnvelope className="text-blue-600 text-xs" />
                    </div>
                    <span className="font-medium truncate">{employer.email}</span>
                  </a>
                )}
                {employer.district && (
                  <div className="flex items-center gap-3 text-sm text-gray-700">
                    <div className="w-8 h-8 rounded-xl bg-[#ECFDF5] flex items-center justify-center flex-shrink-0">
                      <FaMapMarkerAlt className="text-[#0F766E] text-xs" />
                    </div>
                    <span className="font-medium">{employer.district}</span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Stats card */}
            <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
              className="bg-white border border-gray-200 rounded-2xl p-5">
              <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide text-gray-500">
                {t('তথ্য', 'Info')}
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{t('সক্রিয় চাকরি', 'Active Jobs')}</span>
                  <span className="font-bold text-gray-900">{approvedJobs.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{t('যোগদান', 'Member Since')}</span>
                  <span className="font-bold text-gray-700 text-sm">
                    {new Date(employer.createdAt).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { month: 'short', year: 'numeric' })}
                  </span>
                </div>
                {employer.orgType && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{t('ধরন', 'Type')}</span>
                    <span className="font-bold text-gray-700 text-sm">{employer.orgType}</span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Bio */}
            {employer.bio && (
              <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}
                className="bg-[#ECFDF5] border border-[#f0fde0] rounded-2xl p-5">
                <h3 className="font-bold text-gray-900 mb-3 text-sm">{t('পরিচিতি', 'About')}</h3>
                <p className="text-sm text-gray-900 leading-relaxed" style={{ fontFamily: "'Hind Siliguri',sans-serif" }}>
                  {employer.bio}
                </p>
              </motion.div>
            )}
          </div>

          {/* Main — Jobs + Reviews */}
          <div className="md:col-span-2 space-y-8">
            {/* Jobs */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-extrabold text-gray-900">
                  {t('প্রকাশিত চাকরি', 'Posted Jobs')}
                  <span className="ml-2 text-sm font-semibold text-gray-400">({approvedJobs.length})</span>
                </h2>
              </div>

              {approvedJobs.length === 0 ? (
                <div className="text-center py-16 bg-white border border-gray-200 rounded-2xl">
                  <FaBriefcase className="text-4xl text-gray-200 mx-auto mb-3" />
                  <p className="text-gray-400 text-sm">{t('এখন কোনো চাকরি নেই', 'No active jobs right now')}</p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4">
                  {approvedJobs.map((job, i) => (
                    <motion.div key={job._id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}>
                      <JobCard job={job} />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Reviews Section */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                  <FaStar className="text-amber-400" />
                  {t('রিভিউ ও রেটিং', 'Reviews & Ratings')}
                </h2>
                {reviews.length > 0 && (
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-extrabold text-gray-900">{avgRating}</span>
                    <StarRating value={avgRating} readonly />
                    <span className="text-xs text-gray-400">({reviews.length})</span>
                  </div>
                )}
              </div>

              {/* Submit review form — only for seekers */}
              {user && !['admin','subadmin'].includes(user.role) && (
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 mb-5">
                  <p className="text-sm font-semibold text-gray-700 mb-3">{t('আপনার রেটিং দিন', 'Rate this employer')}</p>
                  <StarRating value={myRating} onChange={setMyRating} />
                  <textarea
                    value={myComment}
                    onChange={(e) => setMyComment(e.target.value)}
                    rows={2}
                    placeholder={t('মন্তব্য (ঐচ্ছিক)...', 'Comment (optional)...')}
                    className="w-full mt-3 border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-amber-400 resize-none"
                  />
                  <button
                    onClick={submitReview}
                    disabled={!myRating || submitting}
                    className="mt-2 bg-[#10B981] text-white font-bold text-sm px-5 py-2 rounded-xl hover:bg-amber-500 disabled:opacity-50 transition-all"
                  >
                    {submitting ? '...' : t('জমা দিন', 'Submit')}
                  </button>
                  {reviewMsg && (
                    <p className={`text-xs mt-2 font-semibold ${!/error|failed|ব্যর্থ/i.test(reviewMsg || '') ? 'text-green-600' : 'text-red-600'}`}>
                      {reviewMsg}
                    </p>
                  )}
                </div>
              )}

              {/* Reviews list */}
              {reviews.length === 0 ? (
                <p className="text-center text-sm text-gray-400 py-6">{t('এখনো কোনো রিভিউ নেই', 'No reviews yet')}</p>
              ) : (
                <div className="space-y-4">
                  {reviews.map((r) => (
                    <div key={r._id} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                      <div className="flex items-start gap-3">
                        {r.reviewer?.profilePic ? (
                          <img src={r.reviewer.profilePic} alt="" className="w-8 h-8 rounded-lg object-cover" loading="lazy" decoding="async" />
                        ) : (
                          <div className="w-8 h-8 rounded-lg bg-[#ECFDF5] text-gray-900 flex items-center justify-center text-xs font-bold flex-shrink-0">
                            {r.reviewer?.name?.charAt(0)?.toUpperCase() || '?'}
                          </div>
                        )}
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-gray-800">{r.reviewer?.name || 'Anonymous'}</p>
                            <StarRating value={r.rating} readonly />
                          </div>
                          {r.comment && <p className="text-xs text-gray-500 mt-1 leading-relaxed">{r.comment}</p>}
                          <p className="text-[10px] text-gray-300 mt-1">
                            {new Date(r.createdAt).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </p>
                        </div>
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
