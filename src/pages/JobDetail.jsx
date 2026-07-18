import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import api from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaFacebook, FaDownload, FaFlag, FaPhoneAlt, FaTimes, FaBriefcase, FaMapMarkerAlt, FaBuilding} from 'react-icons/fa';
import { JOB_CATEGORIES_BN, CATEGORY_ICONS, CATEGORY_COLORS } from '../utils/constants';
import JobCard from '../components/JobCard';
import ReportJobModal from '../components/ReportJobModal';
import VerifiedBadge from '../components/VerifiedBadge';
import SEOHead from '../components/SEOHead';
import ContactUnlockGate from '../components/ContactUnlockGate';

export default function JobDetail() {
  const { id } = useParams();
  const { user, updateUser } = useAuth();
  const { lang } = useLang();
  const navigate = useNavigate();
  const [job, setJob]         = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [cover, setCover]     = useState('');
  const [showModal, setShowModal] = useState(false);
  const [msg, setMsg]         = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving]   = useState(false);
  const [showEmployer, setShowEmployer] = useState(false);
  const [relatedJobs, setRelatedJobs] = useState([]);
  const [showReport, setShowReport] = useState(false);

  // Job id পাল্টালে (যেমন Related Jobs থেকে ক্লিক করে) — আগের job-এর
  // leftover UI state (applied/saved/modal/message) যেন নতুন job-এ carry না হয়
  useEffect(() => {
    setJob(null);
    setLoading(true);
    setApplied(false);
    setIsSaved(false);
    setShowModal(false);
    setShowEmployer(false);
    setShowReport(false);
    setMsg('');
    setCover('');
    setRelatedJobs([]);
  }, [id]);

  useEffect(() => {
    api.get(`/jobs/${id}`)
      .then(r => {
        setJob(r.data);
        setIsSaved(!!user?.savedJobs?.includes(r.data._id));
      })
      .catch(() => navigate('/jobs'))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (!user || ['admin','subadmin'].includes(user.role)) return;
    api.get('/apply/my/ids').then(r => {
      setApplied(r.data.includes(id));
    }).catch(() => {});
  }, [id, user]);

  useEffect(() => {
    if (!job) return;
    api.get(`/jobs/related?jobId=${job._id}&category=${encodeURIComponent(job.category)}&district=${encodeURIComponent(job.district)}`)
      .then(r => setRelatedJobs(r.data))
      .catch(() => {});
  }, [job]);

  const handleApply = async () => {
    if (!user) { navigate('/login'); return; }
    if (['admin','subadmin'].includes(user.role)) { setMsg(lang==='bn'?'Admin account থেকে আবেদন করা যায় না।':'Admin accounts cannot apply.'); return; }
    if (job?.employer?._id === user._id) { setMsg(lang==='bn'?'নিজের পোস্ট করা চাকরিতে আবেদন করা যায় না।':'You cannot apply to your own job.'); return; }
    setApplying(true);
    try {
      await api.post(`/apply/${id}`, { coverMessage: cover });
      setApplied(true); setShowModal(false);
      setJob(j => ({ ...j, applicants: [...(j.applicants||[]), user._id] }));
      setMsg(lang==='bn'?'আবেদন সফলভাবে জমা হয়েছে!':'Application submitted successfully!');
    } catch (err) {
      setMsg(err.response?.data?.message || (lang==='bn'?'আবেদন করতে ব্যর্থ':'Failed to apply'));
    } finally { setApplying(false); }
  };

  const handleSave = async () => {
    if (!user) { navigate('/login'); return; }
    setSaving(true);
    try {
      const { data } = await api.post(`/profile/save-job/${id}`);
      setIsSaved(data.saved);
      updateUser({ savedJobs: data.savedJobs });
    } catch (err) { console.error(err); }
    finally { setSaving(false); }
  };


  const shareUrl = window.location.href;
  const shareText = lang === 'bn'
    ? `চাকরি: ${job?.title} — ${job?.district} — iRooji`
    : `Job: ${job?.title} — ${job?.district} — iRooji`;

  const handleShareWhatsApp = () => {
    const waUrl = `https://wa.me/?text=${encodeURIComponent(shareText + '\n' + shareUrl)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleShareFacebook = () => {
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    window.open(fbUrl, '_blank', 'noopener,noreferrer');
  };

  const handlePrintPDF = () => {
    window.print();
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-10 h-10 border-4 border-teal-700 border-t-transparent rounded-full animate-spin"/>
    </div>
  );
  if (!job) return null;

  const catColor = CATEGORY_COLORS[job.category] || 'bg-gray-100 text-gray-700';
  const CatIcon = CATEGORY_ICONS[job.category] || FaBriefcase;
  const emp = job.employer;

  const callPhone = job.phone || emp?.phone;

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-5 py-6 sm:py-8 fade-in">
      <SEOHead
        title={job?.title}
        description={job?.description?.slice(0, 150)}
        url={`/jobs/${id}`}
      />
      {showReport && (
        <ReportJobModal
          jobId={job._id}
          jobTitle={job.title}
          onClose={() => setShowReport(false)}
        />
      )}
      <div className="flex items-center justify-between mb-6">
        <button onClick={()=>navigate(-1)} className="text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1">
          ← {lang==='bn'?'ফিরে যান':'Back'}
        </button>
        {user && (
          <button
            onClick={() => setShowReport(true)}
            className="text-xs text-red-400 hover:text-red-600 flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors"
          >
            <FaFlag className="inline align-[-2px]" /> {lang==='bn'?'রিপোর্ট করুন':'Report Job'}
          </button>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* MAIN */}
        <div className="md:col-span-2 space-y-5">
          <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
            className="bg-white border border-gray-200 rounded-2xl p-6">

            
            {job.image && (
              <div className="rounded-xl overflow-hidden mb-5 h-48">
                <img src={job.image} alt={job.title} className="w-full h-full object-cover"/>
              </div>
            )}

            <div className="flex items-start gap-4 mb-5">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${job.image ? 'bg-gray-100 text-teal-700' : 'text-white'}`}
                style={job.image ? {} : { background: 'linear-gradient(135deg, #0F766E, #10B981)' }}>
                <CatIcon />
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-xl font-bold text-gray-900 mb-1">{job.title}</h1>
                <p className="text-gray-500 text-sm">{emp?.orgName || emp?.name}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${catColor}`}>
                    {lang==='bn'?(JOB_CATEGORIES_BN[job.category]||job.category):job.category}
                  </span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                    {job.type==='Full-time'?(lang==='bn'?'পূর্ণকালীন':'Full-time'):(lang==='bn'?'খণ্ডকালীন':'Part-time')}
                  </span>
                  {job.isUrgent && <span className="text-xs bg-red-100 text-red-700 font-semibold px-2.5 py-1 rounded-full">{lang==='bn'?'জরুরি':'Urgent'}</span>}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
              {[
                ['', lang==='bn'?'জেলা':'District', job.district],
                ['', lang==='bn'?'বেতন':'Salary', job.salary],
                ['', lang==='bn'?'আবেদন':'Applied', `${job.applicants?.length||0} ${lang==='bn'?'জন':''}`],
                ['', lang==='bn'?'ভিউ':'Views', job.views],
                ...(job.deadline ? [[
                  '',
                  lang==='bn'?'আবেদনের শেষ তারিখ':'Deadline',
                  new Date(job.deadline) < new Date()
                    ? (lang==='bn'?'মেয়াদ শেষ':'Expired')
                    : new Date(job.deadline).toLocaleDateString(lang==='bn'?'bn-BD':'en-GB',{day:'numeric',month:'short',year:'numeric'})
                ]] : []),
              ].map(([i,l,v])=>(
                <div key={l} className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-gray-400">{i} {l}</p>
                  <p className="text-sm font-bold mt-0.5">{v}</p>
                </div>
              ))}
            </div>

            <h2 className="font-bold text-base mb-3 text-gray-900">{lang==='bn'?'বিবরণ':'Job Description'}</h2>
            <p className="text-gray-600 leading-relaxed text-sm whitespace-pre-line">{job.description}</p>
          </motion.div>
        </div>

        {/* SIDEBAR */}
        <div className="space-y-4">
          {/* Apply/Save */}
          <motion.div initial={{ opacity:0, x:16 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.1 }}
            className="bg-white border border-gray-200 rounded-2xl p-5">
            {msg && (
              <div className={`mb-3 px-3 py-2.5 rounded-xl text-sm font-semibold ${applied?'bg-green-50 border border-green-200 text-green-700':'bg-red-50 border border-red-200 text-red-700'}`}>{msg}</div>
            )}
            
            {applied ? (
              <div className="bg-blue-50 border border-blue-200 text-blue-700 font-semibold py-3 rounded-xl text-center text-sm mb-3">
                {lang==='bn'?'আবেদন সম্পন্ন হয়েছে':'Already Applied'}
              </div>
            ) : (
              <motion.button whileTap={{ scale:0.97 }}
                onClick={()=>user?setShowModal(true):navigate('/login')}
                className="w-full bg-teal-800 text-white font-bold py-3 rounded-xl hover:bg-teal-900 transition-all mb-3">
                {lang==='bn'?'আবেদন করুন →':'Apply Now →'}
              </motion.button>
            )}

            {/* Contact Unlock Gate — admin toggle অনুযায়ী payment wall বা free */}
            {callPhone && (
              <ContactUnlockGate jobId={job._id} phone={callPhone} lang={lang} />
            )}

            {user && !['admin','subadmin'].includes(user.role) && (
              <motion.button whileTap={{ scale:0.95 }} onClick={handleSave} disabled={saving}
                className={`w-full py-2.5 rounded-xl text-sm font-semibold border transition-all ${isSaved?'bg-amber-50 border-amber-200 text-amber-700':'bg-gray-50 border-gray-200 text-gray-600 hover:border-[#d4f78a]'}`}>
                {saving ? '...' : isSaved ? `${lang==='bn'?'সংরক্ষিত — সরাতে ক্লিক করুন':'Saved — Click to Unsave'}` : `${lang==='bn'?'সংরক্ষণ করুন':'Save Job'}`}
              </motion.button>
            )}
            {/* Share buttons */}
            <div className="grid grid-cols-3 gap-2 mt-2">
              <button onClick={handleShareWhatsApp}
                className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold border border-green-200 bg-green-50 text-green-700 hover:bg-green-100 transition-all">
                <FaWhatsapp className="text-sm" />
                {lang==='bn'?'হোয়াটসঅ্যাপ':'WhatsApp'}
              </button>
              <button onClick={handleShareFacebook}
                className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 transition-all">
                <FaFacebook className="text-sm" />
                Facebook
              </button>
              <button onClick={handlePrintPDF}
                className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold border border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100 transition-all print:hidden">
                <FaDownload className="text-sm" />
                PDF
              </button>
            </div>
          </motion.div>

          {/* Employer Info */}
          {emp && (
            <motion.div initial={{ opacity:0, x:16 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.2 }}
              className="bg-white border border-gray-200 rounded-2xl p-5">
              <h3 className="font-bold text-gray-900 mb-4">{lang==='bn'?'নিয়োগকর্তা':'Employer'}</h3>
              <div className="flex items-center gap-3 mb-4">
                {emp.profilePic ? (
                  <img src={emp.profilePic} alt={emp.name} className="w-12 h-12 rounded-xl object-cover border border-gray-200"/>
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-teal-800 text-white flex items-center justify-center font-bold">
                    {emp.name?.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="font-bold text-gray-900 text-sm">{emp.orgName || emp.name}</p>
                  <p className="text-xs text-gray-400">{emp.district}</p>
                </div>
              </div>
              <ContactUnlockGate jobId={job._id} phone={job.phone || emp.phone} lang={lang} />
              <Link to={`/employer/${emp._id}`}
                className="block w-full text-center text-sm text-gray-900 border border-[#e8fbc0] py-2 rounded-xl hover:bg-[#ECFDF5] font-semibold transition-all">
                {lang==='bn'?'পূর্ণ প্রোফাইল দেখুন ↗':'View Full Profile ↗'}
              </Link>
            </motion.div>
          )}

          <motion.div initial={{ opacity:0, x:16 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.3 }}
            className="bg-[#ECFDF5] border border-[#f0fde0] rounded-2xl p-4">
            <p className="text-xs text-gray-900 font-semibold">{lang==='bn'?'পোস্টের তারিখ':'Posted'}</p>
            <p className="text-sm text-gray-700 mt-1">{new Date(job.createdAt).toLocaleDateString(lang==='bn'?'bn-BD':'en-GB',{day:'numeric',month:'long',year:'numeric'})}</p>
          </motion.div>
        </div>
      </div>

      
      {relatedJobs.length > 0 && (
        <motion.section initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.4 }}
          className="mt-10">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold">
              {lang==='bn'?'একই বিভাগ ও জেলার চাকরি':'Similar Jobs in Same Category & District'}
            </h2>
            <Link to={`/jobs?category=${encodeURIComponent(job.category)}`}
              className="text-gray-900 text-sm font-semibold hover:underline">
              {lang==='bn'?'সব দেখুন →':'View All →'}
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedJobs.map(j => <JobCard key={j._id} job={j}/>)}
          </div>
        </motion.section>
      )}

      {/* APPLY MODAL */}
      <AnimatePresence mode="wait">
        {showModal && (
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
            onClick={()=>setShowModal(false)}>
            <motion.div initial={{ scale:0.9, y:20 }} animate={{ scale:1, y:0 }} exit={{ scale:0.9 }}
              className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl"
              onClick={e=>e.stopPropagation()}>
              <h3 className="text-lg font-bold mb-1">{lang==='bn'?'আবেদন করুন':'Apply for'} {job.title}</h3>
              <p className="text-sm text-gray-500 mb-5">{emp?.orgName || emp?.name}</p>
              <div className="mb-4">
                <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'কভার বার্তা (ঐচ্ছিক)':'Cover Message (Optional)'}</label>
                <textarea value={cover} onChange={e=>setCover(e.target.value)} rows={4}
                  placeholder={lang==='bn'?'আপনার যোগ্যতা ও অভিজ্ঞতা সংক্ষেপে লিখুন...':'Briefly describe your qualifications...'}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none resize-none"/>
              </div>
              <div className="flex gap-3">
                <button onClick={()=>setShowModal(false)} className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-xl text-sm hover:bg-gray-50">
                  {lang==='bn'?'বাতিল':'Cancel'}
                </button>
                <button onClick={handleApply} disabled={applying}
                  className="flex-1 bg-teal-800 text-white py-2.5 rounded-xl text-sm font-bold hover:bg-teal-900 disabled:opacity-60">
                  {applying?(lang==='bn'?'পাঠানো হচ্ছে...':'Submitting...'):(lang==='bn'?'আবেদন জমা দিন':'Submit')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* EMPLOYER PROFILE POPUP */}
      <AnimatePresence mode="wait">
        {showEmployer && emp && (
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
            onClick={()=>setShowEmployer(false)}>
            <motion.div initial={{ scale:0.9, y:20 }} animate={{ scale:1, y:0 }} exit={{ scale:0.9 }}
              className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl"
              onClick={e=>e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-lg">{lang==='bn'?'নিয়োগকর্তার প্রোফাইল':'Employer Profile'}</h3>
                <button onClick={()=>setShowEmployer(false)} className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400"><FaTimes className="inline align-[-2px]" /></button>
              </div>
              <div className="flex items-center gap-4 mb-5 pb-4 border-b border-gray-100">
                {emp.profilePic ? (
                  <img src={emp.profilePic} alt={emp.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-[#e8fbc0]"/>
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-teal-800 text-white flex items-center justify-center text-xl font-bold">
                    {emp.name?.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="font-bold text-gray-900">{emp.orgName || emp.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{emp.orgType}</p>
                  <span className="inline-block text-xs bg-[#ECFDF5] text-gray-900 px-2 py-0.5 rounded-full mt-1 font-semibold">Employer</span>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  [FaMapMarkerAlt, lang==='bn'?'জেলা':'District', emp.district],
                  [FaBuilding, lang==='bn'?'ধরন':'Type', emp.orgType],
                ].filter(([, , v])=>v).map(([RowIcon,label,value])=>(
                  <div key={label} className="flex gap-3">
                    <span className="mt-0.5 text-teal-700"><RowIcon /></span>
                    <div>
                      <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">{label}</p>
                      <p className="text-sm text-gray-800">{value}</p>
                    </div>
                  </div>
                ))}
                <div className="flex gap-3">
                  <span><FaPhoneAlt className="inline align-[-2px]" /></span>
                  <div className="flex-1">
                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1">{lang==='bn'?'ফোন':'Phone'}</p>
                    <ContactUnlockGate jobId={job._id} phone={job.phone || emp.phone} lang={lang} />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
