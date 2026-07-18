import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUserShield, FaPlus, FaEdit, FaTrash, FaCheck, FaTimes, FaEye, FaEyeSlash } from 'react-icons/fa';
import api from '../utils/api';

// permission labels and descriptions
const PERMISSION_CONFIG = {
  manageJobs:      { bn: 'চাকরি ম্যানেজ',      en: 'Manage Jobs',       desc: 'Approve / reject / delete / feature jobs' },
  manageUsers:     { bn: 'ইউজার ম্যানেজ',      en: 'Manage Users',      desc: 'Activate / deactivate / delete users' },
  manageBlogs:     { bn: 'ব্লগ ম্যানেজ',        en: 'Manage Blogs',      desc: 'Add / edit / delete blog posts' },
  manageCompanies: { bn: 'কোম্পানি ম্যানেজ',   en: 'Manage Companies',  desc: 'Add / edit / delete companies' },
  manageAnnounce:  { bn: 'বিজ্ঞপ্তি পাঠান',    en: 'Send Announcements',desc: 'Send notifications to all users' },
  viewAnalytics:   { bn: 'অ্যানালিটিক্স দেখা', en: 'View Analytics',    desc: 'Access traffic and user analytics' },
};

const ALL_PERMS = Object.keys(PERMISSION_CONFIG);

const emptyForm = {
  name: '', email: '', phone: '', password: '',
  permissions: [],
};

