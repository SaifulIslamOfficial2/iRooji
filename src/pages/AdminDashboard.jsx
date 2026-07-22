import React, { useState, useEffect } from 'react';
import { useLang } from '../context/LangContext';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { JOB_CATEGORIES_BN, CATEGORY_COLORS } from '../utils/constants';
import ProfileSettings from '../components/ProfileSettings';
import AnalyticsTab from '../components/AnalyticsTab';
import AnnouncementTab from '../components/AnnouncementTab';
import AdminCategoriesTab from '../components/AdminCategoriesTab';
import { useAdminNav } from '../context/AdminNavContext';
import SubAdminTab from '../components/SubAdminTab';
import AdminPaymentsTab from '../components/AdminPaymentsTab';
import AdminReportsTab from '../components/AdminReportsTab';
import AdminSiteSettingsTab from '../components/AdminSiteSettingsTab';
import { FaBriefcase, FaClock, FaClipboardList, FaUsers, FaBookOpen, FaBuilding, FaPlus, FaEdit, FaTrash, FaImage, FaUserShield, FaCheck, FaCheckCircle, FaDownload, FaMapMarkerAlt, FaPhoneAlt, FaSpinner, FaStar, FaTimes, FaTimesCircle} from 'react-icons/fa';
import { compressImage } from '../utils/imageCompress';

