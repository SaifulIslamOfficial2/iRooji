import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import { useSettings } from '../context/SettingsContext';
import useCategories from '../hooks/useCategories';
import api from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { JOB_CATEGORIES, JOB_CATEGORIES_BN, JOB_CATEGORY_MAP_EN, DISTRICTS_EN, districtLabel, CATEGORY_COLORS, PUBLISHING_SUBCATEGORIES, SUBCATEGORIES_BN, JOB_TYPES, EMPLOYER_TYPES } from '../utils/constants';
import ProfileSettings from '../components/ProfileSettings';
import { FaBriefcase, FaCheckCircle, FaClock, FaPlus, FaUsers, FaCamera, FaClipboardList, FaComments, FaFileAlt, FaSpinner, FaTimes, FaTimesCircle, FaTrophy, FaUser} from 'react-icons/fa';
import JobPostPaymentModal from '../components/JobPostPaymentModal';
import useSiteSettings from '../hooks/useSiteSettings';

// Applicant Profile Popup
function ApplicantPopup({ app, onClose, lang, onStatusChange }) {
  const p = app.applicant;
  const initials = p?.name?.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase() || '?';
  const statusColor = { pending:'bg-yellow-100 text-yellow-700', reviewed:'bg-blue-100 text-blue-700', accepted:'bg-green-100 text-green-700', rejected:'bg-red-100 text-red-700' };

  return (
    <motion.div
      initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale:0.9, y:20 }} animate={{ scale:1, y:0 }} exit={{ scale:0.9, y:20 }}
        className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl"
        onClick={e=>e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-lg">{lang==='bn'?'আবেদনকারীর প্রোফাইল':'Applicant Profile'}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center"><FaTimes className="inline align-[-2px]" /></button>
        </div>

        {/* Avatar + name */}
        <div className="flex items-center gap-4 mb-5 pb-5 border-b border-gray-100">
          {p?.profilePic ? (
            <img referrerPolicy="no-referrer" src={p.profilePic} alt={p?.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-[#e8fbc0]"/>
          ) : (
            <div className="w-16 h-16 rounded-2xl bg-teal-800 text-white flex items-center justify-center text-xl font-bold">{initials}</div>
          )}
          <div>
            <p className="font-bold text-gray-900 text-lg">{p?.name}</p>
            <p className="text-sm text-gray-500">{p?.email}</p>
            <span className={`inline-block mt-1 text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor[app.status]||'bg-gray-100 text-gray-600'}`}>{app.status}</span>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-3 mb-5">
          {[
            ['', lang==='bn'?'ফোন':'Phone', p?.phone],
            ['', lang==='bn'?'জেলা':'District', p?.district],
            ['', lang==='bn'?'বিভাগ':'Category', lang==='bn'?(JOB_CATEGORIES_BN[p?.category]||p?.category):p?.category],
            ['', lang==='bn'?'অভিজ্ঞতা':'Experience', p?.experience],
            ['', lang==='bn'?'সনদ':'Certificate', p?.certificate],
          ].filter(([, v])=>v).map(([icon, label, value]) => (
            <div key={label} className="flex gap-3">
              <span className="text-base">{icon}</span>
              <div>
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">{label}</p>
                <p className="text-sm text-gray-800">{value}</p>
              </div>
            </div>
          ))}
          {p?.bio && (
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1">{lang==='bn'?'বায়ো':'Bio'}</p>
              <p className="text-sm text-gray-700">{p.bio}</p>
            </div>
          )}
          {app.coverMessage && (
            <div className="bg-[#ECFDF5] rounded-xl p-3">
              <p className="text-xs text-[#0F766E] font-semibold uppercase tracking-wide mb-1">{lang==='bn'?'কভার মেসেজ':'Cover Message'}</p>
              <p className="text-sm text-gray-700 italic">"{app.coverMessage}"</p>
            </div>
          )}
          {p?.cvUrl && (
            <a href={p.cvUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-red-50 border border-red-200 text-red-700 font-semibold text-sm py-2.5 rounded-xl hover:bg-red-100 transition-all w-full">
              <FaFileAlt className="inline align-[-2px]" /> {lang==='bn'?'CV / Resume দেখুন':'View CV / Resume'}
            </a>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button onClick={() => onStatusChange(app._id, 'accepted')}
            className="flex-1 bg-green-600 text-white py-2.5 rounded-xl text-sm font-bold hover:bg-green-700 transition-all">
            <FaCheckCircle className="inline align-[-2px]" /> {lang==='bn'?'গ্রহণ করুন':'Accept'}
          </button>
          <button onClick={() => onStatusChange(app._id, 'rejected')}
            className="flex-1 bg-red-50 text-red-600 border border-red-200 py-2.5 rounded-xl text-sm font-bold hover:bg-red-100 transition-all">
            <FaTimesCircle className="inline align-[-2px]" /> {lang==='bn'?'বাতিল করুন':'Reject'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Job Edit Modal
function EditJobModal({ job, lang, onClose, onSave }) {
  const [form, setForm] = useState({
    title: job.title, category: job.category, salary: job.salary,
    district: job.district, description: job.description,
    type: job.type, isUrgent: job.isUrgent,
    phone: job.phone||'', image: job.image||'',
  });
  const [err, setErr] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault(); setErr(''); setSaving(true);
    try {
      const { data } = await api.put(`/jobs/${job._id}`, form);
      onSave(data);
    } catch (error) { setErr(error.response?.data?.message || 'Error'); }
    finally { setSaving(false); }
  };

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <motion.div initial={{ scale:0.9, y:20 }} animate={{ scale:1, y:0 }} exit={{ scale:0.9, y:20 }}
        className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={e=>e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-lg">{lang==='bn'?'চাকরি সম্পাদনা করুন':'Edit Job'}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center"><FaTimes className="inline align-[-2px]" /></button>
        </div>
        {err && <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl mb-4">{err}</div>}
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'শিরোনাম':'Title'}</label>
            <input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none"/>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'বিভাগ':'Category'}</label>
              <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#10B981]">
                {cats.ids.map(c=><option key={c} value={c}>{cats.labelOf(c, lang)}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'ধরন':'Type'}</label>
              <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#10B981]">
                <option value="Full-time">{lang==='bn'?'পূর্ণকালীন':'Full-time'}</option>
                <option value="Part-time">{lang==='bn'?'খণ্ডকালীন':'Part-time'}</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'বেতন':'Salary'}</label>
              <input required value={form.salary} onChange={e=>setForm({...form,salary:e.target.value})}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none"/>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'জেলা':'District'}</label>
              <select required value={form.district} onChange={e=>setForm({...form,district:e.target.value})}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#10B981]">
                <option value="">{lang==='bn'?'নির্বাচন করুন':'Select'}</option>
                {DISTRICTS_EN.map(d=><option key={d} value={d}>{districtLabel(d, lang)}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'বিবরণ':'Description'}</label>
            <textarea required value={form.description} onChange={e=>setForm({...form,description:e.target.value})}
              rows={4} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none resize-none"/>
          </div>
          <div className="flex items-center gap-3">
            <input type="checkbox" id="urgent-edit" checked={form.isUrgent} onChange={e=>setForm({...form,isUrgent:e.target.checked})} className="w-4 h-4 accent-primary-700"/>
            <label htmlFor="urgent-edit" className="text-sm font-semibold text-gray-700">{lang==='bn'?'জরুরি নিয়োগ':'Mark as Urgent'}</label>
          </div>
          {/* issue #9: phone and image in edit form */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'যোগাযোগের নম্বর':'Contact Phone'}</label>
              <input type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}
                placeholder="01XXXXXXXXX"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none"/>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'ছবির লিংক':'Image URL'}</label>
              <input type="url" value={form.image} onChange={e=>setForm({...form,image:e.target.value})}
                placeholder="https://..."
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none"/>
            </div>
          </div>
          {form.image && (
            <div className="rounded-xl overflow-hidden h-24">
              <img src={form.image} alt="preview" className="w-full h-full object-cover" onError={e=>{e.target.style.display='none'}}/>
            </div>
          )}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-xl text-sm hover:bg-gray-50">{lang==='bn'?'বাতিল':'Cancel'}</button>
            <button type="submit" disabled={saving} className="flex-1 bg-teal-800 text-white py-2.5 rounded-xl text-sm font-bold hover:bg-teal-900 disabled:opacity-60">
              {saving ? '...' : (lang==='bn'?'সংরক্ষণ →':'Save →')}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

export default function EmployerDashboard() {
  const { user, updateUser } = useAuth();
  const { lang } = useLang();
  const st = useSettings();
  const tr = (bn, en, bl) => (lang==='bn'?bn:lang==='bl'?bl:en);
  const cats = useCategories();
  const [tab, setTab] = useState('jobs');
  const [myJobs, setMyJobs]     = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [showPost, setShowPost]   = useState(false);
  const [postDone, setPostDone] = useState(false);
  const [editJob, setEditJob]   = useState(null);
  const [selApplicant, setSelApplicant] = useState(null);
  const [uploading, setUploading] = useState(false);
  const picInputRef = useRef();

  const [jForm, setJForm] = useState({
    title:'', category:'masjid', subcategory:'', employerType:'Mosque',
    jobType:'Full-time', salary:'', district: user?.district||'',
    description:'', type:'Full-time', isUrgent:false,
    phone: user?.phone||'', image:'', deadline:'',
  });
  const [postErr, setPostErr] = useState('');

  const statusColor = { pending:'bg-yellow-100 text-yellow-700', approved:'bg-green-100 text-green-700', rejected:'bg-red-100 text-red-700' };
  const statusBn    = { pending:'অনুমোদন বাকি', approved:'অনুমোদিত', rejected:'প্রত্যাখ্যাত' };

  const loadJobs = async () => {
    setLoading(true);
    try { const { data } = await api.get('/jobs/employer/my-jobs'); setMyJobs(data); }
    catch (e) { console.error(e); } finally { setLoading(false); }
  };

  useEffect(() => { loadJobs(); }, []);

  const loadApplicants = async (jobId) => {
    try { const { data } = await api.get(`/apply/job/${jobId}`); setApplicants(data); }
    catch (e) { console.error(e); }
    setTab('applicants');
  };

  const updateStatus = async (appId, status) => {
    try {
      await api.put(`/apply/${appId}/status`, { status });
      setApplicants(a => a.map(x => x._id===appId ? {...x, status} : x));
      if (selApplicant?._id === appId) setSelApplicant(a => ({...a, status}));
    } catch (e) { console.error(e); }
  };

  const deleteJob = async (id) => {
    if (!window.confirm(lang==='bn'?'এই চাকরিটি মুছতে চান?':'Delete this job?')) return;
    try { await api.delete(`/jobs/${id}`); setMyJobs(j=>j.filter(x=>x._id!==id)); }
    catch (e) { console.error(e); }
  };

  const { settings: siteSettings } = useSiteSettings();
  const [showJobPostPayment, setShowJobPostPayment] = useState(false);

  const postJob = async (e) => {
    e.preventDefault(); setPostErr('');
    try {
      const { data } = await api.post('/jobs', jForm);
      setMyJobs(j=>[data,...j]); setPostDone(true);
      setTimeout(() => {
        setShowPost(false); setPostDone(false);
        setJForm({ title:'', category:'masjid', subcategory:'', employerType:'Mosque', jobType:'Full-time', salary:'', district:user?.district||'', description:'', type:'Full-time', isUrgent:false, phone:user?.phone||'', image:'', deadline:'' });
      }, 2000);
    } catch (err) {
      if (err.response?.status === 402) {
        // Free limit শেষ + payment চালু — payment modal দেখাও
        setShowJobPostPayment(true);
        setPostErr(err.response?.data?.message);
      } else {
        setPostErr(err.response?.data?.message || 'Error');
      }
    }
  };

  const handlePicUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('profilePic', file);
      const { data } = await api.post('/profile/upload-pic', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      updateUser({ profilePic: data.profilePic });
    } catch (err) { alert(err.response?.data?.message || 'Upload failed'); }
    finally { setUploading(false); }
  };

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-5 py-6 sm:py-8 fade-in">
      <motion.div initial={{ opacity:0, y:-16 }} animate={{ opacity:1, y:0 }} className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          {/* Employer profile pic */}
          <div className="relative cursor-pointer" onClick={() => picInputRef.current.click()}>
            {user?.profilePic ? (
              <img referrerPolicy="no-referrer" src={user.profilePic} alt="Profile" className="w-14 h-14 rounded-2xl object-cover border-2 border-[#e8fbc0]"/>
            ) : (
              <div className="w-14 h-14 rounded-2xl bg-teal-800 text-white flex items-center justify-center text-xl font-bold">
                {user?.name?.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase()}
              </div>
            )}
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white border border-gray-200 rounded-full flex items-center justify-center text-xs"><FaCamera className="inline align-[-2px]" /></div>
            {uploading && <div className="absolute inset-0 rounded-2xl bg-black/50 flex items-center justify-center"><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"/></div>}
          </div>
          <input type="file" ref={picInputRef} onChange={handlePicUpload} accept="image/*" className="hidden"/>
          <div>
            <h1 className="text-2xl font-bold">{lang==='bn'?'নিয়োগকর্তা ড্যাশবোর্ড':'Employer Dashboard'}</h1>
            <p className="text-gray-500 text-sm">{user?.orgName || user?.name}</p>
          </div>
        </div>
        <motion.button whileTap={{ scale:0.97 }} onClick={() => setShowPost(true)}
          className="bg-teal-800 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-teal-900 transition-all">
          <span className="inline-flex items-center gap-2"><FaPlus /> {lang==='bn'?'চাকরি পোস্ট করুন':'Post New Job'}</span>
        </motion.button>
      </motion.div>

      {/* Free Job Limit Banner — admin toggle অনুযায়ী দেখায় */}
      {siteSettings?.jobPostPaymentEnabled && (
        <div className={`mb-5 rounded-2xl p-4 flex items-center justify-between gap-4 border
          ${myJobs.length >= siteSettings.freeJobPostLimit ? 'bg-amber-50 border-amber-200' : 'bg-emerald-50 border-emerald-200'}`}>
          <div>
            <p className={`font-semibold text-sm ${myJobs.length >= siteSettings.freeJobPostLimit ? 'text-amber-800' : 'text-emerald-800'}`}>
              {myJobs.length >= siteSettings.freeJobPostLimit
                ? `${lang==='bn' ? 'আপনার ফ্রি জব পোস্ট শেষ' : 'Free job posts used up'}`
                : `${lang==='bn' ? `ফ্রি জব পোস্ট: ${myJobs.length}/${siteSettings.freeJobPostLimit} ব্যবহৃত` : `Free job posts: ${myJobs.length}/${siteSettings.freeJobPostLimit} used`}`
              }
            </p>
            <p className="text-xs text-gray-500 mt-0.5">
              {myJobs.length >= siteSettings.freeJobPostLimit
                ? (lang==='bn' ? `নতুন job post করতে ৳${siteSettings.jobPostPrice} পেমেন্ট করুন` : `Pay ৳${siteSettings.jobPostPrice} to post a new job`)
                : (lang==='bn' ? `প্রথম ${siteSettings.freeJobPostLimit}টি জব সম্পূর্ণ বিনামূল্যে` : `First ${siteSettings.freeJobPostLimit} jobs are completely free`)
              }
            </p>
          </div>
        </div>
      )}

      {/* Job Post Payment Modal */}
      {showJobPostPayment && (
        <JobPostPaymentModal
          price={siteSettings?.jobPostPrice}
          methods={siteSettings}
          onClose={() => setShowJobPostPayment(false)}
          lang={lang}
        />
      )}

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          [myJobs.length, lang==='bn'?'মোট চাকরি':'Total Jobs', <FaBriefcase />],
          [myJobs.filter(j=>j.status==='approved').length, lang==='bn'?'অনুমোদিত':'Approved', <FaCheckCircle />],
          [myJobs.filter(j=>j.status==='pending').length, lang==='bn'?'অনুমোদন বাকি':'Pending', <FaClock />],
          [myJobs.reduce((s,j)=>s+(j.applicants?.length||0),0), lang==='bn'?'মোট আবেদন':'Total Applicants', <FaUsers />],
        ].map(([v,l,i]) => (
          <motion.div key={l} whileHover={{ y:-2 }} className="bg-white border border-gray-200 rounded-2xl p-5">
            <div className="text-2xl mb-1 text-gray-900">{i}</div>
            <div className="text-2xl font-extrabold text-gray-900">{v}</div>
            <div className="text-sm text-gray-500">{l}</div>
          </motion.div>
        ))}
      </div>

      {/* TABS */}
      <div className="flex gap-2 mb-6 bg-gray-100 rounded-2xl p-1 w-fit">
        {[['jobs', lang==='bn'?'আমার চাকরি':'My Jobs'], ['applicants', lang==='bn'?'আবেদনকারী':'Applicants'], ['profile', lang==='bn'?'প্রোফাইল':'Profile']].map(([t,l]) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${tab===t?'bg-white text-gray-900 shadow-sm':'text-gray-500 hover:text-gray-700'}`}>
            {l}
          </button>
        ))}
      </div>

      {tab==='jobs' && (
        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-16 text-gray-400"><FaSpinner className="inline align-[-2px] animate-spin" /> {lang==='bn'?'লোড হচ্ছে...':'Loading...'}</div>
          ) : myJobs.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center text-gray-400">
              <div className="text-5xl mb-3"><FaClipboardList className="inline align-[-2px]" /></div>
              <p className="font-semibold">{lang==='bn'?'কোনো চাকরি পোস্ট করা হয়নি':'No jobs posted yet'}</p>
              <button onClick={() => setShowPost(true)} className="mt-4 text-gray-900 font-semibold text-sm hover:underline">{lang==='bn'?'এখনই পোস্ট করুন →':'Post one now →'}</button>
            </div>
          ) : myJobs.map(job => (
            <motion.div key={job._id} whileHover={{ y:-1 }} className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h3 className="font-bold text-gray-900">{job.title}</h3>
                  {job.isUrgent && <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-semibold">{lang==='bn'?'জরুরি':'Urgent'}</span>}
                </div>
                <p className="text-sm text-gray-500">{job.district} · {job.salary}</p>
                <div className="flex gap-2 mt-2 flex-wrap">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${CATEGORY_COLORS[job.category]||'bg-gray-100 text-gray-600'}`}>{lang==='bn'?(JOB_CATEGORIES_BN[job.category]||job.category):job.category}</span>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor[job.status]}`}>{lang==='bn'?(statusBn[job.status]||job.status):job.status}</span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <p className="font-bold text-gray-900">{job.applicants?.length||0} {lang==='bn'?'আবেদন':'applicants'}</p>
                <div className="flex gap-2 flex-wrap justify-end">
                  <button onClick={() => loadApplicants(job._id)} className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1.5 rounded-xl hover:bg-blue-100 font-semibold">{lang==='bn'?'আবেদনকারী':'Applicants'}</button>
                  <button onClick={() => setEditJob(job)} className="text-xs bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1.5 rounded-xl hover:bg-amber-100 font-semibold">{lang==='bn'?'সম্পাদনা':'Edit'}</button>
                  <button onClick={() => deleteJob(job._id)} className="text-xs bg-red-50 text-red-600 border border-red-200 px-3 py-1.5 rounded-xl hover:bg-red-100 font-semibold">{lang==='bn'?'মুছুন':'Delete'}</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {tab==='applicants' && (
        <div>
          <h2 className="font-bold text-lg mb-4">{lang==='bn'?'আবেদনকারীগণ':'Applicants'} ({applicants.length})</h2>
          {applicants.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center text-gray-400">
              <div className="text-5xl mb-3"><FaUsers className="inline align-[-2px]" /></div>
              <p>{lang==='bn'?'এখনো কোনো আবেদন আসেনি':'No applications received yet'}</p>
            </div>
          ) : (
            <div className="space-y-3">
              {applicants.map(app => {
                const p = app.applicant;
                const initials = p?.name?.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase() || '?';
                const sColor = { pending:'bg-yellow-100 text-yellow-700', reviewed:'bg-blue-100 text-blue-700', accepted:'bg-green-100 text-green-700', rejected:'bg-red-100 text-red-700' };
                return (
                  <motion.div key={app._id} whileHover={{ y:-1 }}
                    className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center justify-between gap-4 cursor-pointer hover:border-[#e8fbc0] transition-all"
                    onClick={() => setSelApplicant(app)}
                  >
                    <div className="flex items-center gap-3">
                      {p?.profilePic ? (
                        <img referrerPolicy="no-referrer" src={p.profilePic} alt={p?.name} className="w-11 h-11 rounded-xl object-cover border border-gray-200"/>
                      ) : (
                        <div className="w-11 h-11 rounded-xl bg-teal-800 text-white flex items-center justify-center text-sm font-bold shrink-0">{initials}</div>
                      )}
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{p?.name}</p>
                        <p className="text-xs text-gray-400">{p?.district||'—'} · {lang==='bn'?(JOB_CATEGORIES_BN[p?.category]||p?.category||'—'):p?.category||'—'}</p>
                        {app.coverMessage && <p className="text-xs text-gray-400 italic mt-0.5">"{app.coverMessage.substring(0,50)}{app.coverMessage.length>50?'...':''}"</p>}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${sColor[app.status]||'bg-gray-100 text-gray-600'}`}>{app.status}</span>
                      <div className="flex gap-2">
                        {st.messagingEnabled !== false && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (p?._id) {
                              const jobTitle = app.job?.title || tr('আপনার আবেদন','your application','apnar application');
                              const text = tr(
                                `আস্সালামু আলাইকুম! "${jobTitle}" পদের ব্যাপারে কথা বলতে চাই।`,
                                `Assalamu Alaikum! I wanted to discuss your application for "${jobTitle}".`,
                                `Assalamu Alaikum! Ami "${jobTitle}" er ababdon niye kotha bolte chai.`
                              );
                              api.post('/messages', { receiverId: p._id, text, jobId: app.job?._id })
                                .then(() => alert(lang==='bn'?'বার্তা পাঠানো হয়েছে ':'Message sent '))
                                .catch(() => alert(lang==='bn'?'ত্রুটি হয়েছে':'Error sending message'));
                            }
                          }}
                          className="text-xs font-semibold text-gray-900 bg-[#ECFDF5] border border-[#e8fbc0] px-2.5 py-1 rounded-xl hover:bg-[#ECFDF5] transition-all"
                        >
                          <FaComments className="inline align-[-2px]" /> {lang==='bn'?'বার্তা':'Message'}
                        </button>
                        )}
                        {p?.isProfilePublic !== false && (
                          <a
                            href={`/seeker/${p?._id}`}
                            target="_blank"
                            rel="noreferrer"
                            onClick={e => e.stopPropagation()}
                            className="text-xs font-semibold text-blue-600 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-xl hover:bg-blue-100 transition-all"
                          >
                            <FaUser className="inline align-[-2px]" /> {lang==='bn'?'প্রোফাইল':'Profile'}
                          </a>
                        )}
                        <span className="text-xs text-[#0F766E] font-semibold">{lang==='bn'?'বিস্তারিত →':'View →'}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {tab==='profile' && (
        <ProfileSettings roleLabel={lang==='bn'?'নিয়োগকর্তা প্রোফাইল':'Employer Profile'} />
      )}

      {/* Applicant popup */}
      <AnimatePresence mode="wait">
        {selApplicant && (
          <ApplicantPopup
            app={selApplicant}
            lang={lang}
            onClose={() => setSelApplicant(null)}
            onStatusChange={(id, status) => { updateStatus(id, status); setSelApplicant(null); }}
          />
        )}
      </AnimatePresence>

      {/* Edit Job Modal */}
      <AnimatePresence mode="wait">
        {editJob && (
          <EditJobModal
            job={editJob}
            lang={lang}
            onClose={() => setEditJob(null)}
            onSave={(updated) => { setMyJobs(j=>j.map(x=>x._id===updated._id?updated:x)); setEditJob(null); }}
          />
        )}
      </AnimatePresence>

      {/* POST JOB MODAL */}
      <AnimatePresence mode="wait">
        {showPost && (
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" onClick={() => setShowPost(false)}>
            <motion.div initial={{ scale:0.9, y:20 }} animate={{ scale:1, y:0 }} exit={{ scale:0.9, y:20 }}
              className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto" onClick={e=>e.stopPropagation()}>
              {postDone ? (
                <div className="text-center py-8">
                  <div className="text-5xl mb-3"><FaTrophy className="inline align-[-2px]" /></div>
                  <h3 className="text-xl font-bold text-gray-900">{lang==='bn'?'চাকরি পোস্ট হয়েছে!':'Job Posted!'}</h3>
                  <p className="text-gray-500 text-sm mt-2">{lang==='bn'?'অ্যাডমিন অনুমোদনের পর প্রকাশিত হবে।':'Will be published after admin approval.'}</p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-lg font-bold">{lang==='bn'?'নতুন চাকরি পোস্ট করুন':'Post a New Job'}</h3>
                    <button onClick={() => setShowPost(false)} className="text-gray-400 hover:text-gray-600 w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center"><FaTimes className="inline align-[-2px]" /></button>
                  </div>
                  {postErr && <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl mb-4">{postErr}</div>}
                  <form onSubmit={postJob} className="space-y-4">
                    <div>
                      <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'চাকরির শিরোনাম *':'Job Title *'}</label>
                      <input required value={jForm.title} onChange={e=>setJForm({...jForm,title:e.target.value})}
                        placeholder={lang==='bn'?'যেমন: ইমাম সাহেব চাই':'e.g. Senior Imam Required'}
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none"/>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'বিভাগ *':'Category *'}</label>
                        <select required value={jForm.category} onChange={e=>setJForm({...jForm,category:e.target.value,subcategory:''})}
                          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#10B981]">
                          {cats.ids.map(c=><option key={c} value={c}>{cats.labelOf(c, lang)}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'চাকরির ধরন':'Job Type'}</label>
                        <select value={jForm.jobType} onChange={e=>setJForm({...jForm,jobType:e.target.value,type:(['Full-time','Part-time'].includes(e.target.value)?e.target.value:'Full-time')})}
                          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#10B981]">
                          <option value="Full-time">{lang==='bn'?'পূর্ণকালীন':'Full-time'}</option>
                          <option value="Part-time">{lang==='bn'?'খণ্ডকালীন':'Part-time'}</option>
                          <option value="Contract">{lang==='bn'?'চুক্তিভিত্তিক':'Contract'}</option>
                          <option value="Remote">{lang==='bn'?'রিমোট':'Remote'}</option>
                        </select>
                      </div>
                    </div>
                    {cats.subsOf(jForm.category).length > 0 && (
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'সাব-বিভাগ':'Subcategory'}</label>
                          <select value={jForm.subcategory} onChange={e=>setJForm({...jForm,subcategory:e.target.value})}
                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#10B981]">
                            <option value="">{lang==='bn'?'নির্বাচন করুন':'Select'}</option>
                            {cats.subsOf(jForm.category).map(s=><option key={s} value={s}>{cats.subLabelOf(jForm.category, s, lang)}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'প্রতিষ্ঠানের ধরন':'Employer Type'}</label>
                          <select value={jForm.employerType} onChange={e=>setJForm({...jForm,employerType:e.target.value})}
                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#10B981]">
                            <option value="Mosque">{lang==='bn'?'মসজিদ':'Mosque'}</option>
                            <option value="Madrasa">{lang==='bn'?'মাদ্রাসা':'Madrasa'}</option>
                            <option value="Publishing House">{lang==='bn'?'প্রকাশনা প্রতিষ্ঠান':'Publishing House'}</option>
                            <option value="Organization">{lang==='bn'?'সংগঠন':'Organization'}</option>
                          </select>
                        </div>
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'বেতন *':'Salary *'}</label>
                        <input required value={jForm.salary} onChange={e=>setJForm({...jForm,salary:e.target.value})}
                          placeholder="৳15,000–25,000"
                          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none"/>
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'জেলা *':'District *'}</label>
                        <select required value={jForm.district} onChange={e=>setJForm({...jForm,district:e.target.value})}
                          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#10B981]">
                          <option value="">{lang==='bn'?'নির্বাচন করুন':'Select'}</option>
                          {DISTRICTS_EN.map(d=><option key={d} value={d}>{districtLabel(d, lang)}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'বিবরণ *':'Description *'}</label>
                      <textarea required value={jForm.description} onChange={e=>setJForm({...jForm,description:e.target.value})}
                        rows={4} placeholder={lang==='bn'?'চাকরির বিস্তারিত লিখুন...':'Describe the role...'}
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none resize-none"/>
                    </div>
                    <div className="flex items-center gap-3">
                      <input type="checkbox" id="urgent" checked={jForm.isUrgent} onChange={e=>setJForm({...jForm,isUrgent:e.target.checked})} className="w-4 h-4 accent-primary-700"/>
                      <label htmlFor="urgent" className="text-sm font-semibold text-gray-700">{lang==='bn'?'জরুরি নিয়োগ':'Mark as Urgent'}</label>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'আবেদনের শেষ তারিখ (ঐচ্ছিক)':'Application Deadline (Optional)'}</label>
                      <input type="date" value={jForm.deadline} onChange={e=>setJForm({...jForm,deadline:e.target.value})}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none"/>
                      {jForm.deadline && <p className="text-xs text-gray-400 mt-1">{lang==='bn'?'এই তারিখের পর আবেদন বন্ধ হয়ে যাবে।':'Applications will close after this date.'}</p>}
                    </div>
                    {/* phone and image inputs */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'যোগাযোগের নম্বর':'Contact Phone'}</label>
                        <input type="tel" value={jForm.phone} onChange={e=>setJForm({...jForm,phone:e.target.value})}
                          placeholder="01XXXXXXXXX"
                          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none"/>
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{lang==='bn'?'ছবির লিংক (ঐচ্ছিক)':'Image URL (optional)'}</label>
                        <input type="url" value={jForm.image} onChange={e=>setJForm({...jForm,image:e.target.value})}
                          placeholder="https://..."
                          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none"/>
                      </div>
                    </div>
                    {jForm.image && (
                      <div className="rounded-xl overflow-hidden h-28">
                        <img src={jForm.image} alt="preview" className="w-full h-full object-cover" onError={e=>{e.target.style.display='none'}}/>
                      </div>
                    )}
                    <div className="flex gap-3 pt-2">
                      <button type="button" onClick={() => setShowPost(false)} className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-xl text-sm hover:bg-gray-50">{lang==='bn'?'বাতিল':'Cancel'}</button>
                      <button type="submit" className="flex-1 bg-teal-800 text-white py-2.5 rounded-xl text-sm font-bold hover:bg-teal-900">{lang==='bn'?'পোস্ট করুন →':'Post Job →'}</button>
                    </div>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