export default function SubAdminTab({ lang }) {
  const t = (bn, en) => lang === 'bn' ? bn : en;

  const [subadmins, setSubadmins]   = useState([]);
  const [loading, setLoading]       = useState(true);
  const [showForm, setShowForm]     = useState(false);
  const [editTarget, setEditTarget] = useState(null); // null = create mode
  const [form, setForm]             = useState(emptyForm);
  const [showPass, setShowPass]     = useState(false);
  const [saving, setSaving]         = useState(false);
  const [msg, setMsg]               = useState('');
  const [msgType, setMsgType]       = useState('success'); // 'success' | 'error'

  const flash = (text, type = 'success') => {
    setMsg(text); setMsgType(type);
    setTimeout(() => setMsg(''), 3000);
  };

  // Load subadmins
  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/subadmins');
      setSubadmins(data);
    } catch {
      flash(t('লোড করতে সমস্যা হয়েছে', 'Failed to load sub-admins'), 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  // Toggle permission in form
  const togglePerm = (perm) => {
    setForm(f => ({
      ...f,
      permissions: f.permissions.includes(perm)
        ? f.permissions.filter(p => p !== perm)
        : [...f.permissions, perm],
    }));
  };

  const selectAll = () => setForm(f => ({ ...f, permissions: [...ALL_PERMS] }));
  const clearAll  = () => setForm(f => ({ ...f, permissions: [] }));

  // Open create form
  const openCreate = () => {
    setEditTarget(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  // Open edit form
  const openEdit = (sa) => {
    setEditTarget(sa);
    setForm({
      name:        sa.name,
      email:       sa.email || '',
      phone:       sa.phone || '',
      password:    '',
      permissions: sa.permissions || [],
    });
    setShowForm(true);
  };

  // Save (create or update)
  const save = async () => {
    if (!form.name.trim()) return flash(t('নাম দিন', 'Name is required'), 'error');
    if (!editTarget && !form.password.trim())
      return flash(t('পাসওয়ার্ড দিন', 'Password is required for new sub-admin'), 'error');
    if (!form.phone.trim() && !form.email.trim())
      return flash(t('ফোন বা ইমেইল দিন', 'Phone or email is required'), 'error');
    if (form.permissions.length === 0)
      return flash(t('অন্তত একটা permission দিন', 'Select at least one permission'), 'error');

    setSaving(true);
    try {
      if (editTarget) {
        const payload = { name: form.name, permissions: form.permissions };
        if (form.password.trim()) payload.password = form.password;
        const { data } = await api.put(`/admin/subadmins/${editTarget._id}`, payload);
        setSubadmins(prev => prev.map(s => s._id === data._id ? data : s));
        flash(t('সফলভাবে আপডেট হয়েছে ', 'Updated successfully '));
      } else {
        const { data } = await api.post('/admin/subadmins', {
          name:        form.name.trim(),
          email:       form.email.trim() || undefined,
          phone:       form.phone.trim() || undefined,
          password:    form.password,
          permissions: form.permissions,
        });
        setSubadmins(prev => [data, ...prev]);
        flash(t('Sub-admin তৈরি হয়েছে ', 'Sub-admin created '));
      }
      setShowForm(false);
    } catch (err) {
      flash(err.response?.data?.message || t('সমস্যা হয়েছে', 'Something went wrong'), 'error');
    } finally {
      setSaving(false);
    }
  };

  // Toggle active/inactive
  const toggleActive = async (sa) => {
    try {
      const { data } = await api.put(`/admin/subadmins/${sa._id}`, { isActive: !sa.isActive });
      setSubadmins(prev => prev.map(s => s._id === sa._id ? { ...s, isActive: data.isActive } : s));
      flash(data.isActive ? t('সক্রিয় করা হয়েছে', 'Activated') : t('নিষ্ক্রিয় করা হয়েছে', 'Deactivated'));
    } catch {
      flash(t('সমস্যা হয়েছে', 'Error'), 'error');
    }
  };

  // Delete
  const remove = async (sa) => {
    if (!window.confirm(t(`"${sa.name}" কে মুছতে চান?`, `Delete "${sa.name}"?`))) return;
    try {
      await api.delete(`/admin/subadmins/${sa._id}`);
      setSubadmins(prev => prev.filter(s => s._id !== sa._id));
      flash(t('মুছে ফেলা হয়েছে', 'Deleted'));
    } catch {
      flash(t('মুছতে সমস্যা হয়েছে', 'Delete failed'), 'error');
    }
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
            <FaUserShield className="text-[#0F766E]" />
            {t('সাব-অ্যাডমিন ম্যানেজমেন্ট', 'Sub-Admin Management')}
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            {t('নির্দিষ্ট permission দিয়ে সহকারী admin বানান', 'Create assistants with specific permissions')}
          </p>
        </div>
        <button onClick={openCreate}
          className="flex items-center gap-2 bg-teal-800 text-white px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-teal-900 transition-all">
          <FaPlus className="text-xs" />
          {t('নতুন সাব-অ্যাডমিন', 'New Sub-Admin')}
        </button>
      </div>

      {/* Flash message */}
      <AnimatePresence>
        {msg && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className={`px-4 py-3 rounded-xl text-sm font-semibold ${
              msgType === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'
            }`}>
            {msg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create / Edit Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="bg-white border border-[#e8fbc0] rounded-2xl p-6 shadow-sm">
            <h3 className="font-extrabold text-gray-900 mb-5 text-base">
              {editTarget ? t('সাব-অ্যাডমিন সম্পাদনা', 'Edit Sub-Admin') : t('নতুন সাব-অ্যাডমিন তৈরি', 'Create Sub-Admin')}
            </h3>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              {/* Name */}
              <div>
                <label className="text-sm font-bold text-gray-700 mb-1.5 block">{t('নাম', 'Full Name')} *</label>
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#10B981]"
                  placeholder={t('পূর্ণ নাম', 'Full name')} />
              </div>
              {/* Password */}
              <div>
                <label className="text-sm font-bold text-gray-700 mb-1.5 block">
                  {editTarget ? t('নতুন পাসওয়ার্ড (ঐচ্ছিক)', 'New Password (optional)') : t('পাসওয়ার্ড', 'Password') + ' *'}
                </label>
                <div className="relative">
                  <input type={showPass ? 'text' : 'password'}
                    value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#10B981] pr-10"
                    placeholder={editTarget ? t('খালি রাখলে পরিবর্তন হবে না', 'Leave blank to keep unchanged') : '••••••••'} />
                  <button type="button" onClick={() => setShowPass(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPass ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>
              {/* Phone */}
              <div>
                <label className="text-sm font-bold text-gray-700 mb-1.5 block">{t('ফোন নম্বর', 'Phone Number')}</label>
                <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#10B981]"
                  placeholder="01XXXXXXXXX" disabled={!!editTarget} />
                {editTarget && <p className="text-xs text-gray-400 mt-1">{t('লগইন তথ্য পরিবর্তন করা যাবে না', 'Login info cannot be changed')}</p>}
              </div>
              {/* Email */}
              <div>
                <label className="text-sm font-bold text-gray-700 mb-1.5 block">{t('ইমেইল', 'Email')}</label>
                <input value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#10B981]"
                  placeholder="example@gmail.com" disabled={!!editTarget} />
              </div>
            </div>

            {/* Permissions */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-bold text-gray-700">{t('Permission সমূহ', 'Permissions')} *</label>
                <div className="flex gap-2">
                  <button type="button" onClick={selectAll}
                    className="text-xs text-gray-900 font-semibold hover:underline">{t('সব নির্বাচন', 'Select All')}</button>
                  <span className="text-gray-300">|</span>
                  <button type="button" onClick={clearAll}
                    className="text-xs text-gray-500 font-semibold hover:underline">{t('বাতিল', 'Clear All')}</button>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {ALL_PERMS.map(perm => {
                  const cfg = PERMISSION_CONFIG[perm];
                  const active = form.permissions.includes(perm);
                  return (
                    <button key={perm} type="button" onClick={() => togglePerm(perm)}
                      className={`flex items-start gap-3 p-3 rounded-xl border-2 text-left transition-all ${
                        active ? 'border-[#10B981] bg-[#ECFDF5]' : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}>
                      <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                        active ? 'bg-[#10B981] border-[#10B981]' : 'border-gray-300'
                      }`}>
                        {active && <FaCheck className="text-white text-[10px]" />}
                      </div>
                      <div>
                        <p className={`text-sm font-bold ${active ? 'text-gray-900' : 'text-gray-700'}`}>
                          {lang === 'bn' ? cfg.bn : cfg.en}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">{cfg.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button onClick={save} disabled={saving}
                className="bg-teal-800 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-teal-900 disabled:opacity-50 transition-all">
                {saving ? '...' : (editTarget ? t('আপডেট করুন', 'Update') : t('তৈরি করুন', 'Create'))}
              </button>
              <button onClick={() => setShowForm(false)}
                className="px-6 py-2.5 rounded-xl text-sm font-bold border border-gray-200 hover:bg-gray-50 transition-all">
                {t('বাতিল', 'Cancel')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sub-admin list */}
      {loading ? (
        <div className="text-center py-16 text-gray-400">
          <div className="w-8 h-8 border-4 border-[#10B981] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          {t('লোড হচ্ছে...', 'Loading...')}
        </div>
      ) : subadmins.length === 0 ? (
        <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-16 text-center text-gray-400">
          <FaUserShield className="text-5xl mx-auto mb-3 opacity-20" />
          <p className="font-semibold">{t('কোনো সাব-অ্যাডমিন নেই', 'No sub-admins yet')}</p>
          <p className="text-sm mt-1">{t('"নতুন সাব-অ্যাডমিন" বাটন চাপুন', 'Click "New Sub-Admin" to create one')}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {subadmins.map(sa => (
            <motion.div key={sa._id} whileHover={{ y: -1 }}
              className="bg-white border border-gray-200 rounded-2xl p-5">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                {/* Info */}
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-sm shrink-0">
                    {sa.name?.charAt(0)?.toUpperCase() || '?'}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-gray-900 text-sm">{sa.name}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                        sa.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {sa.isActive ? t('সক্রিয়', 'Active') : t('নিষ্ক্রিয়', 'Inactive')}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {sa.email || ''} {sa.phone ? `· ${sa.phone}` : ''}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-wrap">
                  <button onClick={() => toggleActive(sa)}
                    className={`text-xs px-3 py-1.5 rounded-xl font-semibold border transition-all ${
                      sa.isActive
                        ? 'bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100'
                        : 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
                    }`}>
                    {sa.isActive ? t('নিষ্ক্রিয়', 'Deactivate') : t('সক্রিয়', 'Activate')}
                  </button>
                  <button onClick={() => openEdit(sa)}
                    className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1.5 rounded-xl hover:bg-blue-100 font-semibold flex items-center gap-1">
                    <FaEdit className="text-[10px]" /> {t('সম্পাদনা', 'Edit')}
                  </button>
                  <button onClick={() => remove(sa)}
                    className="text-xs bg-red-50 text-red-600 border border-red-200 px-3 py-1.5 rounded-xl hover:bg-red-100 font-semibold flex items-center gap-1">
                    <FaTrash className="text-[10px]" /> {t('মুছুন', 'Delete')}
                  </button>
                </div>
              </div>

              {/* Permissions */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {sa.permissions?.length > 0 ? sa.permissions.map(perm => (
                  <span key={perm}
                    className="text-xs bg-[#ECFDF5] text-gray-900 border border-[#f0fde0] px-2.5 py-1 rounded-lg font-semibold">
                    {lang === 'bn' ? PERMISSION_CONFIG[perm]?.bn : PERMISSION_CONFIG[perm]?.en}
                  </span>
                )) : (
                  <span className="text-xs text-gray-400 italic">{t('কোনো permission নেই', 'No permissions')}</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