function UserProfilePopup({ userId, lang, onClose }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/admin/users/${userId}`)
      .then(r => setProfile(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [userId]);

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
      onClick={onClose}>
      <motion.div initial={{ scale:0.9, y:20 }} animate={{ scale:1, y:0 }} exit={{ scale:0.9 }}
        className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={e=>e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg">{lang==='bn'?'প্রোফাইল':'Profile'}</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400"><FaTimes className="inline align-[-2px]" /></button>
        </div>
        {loading ? (
          <div className="text-center py-8"><div className="w-8 h-8 border-4 border-teal-700 border-t-transparent rounded-full animate-spin mx-auto"/></div>
        ) : profile ? (
          <div>
            <div className="flex items-center gap-4 mb-5 pb-4 border-b border-gray-100">
              {profile.profilePic ? (
                <img referrerPolicy="no-referrer" src={profile.profilePic} alt={profile.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-[#e8fbc0]"/>
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-teal-800 text-white flex items-center justify-center text-xl font-bold">
                  {profile.name?.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase()}
                </div>
              )}
              <div>
                <p className="font-bold text-gray-900">{profile.name}</p>
                <p className="text-xs text-gray-400">{profile.email}</p>
                <div className="flex gap-1 mt-1">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${profile.role==='admin'?'bg-red-100 text-red-700':profile.role==='employer'?'bg-blue-100 text-blue-700':'bg-green-100 text-green-700'}`}>{profile.role}</span>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${profile.isActive?'bg-green-100 text-green-700':'bg-red-100 text-red-700'}`}>{profile.isActive?(lang==='bn'?'সক্রিয়':'Active'):(lang==='bn'?'নিষ্ক্রিয়':'Inactive')}</span>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              {[
                ['', lang==='bn'?'ফোন':'Phone', profile.phone],
                ['', lang==='bn'?'জেলা':'District', profile.district],
                ['', lang==='bn'?'প্রতিষ্ঠান':'Org', profile.orgName],
                ['', lang==='bn'?'বিভাগ':'Category', lang==='bn'?(JOB_CATEGORIES_BN[profile.category]||profile.category):profile.category],
                ['', lang==='bn'?'অভিজ্ঞতা':'Experience', profile.experience],
                ['', lang==='bn'?'সনদ':'Certificate', profile.certificate],
              ].filter(([, v])=>v).map(([icon,label,value])=>(
                <div key={label} className="flex gap-3">
                  <span>{icon}</span>
                  <div>
                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">{label}</p>
                    <p className="text-sm text-gray-800">{value}</p>
                  </div>
                </div>
              ))}
              {profile.bio && (
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1">{lang==='bn'?'বায়ো':'Bio'}</p>
                  <p className="text-sm text-gray-700">{profile.bio}</p>
                </div>
              )}
            </div>
          </div>
        ) : <p className="text-center text-gray-400">Not found</p>}
      </motion.div>
    </motion.div>
  );
}

export default function AdminDashboard() {
  const { lang } = useLang();
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  // Permission check helper
  const can = (perm) => isAdmin || (user?.permissions || []).includes(perm);

  const [tab,   setTab]   = useState(() => {
    // subadmin-এর জন্য প্রথম available tab select করো
    if (!isAdmin) {
      const perms = user?.permissions || [];
      if (perms.includes('viewAnalytics'))   return 'analytics';
      if (perms.includes('manageJobs'))      return 'jobs';
      if (perms.includes('manageUsers'))     return 'seekers';
      if (perms.includes('manageBlogs'))     return 'blogs';
      if (perms.includes('manageCompanies')) return 'companies';
      if (perms.includes('manageAnnounce'))  return 'announce';
      return 'profile';
    }
    return 'jobs';
  });

  // সব tab এক জায়গায় — permission-based (sidebar + mobile chips দুটোই এটা ব্যবহার করে)
  const tabItems = [
    can('viewAnalytics')   && { id: 'analytics',  label: lang==='bn'?'অ্যানালিটিক্স':'Analytics' },
    can('manageJobs')      && { id: 'jobs',       label: lang==='bn'?'চাকরি':'Jobs' },
    can('manageJobs')      && { id: 'categories', label: lang==='bn'?'ক্যাটাগরি':'Categories' },
    can('manageUsers')     && { id: 'seekers',    label: lang==='bn'?'চাকরিপ্রার্থী':'Seekers' },
    can('manageUsers')     && { id: 'employers',  label: lang==='bn'?'নিয়োগকর্তা':'Employers' },
    can('manageUsers')     && { id: 'users',      label: lang==='bn'?'সব ইউজার':'All Users' },
    can('manageBlogs')     && { id: 'blogs',      label: lang==='bn'?'ব্লগ':'Blogs' },
    can('manageCompanies') && { id: 'companies',  label: lang==='bn'?'কোম্পানি':'Companies' },
    can('manageAnnounce')  && { id: 'announce',   label: lang==='bn'?'বিজ্ঞপ্তি':'Announce' },
    isAdmin                && { id: 'subadmins',  label: lang==='bn'?'সাব-অ্যাডমিন':'Sub-Admins' },
    isAdmin                && { id: 'payments',   label: lang==='bn'?'পেমেন্ট':'Payments' },
    can('manageJobs')      && { id: 'reports',    label: lang==='bn'?'রিপোর্ট':'Reports' },
    isAdmin                && { id: 'settings',   label: 'Payment Settings' },
                              { id: 'profile',    label: lang==='bn'?'প্রোফাইল':'Profile' },
  ].filter(Boolean);

  // Sidebar-এ tab list publish করি
  const { setNav } = useAdminNav();
  useEffect(() => {
    setNav({ items: tabItems, active: tab, select: setTab });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, lang, user]);
  const [stats, setStats] = useState({});
  const [jobs,  setJobs]  = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [jobFilter,  setJobFilter]  = useState('pending');
  const [userFilter, setUserFilter] = useState('');
  const [viewProfile, setViewProfile] = useState(null);
  // Blogs
  const [blogs, setBlogs] = useState([]);
  const [blogForm, setBlogForm] = useState({ title:'', description:'', category:'', image:null });
  const [editBlog, setEditBlog] = useState(null);
  // Companies
  const [companies, setCompanies] = useState([]);
  const [companyForm, setCompanyForm] = useState({ name:'', description:'', logo:'', coverImage:'', coverColor:'#2563eb' });
  const [editCompany, setEditCompany] = useState(null);
  const [formMsg, setFormMsg] = useState('');

  useEffect(() => {
    api.get('/admin/stats').then(r=>setStats(r.data)).catch(console.error);
  }, []);

  useEffect(() => {
    if (tab==='jobs') {
      setLoading(true);
      api.get(`/admin/jobs?status=${jobFilter}`)
        .then(r=>setJobs(r.data)).catch(console.error).finally(()=>setLoading(false));
    }
    if (tab==='users' || tab==='seekers' || tab==='employers') {
      setLoading(true);
      const role = tab==='seekers' ? 'seeker' : tab==='employers' ? 'employer' : userFilter;
      api.get(`/admin/users${role?`?role=${role}`:userFilter?`?role=${userFilter}`:''}`)
        .then(r=>setUsers(r.data)).catch(console.error).finally(()=>setLoading(false));
    }
    if (tab==='blogs') {
      setLoading(true);
      api.get('/blogs').then(r=>setBlogs(r.data)).catch(console.error).finally(()=>setLoading(false));
    }
    if (tab==='companies') {
      setLoading(true);
      api.get('/companies').then(r=>setCompanies(r.data)).catch(console.error).finally(()=>setLoading(false));
    }
  }, [tab, jobFilter, userFilter]);

  // Blog CRUD
  const saveBlog = async (e) => {
    e.preventDefault();
    setFormMsg(lang==='bn'?'সংরক্ষণ হচ্ছে...':'Saving...');
    try {
      const src = editBlog ? editBlog : blogForm;
      let imageBase64 = src.image || '';
      if (src.imageFile) {
        imageBase64 = await compressImage(src.imageFile);
      }
      const payload = {
        title: src.title,
        description: src.description,
        category: src.category,
        image: imageBase64,
        status: 'published',
      };
      if (editBlog) {
        const { data } = await api.put(`/blogs/${editBlog._id}`, payload);
        setBlogs(b => b.map(x => x._id===data._id ? data : x));
        setEditBlog(null);
      } else {
        const { data } = await api.post('/blogs', payload);
        setBlogs(b => [data, ...b]);
        setBlogForm({ title:'', description:'', category:'', imageFile:null });
      }
      setFormMsg(lang==='bn'?'সংরক্ষণ হয়েছে ':'Saved ');
      setTimeout(()=>setFormMsg(''), 2500);
    } catch(err) {
      setFormMsg(err.response?.data?.message || 'Error saving blog');
    }
  };
  const deleteBlog = async (id) => {
    if (!window.confirm(lang==='bn'?'ব্লগ মুছতে চান?':'Delete blog?')) return;
    await api.delete(`/blogs/${id}`);
    setBlogs(b => b.filter(x => x._id!==id));
  };

  // Company CRUD
  const saveCompany = async (e) => {
    e.preventDefault();
    setFormMsg(lang==='bn'?'সংরক্ষণ হচ্ছে...':'Saving...');
    try {
      const src = editCompany ? editCompany : companyForm;
      let logoBase64 = src.logo || '';
      if (src.logoFile) {
        logoBase64 = await compressImage(src.logoFile, 400, 0.85);
      }
      // Cover image — compress to max 1200px wide, quality 0.80
      let coverBase64 = src.coverImage || '';
      if (src.coverFile) {
        coverBase64 = await compressImage(src.coverFile, 1200, 0.80);
      }
      const payload = {
        name:        src.name,
        description: src.description || '',
        logo:        logoBase64,
        coverImage:  coverBase64,
        coverColor:  src.coverColor || '#2563eb',
      };
      if (editCompany) {
        const { data } = await api.put(`/companies/${editCompany._id}`, payload);
        setCompanies(c => c.map(x => x._id===data._id ? data : x));
        setEditCompany(null);
      } else {
        const { data } = await api.post('/companies', payload);
        setCompanies(c => [data, ...c]);
        setCompanyForm({ name:'', description:'', logo:'', coverImage:'', coverColor:'#2563eb' });
      }
      setFormMsg(lang==='bn'?'সংরক্ষণ হয়েছে ':'Saved ');
      setTimeout(()=>setFormMsg(''), 2500);
    } catch(err) {
      setFormMsg(err.response?.data?.message || 'Error saving company');
    }
  };
  const deleteCompany = async (id) => {
    if (!window.confirm(lang==='bn'?'কোম্পানি মুছতে চান?':'Delete company?')) return;
    await api.delete(`/companies/${id}`);
    setCompanies(c => c.filter(x => x._id!==id));
  };

  const approveJob = async (id) => {
    await api.put(`/admin/jobs/${id}/approve`);
    setJobs(j=>j.map(x=>x._id===id?{...x,status:'approved'}:x));
    setStats(s=>({...s, pendingJobs:(s.pendingJobs||1)-1, jobs:(s.jobs||0)+1}));
  };
  const rejectJob = async (id) => {
    await api.put(`/admin/jobs/${id}/reject`);
    setJobs(j=>j.map(x=>x._id===id?{...x,status:'rejected'}:x));
    setStats(s=>({...s, pendingJobs:(s.pendingJobs||1)-1}));
  };
  const deleteJob = async (id) => {
    if (!window.confirm(lang==='bn'?'মুছতে চান?':'Delete?')) return;
    await api.delete(`/admin/jobs/${id}`);
    setJobs(j=>j.filter(x=>x._id!==id));
  };
  const toggleUser = async (id) => {
    const { data } = await api.put(`/admin/users/${id}/toggle`);
    setUsers(u=>u.map(x=>x._id===id?{...x,isActive:data.isActive}:x));
  };
  const toggleVerify = async (id) => {
    const { data } = await api.put(`/admin/users/${id}/verify`);
    setUsers(u=>u.map(x=>x._id===id?{...x,isVerified:data.isVerified}:x));
  };
  const deleteUser = async (id) => {
    if (!window.confirm(lang==='bn'?'ইউজার মুছতে চান?':'Delete user?')) return;
    await api.delete(`/admin/users/${id}`);
    setUsers(u=>u.filter(x=>x._id!==id));
  };

  const toggleFeatured = async (id) => {
    const { data } = await api.put(`/admin/jobs/${id}/feature`);
    setJobs(j=>j.map(x=>x._id===id?{...x,featured:data.featured}:x));
  };

  const statusColor = { pending:'bg-yellow-100 text-yellow-700', approved:'bg-green-100 text-green-700', rejected:'bg-red-100 text-red-700' };

  // Seekers ও employers আলাদা করা (issue #1)
  const seekers   = users.filter(u => u.role === 'seeker');
  const employers = users.filter(u => u.role === 'employer');
  const displayUsers = tab==='seekers' ? seekers : tab==='employers' ? employers : users;

  const renderUserList = (list) => (
    <div className="space-y-3">
      {list.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center text-gray-400">
          <div className="text-4xl mb-2"><FaUsers className="inline align-[-2px]" /></div>
          <p>{lang==='bn'?'কোনো ইউজার নেই':'No users found'}</p>
        </div>
      ) : list.map(u=>(
        <motion.div key={u._id} whileHover={{ y:-1 }}
          className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {u.profilePic ? (
              <img referrerPolicy="no-referrer" src={u.profilePic} alt={u.name} className="w-11 h-11 rounded-xl object-cover border border-gray-200"/>
            ) : (
              <div className="w-11 h-11 rounded-xl bg-teal-800 text-white flex items-center justify-center text-sm font-bold shrink-0">
                {u.name?.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase()}
              </div>
            )}
            <div>
              <p className="font-bold text-gray-900 text-sm">{u.name}</p>
              <p className="text-xs text-gray-400">{u.email}</p>
              {u.phone && <p className="text-xs text-gray-400"><FaPhoneAlt className="inline align-[-2px]" /> {u.phone}</p>}
              {u.district && <p className="text-xs text-gray-400"><FaMapMarkerAlt className="inline align-[-2px]" /> {u.district}</p>}
              <div className="flex gap-1 mt-1">
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${u.role==='admin'?'bg-red-100 text-red-700':u.role==='employer'?'bg-blue-100 text-blue-700':'bg-green-100 text-green-700'}`}>{u.role}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${u.isActive?'bg-green-50 text-green-600':'bg-red-50 text-red-600'}`}>{u.isActive?(lang==='bn'?'সক্রিয়':'Active'):(lang==='bn'?'নিষ্ক্রিয়':'Inactive')}</span>
                {u.isVerified && <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700"><FaCheck className="inline align-[-2px]" /> Verified</span>}
                {u.plan && u.plan !== 'free' && <span className="text-xs px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">{u.plan}</span>}
              </div>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap justify-end shrink-0">
            <button onClick={()=>setViewProfile(u._id)}
              className="text-xs bg-[#ECFDF5] text-gray-900 border border-[#e8fbc0] px-3 py-1.5 rounded-xl hover:bg-[#ECFDF5] font-semibold">
              {lang==='bn'?'প্রোফাইল':'Profile'}
            </button>
            {u.role !== 'admin' && (
              <>
                <button onClick={()=>toggleVerify(u._id)}
                  title={u.isVerified ? 'Remove Verified Badge' : 'Give Verified Badge'}
                  className={`text-xs px-3 py-1.5 rounded-xl font-semibold border transition-colors
                    ${u.isVerified ? 'bg-blue-100 text-blue-700 border-blue-200' : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-blue-200 hover:text-blue-600'}`}>
                  {u.isVerified ? 'Verified' : 'Verify'}
                </button>
                <button onClick={()=>toggleUser(u._id)}
                  className={`text-xs px-3 py-1.5 rounded-xl font-semibold border ${u.isActive?'bg-yellow-50 text-yellow-700 border-yellow-200':'bg-green-50 text-green-700 border-green-200'}`}>
                  {u.isActive?(lang==='bn'?'নিষ্ক্রিয়':'Deactivate'):(lang==='bn'?'সক্রিয়':'Activate')}
                </button>
                <button onClick={()=>deleteUser(u._id)}
                  className="text-xs bg-red-50 text-red-600 border border-red-200 px-3 py-1.5 rounded-xl hover:bg-red-100 font-semibold">
                  <FaTrash className="inline align-[-2px]" />
                </button>
              </>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 fade-in">
      <motion.div initial={{ opacity:0, y:-16 }} animate={{ opacity:1, y:0 }} className="mb-6">
        <h1 className="text-2xl font-bold">{lang==='bn'?'অ্যাডমিন ড্যাশবোর্ড':'Admin Dashboard'}</h1>
        <p className="text-gray-400 text-sm mt-1">{lang==='bn'?'সব কিছু নিয়ন্ত্রণ করুন':'Manage everything from here'}</p>
      </motion.div>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          [stats.users||0,        lang==='bn'?'মোট ইউজার':'Total Users',        <FaUsers />],
          [stats.jobs||0,         lang==='bn'?'অনুমোদিত চাকরি':'Approved Jobs', <FaBriefcase />],
          [stats.pendingJobs||0,  lang==='bn'?'অনুমোদন বাকি':'Pending Jobs',    <FaClock />],
          [stats.applications||0, lang==='bn'?'মোট আবেদন':'Applications',       <FaClipboardList />],
        ].map(([v,l,i])=>(
          <motion.div key={l} whileHover={{ y:-2 }} className="bg-white border border-gray-200 rounded-2xl p-5">
            <div className="text-2xl mb-1 text-gray-900">{i}</div>
            <div className="text-2xl font-extrabold text-gray-900">{v}</div>
            <div className="text-sm text-gray-400">{l}</div>
          </motion.div>
        ))}
      </div>

      {/* TABS — mobile-এ horizontal chips; desktop-এ এগুলো বাম sidebar-এ দেখায় */}
      <div className="lg:hidden flex gap-1.5 mb-6 bg-gray-100 rounded-2xl p-1 overflow-x-auto scrollbar-hide">
        {tabItems.map(({ id: t, label: l }) => (
          <button key={t} onClick={()=>setTab(t)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${tab===t?'bg-white text-gray-900 shadow-sm':'text-gray-500 hover:text-gray-700'}`}>
            {l}
          </button>
        ))}
      </div>

      {/* Sub-admin অথচ কোনো permission নেই — পরিষ্কার বার্তা */}
      {!isAdmin && (user?.permissions || []).length === 0 && (
        <div className="mb-6 bg-amber-50 border border-amber-200 text-amber-800 rounded-2xl p-4 text-sm">
          {lang==='bn'
            ? 'আপনি sub-admin, কিন্তু মূল admin এখনো আপনাকে কোনো permission দেননি। মূল admin-কে বলুন Sub-Admins tab থেকে permission দিতে — তারপর এখানে tab গুলো দেখা যাবে।'
            : 'You are a sub-admin but the main admin has not granted you any permissions yet. Ask the main admin to assign permissions from the Sub-Admins tab.'}
        </div>
      )}

      {tab==='analytics' && can('viewAnalytics') && <AnalyticsTab lang={lang} />}

      {tab==='jobs' && can('manageJobs') && (
        <div>
          <div className="flex gap-2 mb-4 flex-wrap">
            {['pending','approved','rejected',''].map(f=>(
              <button key={f} onClick={()=>setJobFilter(f)}
                className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all border ${jobFilter===f?'bg-teal-800 text-white border-teal-700':'bg-white border-gray-200 text-gray-600'}`}>
                {f===''?(lang==='bn'?'সব':'All'):f==='pending'?(lang==='bn'?'অনুমোদন বাকি':'Pending'):f==='approved'?(lang==='bn'?'অনুমোদিত':'Approved'):(lang==='bn'?'প্রত্যাখ্যাত':'Rejected')}
              </button>
            ))}
          </div>
          {loading ? <div className="text-center py-16 text-gray-400"><FaSpinner className="inline align-[-2px] animate-spin" /></div> : (
            <div className="space-y-3">
              {jobs.length === 0 ? (
                <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center text-gray-400">
                  <div className="text-4xl mb-2"><FaClipboardList className="inline align-[-2px]" /></div>
                  <p>{lang==='bn'?'কোনো চাকরি নেই':'No jobs found'}</p>
                </div>
              ) : jobs.map(job=>(
                <motion.div key={job._id} whileHover={{ y:-1 }}
                  className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-gray-900">{job.title}</h3>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor[job.status]}`}>{job.status}</span>
                      {job.isUrgent && <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-semibold">{lang==='bn'?'জরুরি':'Urgent'}</span>}
                      {job.featured && <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-semibold"><FaStar className="inline align-[-2px]" /> {lang==='bn'?'ফিচার্ড':'Featured'}</span>}
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{job.employer?.orgName||job.employer?.name} · {job.district} · {job.salary}</p>
                    <p className="text-xs text-gray-400 mt-1">{new Date(job.createdAt).toLocaleDateString()} · {job.applicants?.length||0} {lang==='bn'?'আবেদন':'applicants'}</p>
                  </div>
                  <div className="flex gap-2 flex-wrap justify-end">
                    <button onClick={()=>toggleFeatured(job._id)}
                        className={`text-xs px-3 py-1.5 rounded-xl font-semibold border transition-all ${job.featured?'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100':'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'}`}>
                        {job.featured?(lang==='bn'?'ফিচার্ড সরান':'Unfeature'):(lang==='bn'?'ফিচার্ড করুন':'Feature')}
                      </button>
                    {job.status==='pending' && (
                      <>
                        <button onClick={()=>approveJob(job._id)} className="text-xs bg-green-50 text-green-700 border border-green-200 px-3 py-1.5 rounded-xl hover:bg-green-100 font-semibold"><FaCheckCircle className="inline align-[-2px]" /> {lang==='bn'?'অনুমোদন':'Approve'}</button>
                        <button onClick={()=>rejectJob(job._id)} className="text-xs bg-red-50 text-red-600 border border-red-200 px-3 py-1.5 rounded-xl hover:bg-red-100 font-semibold"><FaTimesCircle className="inline align-[-2px]" /> {lang==='bn'?'বাতিল':'Reject'}</button>
                      </>
                    )}
                    {job.status==='rejected' && (
                      <button onClick={()=>approveJob(job._id)} className="text-xs bg-green-50 text-green-700 border border-green-200 px-3 py-1.5 rounded-xl hover:bg-green-100 font-semibold"><FaCheckCircle className="inline align-[-2px]" /> {lang==='bn'?'অনুমোদন':'Approve'}</button>
                    )}
                    <button onClick={()=>deleteJob(job._id)} className="text-xs bg-red-50 text-red-600 border border-red-200 px-3 py-1.5 rounded-xl hover:bg-red-100 font-semibold"><FaTrash className="inline align-[-2px]" /> {lang==='bn'?'মুছুন':'Delete'}</button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab==='seekers' && can('manageUsers') && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm font-semibold text-gray-600">
              {lang==='bn'?`মোট চাকরিপ্রার্থী: ${seekers.length} জন`:`Total Seekers: ${seekers.length}`}
            </span>
          </div>
          {loading ? <div className="text-center py-16 text-gray-400"><FaSpinner className="inline align-[-2px] animate-spin" /></div> : renderUserList(seekers)}
        </div>
      )}

      {tab==='employers' && can('manageUsers') && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm font-semibold text-gray-600">
              {lang==='bn'?`মোট নিয়োগকর্তা: ${employers.length} জন`:`Total Employers: ${employers.length}`}
            </span>
          </div>
          {loading ? <div className="text-center py-16 text-gray-400"><FaSpinner className="inline align-[-2px] animate-spin" /></div> : renderUserList(employers)}
        </div>
      )}

      {/* CSV Export Buttons */}
      {(tab==='seekers'||tab==='employers'||tab==='users') && can('manageUsers') && (
        <div className="flex justify-end mb-3">
          <a
            href={`${import.meta.env.VITE_API_URL || ''}/api/csv/users?role=${tab==='seekers'?'seeker':tab==='employers'?'employer':''}`}
            target="_blank" rel="noreferrer"
            className="px-3 py-1.5 bg-emerald-600 text-white text-xs rounded-lg hover:bg-emerald-700 flex items-center gap-1.5"
          >
            <FaDownload className="inline align-[-2px]" /> CSV Export
          </a>
        </div>
      )}
      {tab==='jobs' && can('manageJobs') && (
        <div className="flex justify-end mb-3">
          <a
            href={`${import.meta.env.VITE_API_URL || ''}/api/csv/jobs`}
            target="_blank" rel="noreferrer"
            className="px-3 py-1.5 bg-emerald-600 text-white text-xs rounded-lg hover:bg-emerald-700 flex items-center gap-1.5"
          >
            <FaDownload className="inline align-[-2px]" /> CSV Export
          </a>
        </div>
      )}

      {tab==='users' && can('manageUsers') && (
        <div>
          <div className="flex gap-2 mb-4 flex-wrap">
            {['','seeker','employer','admin'].map(r=>(
              <button key={r} onClick={()=>setUserFilter(r)}
                className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all border ${userFilter===r?'bg-teal-800 text-white border-teal-700':'bg-white border-gray-200 text-gray-600'}`}>
                {r===''?(lang==='bn'?'সব':'All'):r==='seeker'?(lang==='bn'?'চাকরিপ্রার্থী':'Seekers'):r==='employer'?(lang==='bn'?'নিয়োগকর্তা':'Employers'):'Admin'}
              </button>
            ))}
          </div>
          {loading ? <div className="text-center py-16 text-gray-400"><FaSpinner className="inline align-[-2px] animate-spin" /></div> : renderUserList(users)}
        </div>
      )}

      {tab==='blogs' && can('manageBlogs') && (
        <div className="space-y-6">
          {/* Blog Form */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <h3 className="font-extrabold text-gray-900 mb-4 flex items-center gap-2">
              <FaBookOpen className="text-[#0F766E]"/>
              {editBlog ? (lang==='bn'?'ব্লগ সম্পাদনা':'Edit Blog') : (lang==='bn'?'নতুন ব্লগ যোগ করুন':'Add New Blog')}
            </h3>
            <form onSubmit={saveBlog} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm font-bold text-gray-700 mb-1.5 block">{lang==='bn'?'শিরোনাম':'Title'} *</span>
                  <input
                    required
                    value={editBlog ? editBlog.title : blogForm.title}
                    onChange={e => editBlog ? setEditBlog(b=>({...b,title:e.target.value})) : setBlogForm(b=>({...b,title:e.target.value}))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
                    style={{fontFamily:"'Hind Siliguri','Noto Sans Bengali',sans-serif"}}
                    placeholder={lang==='bn'?'ব্লগ শিরোনাম লিখুন...':'Enter blog title...'}
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-bold text-gray-700 mb-1.5 block">{lang==='bn'?'বিভাগ':'Category'} *</span>
                  <input
                    required
                    value={editBlog ? editBlog.category : blogForm.category}
                    onChange={e => editBlog ? setEditBlog(b=>({...b,category:e.target.value})) : setBlogForm(b=>({...b,category:e.target.value}))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
                    placeholder={lang==='bn'?'যেমন: ক্যারিয়ার টিপস':'e.g. Career Tips'}
                  />
                </label>
              </div>
              <label className="block">
                <span className="text-sm font-bold text-gray-700 mb-1.5 block">{lang==='bn'?'বিবরণ (বাংলা সমর্থিত)':'Description (Bangla supported)'} *</span>
                <textarea
                  required
                  rows={6}
                  value={editBlog ? editBlog.description : blogForm.description}
                  onChange={e => editBlog ? setEditBlog(b=>({...b,description:e.target.value})) : setBlogForm(b=>({...b,description:e.target.value}))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 resize-none"
                  style={{fontFamily:"'Hind Siliguri','Noto Sans Bengali',sans-serif",lineHeight:'1.9'}}
                  placeholder={lang==='bn'?'এখানে বাংলা বা ইংরেজিতে লিখুন...':'Write in Bangla or English...'}
                />
              </label>
              <label className="block">
                <span className="text-sm font-bold text-gray-700 mb-1.5 flex items-center gap-2"><FaImage/> {lang==='bn'?'ছবি':'Image'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={e => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    editBlog ? setEditBlog(b=>({...b,imageFile:file})) : setBlogForm(b=>({...b,imageFile:file}));
                  }}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#ECFDF5] file:text-gray-900"
                />
              </label>
              {formMsg && <p className="text-sm font-semibold text-green-600">{formMsg}</p>}
              <div className="flex gap-3">
                <button type="submit" className="bg-teal-800 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-teal-900 transition-all">
                  {editBlog ? (lang==='bn'?'আপডেট করুন':'Update Blog') : (lang==='bn'?'ব্লগ যোগ করুন':'Add Blog')}
                </button>
                {editBlog && (
                  <button type="button" onClick={()=>setEditBlog(null)} className="px-6 py-2.5 rounded-xl text-sm font-bold border border-gray-200 hover:bg-gray-50">
                    {lang==='bn'?'বাতিল':'Cancel'}
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Blog List */}
          <div className="space-y-3">
            <h3 className="font-extrabold text-gray-700 text-sm uppercase tracking-wide">{lang==='bn'?'প্রকাশিত ব্লগসমূহ':'Published Blogs'} ({blogs.length})</h3>
            {loading ? <div className="text-center py-10 text-gray-400"><FaSpinner className="inline align-[-2px] animate-spin" /></div> : blogs.length === 0 ? (
              <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-10 text-center text-gray-400">
                <FaBookOpen className="text-4xl mx-auto mb-2 opacity-30"/>
                <p>{lang==='bn'?'কোনো ব্লগ নেই':'No blogs yet'}</p>
              </div>
            ) : blogs.map(blog => (
              <motion.div key={blog._id} whileHover={{y:-1}}
                className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-4">
                {blog.image && (
                  <img src={blog.image} alt={blog.title}
                    className="w-16 h-16 rounded-xl object-cover border border-gray-200 shrink-0"/>
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-900 truncate" style={{fontFamily:"'Hind Siliguri','Noto Sans Bengali',sans-serif"}}>{blog.title}</p>
                  <p className="text-xs text-[#0F766E] font-semibold mt-0.5">{blog.category}</p>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-1" style={{fontFamily:"'Hind Siliguri','Noto Sans Bengali',sans-serif"}}>{blog.description?.substring(0,100)}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={()=>setEditBlog({...blog, imageFile:null})}
                    className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1.5 rounded-xl hover:bg-blue-100 font-semibold flex items-center gap-1">
                    <FaEdit/> {lang==='bn'?'সম্পাদনা':'Edit'}
                  </button>
                  <button onClick={()=>deleteBlog(blog._id)}
                    className="text-xs bg-red-50 text-red-600 border border-red-200 px-3 py-1.5 rounded-xl hover:bg-red-100 font-semibold flex items-center gap-1">
                    <FaTrash/> {lang==='bn'?'মুছুন':'Delete'}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {tab==='companies' && can('manageCompanies') && (
        <div className="space-y-6">
          {/* Company Form */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <h3 className="font-extrabold text-gray-900 mb-4 flex items-center gap-2">
              <FaBuilding className="text-[#0F766E]"/>
              {editCompany ? (lang==='bn'?'কোম্পানি সম্পাদনা':'Edit Company') : (lang==='bn'?'নতুন কোম্পানি যোগ করুন':'Add New Company')}
            </h3>
            <form onSubmit={saveCompany} className="space-y-4">
              {/* Live cover preview */}
              {(() => {
                const src = editCompany || companyForm;
                const hasImg = src.coverImage || src.coverFile;
                const previewStyle = hasImg && !src.coverFile
                  ? { backgroundImage: `url(${src.coverImage})`, backgroundSize:'cover', backgroundPosition:'center' }
                  : src.coverFile
                    ? { backgroundImage: `url(${URL.createObjectURL(src.coverFile)})`, backgroundSize:'cover', backgroundPosition:'center' }
                    : { backgroundColor: src.coverColor || '#2563eb' };
                return (
                  <div className="rounded-2xl overflow-hidden border border-gray-200">
                    <div className="h-20 relative" style={previewStyle}>
                      <div className="absolute inset-0 bg-black/10" />
                      <div className="absolute bottom-2 left-3 text-white text-xs font-bold opacity-70">
                        {lang==='bn'?'কভার প্রিভিউ':'Cover Preview'}
                      </div>
                    </div>
                  </div>
                );
              })()}

              <div className="grid md:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm font-bold text-gray-700 mb-1.5 block">{lang==='bn'?'কোম্পানির নাম':'Company Name'} *</span>
                  <input
                    required
                    value={editCompany ? editCompany.name : companyForm.name}
                    onChange={e => editCompany ? setEditCompany(c=>({...c,name:e.target.value})) : setCompanyForm(c=>({...c,name:e.target.value}))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
                    placeholder={lang==='bn'?'প্রতিষ্ঠানের নাম':'e.g. Islamic Foundation Bangladesh'}
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-bold text-gray-700 mb-1.5 flex items-center gap-2"><FaImage/> {lang==='bn'?'লোগো':'Logo'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={e => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      editCompany ? setEditCompany(c=>({...c,logoFile:file})) : setCompanyForm(c=>({...c,logoFile:file}));
                    }}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#ECFDF5] file:text-gray-900"
                  />
                </label>
              </div>

              {/* Cover image + color row */}
              <div className="grid md:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm font-bold text-gray-700 mb-1.5 flex items-center gap-2">
                    <FaImage/> {lang==='bn'?'কভার ছবি (যেকোনো সাইজ)':'Cover Image (any size)'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={e => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      editCompany ? setEditCompany(c=>({...c,coverFile:file})) : setCompanyForm(c=>({...c,coverFile:file}));
                    }}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#ECFDF5] file:text-gray-900"
                  />
                  <p className="text-xs text-gray-400 mt-1">{lang==='bn'?'ছবি না দিলে নিচের রঙ ব্যবহার হবে':'Color used if no image uploaded'}</p>
                </label>
                <label className="block">
                  <span className="text-sm font-bold text-gray-700 mb-1.5 block">
                    {lang==='bn'?'কভার রঙ (ব্যাকআপ)':'Cover Color (fallback)'}
                  </span>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={editCompany ? (editCompany.coverColor||'#2563eb') : (companyForm.coverColor||'#2563eb')}
                      onChange={e => editCompany ? setEditCompany(c=>({...c,coverColor:e.target.value})) : setCompanyForm(c=>({...c,coverColor:e.target.value}))}
                      className="w-12 h-10 rounded-lg border border-gray-200 cursor-pointer p-0.5"
                    />
                    <div className="flex gap-1 flex-wrap">
                      {['#2563eb','#0f172a','#065f46','#7c3aed','#b45309','#be123c'].map(c => (
                        <button key={c} type="button"
                          onClick={() => editCompany ? setEditCompany(x=>({...x,coverColor:c})) : setCompanyForm(x=>({...x,coverColor:c}))}
                          className="w-6 h-6 rounded-md border-2 border-white shadow-sm hover:scale-110 transition-transform"
                          style={{backgroundColor:c}}
                          title={c}
                        />
                      ))}
                    </div>
                  </div>
                </label>
              </div>

              <label className="block">
                <span className="text-sm font-bold text-gray-700 mb-1.5 block">{lang==='bn'?'বিবরণ (ঐচ্ছিক)':'Description (Optional)'}</span>
                <textarea
                  rows={3}
                  value={editCompany ? editCompany.description : companyForm.description}
                  onChange={e => editCompany ? setEditCompany(c=>({...c,description:e.target.value})) : setCompanyForm(c=>({...c,description:e.target.value}))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 resize-none"
                  style={{fontFamily:"'Hind Siliguri','Noto Sans Bengali',sans-serif"}}
                  placeholder={lang==='bn'?'সংক্ষিপ্ত বিবরণ...':'Short description...'}
                />
              </label>
              {formMsg && <p className="text-sm font-semibold text-green-600">{formMsg}</p>}
              <div className="flex gap-3">
                <button type="submit" className="bg-teal-800 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-teal-900 transition-all">
                  {editCompany ? (lang==='bn'?'আপডেট করুন':'Update') : (lang==='bn'?'কোম্পানি যোগ করুন':'Add Company')}
                </button>
                {editCompany && (
                  <button type="button" onClick={()=>setEditCompany(null)} className="px-6 py-2.5 rounded-xl text-sm font-bold border border-gray-200 hover:bg-gray-50">
                    {lang==='bn'?'বাতিল':'Cancel'}
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Company Grid */}
          <div>
            <h3 className="font-extrabold text-gray-700 text-sm uppercase tracking-wide mb-3">{lang==='bn'?'সকল কোম্পানি':'All Companies'} ({companies.length})</h3>
            {loading ? <div className="text-center py-10 text-gray-400"><FaSpinner className="inline align-[-2px] animate-spin" /></div> : companies.length === 0 ? (
              <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-10 text-center text-gray-400">
                <FaBuilding className="text-4xl mx-auto mb-2 opacity-30"/>
                <p>{lang==='bn'?'কোনো কোম্পানি নেই':'No companies yet'}</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {companies.map(company => (
                  <motion.div key={company._id} whileHover={{y:-2}}
                    className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-center overflow-hidden mb-3">
                      {company.logo ? (
                        <img src={company.logo} alt={company.name} className="w-full h-full object-contain p-1"/>
                      ) : (
                        <FaBuilding className="text-2xl text-gray-300"/>
                      )}
                    </div>
                    <p className="font-extrabold text-gray-900 text-sm">{company.name}</p>
                    {company.description && (
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">{company.description}</p>
                    )}
                    <div className="flex gap-2 mt-4">
                      <button onClick={()=>setEditCompany({...company, logoFile:null, coverFile:null})}
                        className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1.5 rounded-xl hover:bg-blue-100 font-semibold flex items-center gap-1">
                        <FaEdit/> {lang==='bn'?'সম্পাদনা':'Edit'}
                      </button>
                      <button onClick={()=>deleteCompany(company._id)}
                        className="text-xs bg-red-50 text-red-600 border border-red-200 px-3 py-1.5 rounded-xl hover:bg-red-100 font-semibold flex items-center gap-1">
                        <FaTrash/> {lang==='bn'?'মুছুন':'Delete'}
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}


      {tab==='announce' && can('manageAnnounce') && (
        <AnnouncementTab lang={lang} />
      )}

      {tab==='categories' && can('manageJobs') && (
        <AdminCategoriesTab lang={lang} />
      )}

      {tab==='subadmins' && isAdmin && (
        <SubAdminTab lang={lang} />
      )}

      {tab==='payments' && isAdmin && (
        <AdminPaymentsTab lang={lang} />
      )}

      {tab==='reports' && can('manageJobs') && (
        <AdminReportsTab lang={lang} />
      )}

      {tab==='settings' && isAdmin && (
        <AdminSiteSettingsTab lang={lang} />
      )}

      {tab==='profile' && (
        <ProfileSettings roleLabel={lang==='bn'?'অ্যাডমিন প্রোফাইল':'Admin Profile'} />
      )}

      {/* Profile Popup */}
      <AnimatePresence mode="wait">
        {viewProfile && (
          <UserProfilePopup userId={viewProfile} lang={lang} onClose={()=>setViewProfile(null)}/>
        )}
      </AnimatePresence>
    </div>
  );
}
