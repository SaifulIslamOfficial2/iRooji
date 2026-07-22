import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaBriefcase,
  FaCamera,
  FaCheckCircle,
  FaEnvelope,
  FaIdBadge,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaSave,
  FaUserCircle,  FaTransgenderAlt} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { DISTRICTS_EN, JOB_CATEGORIES, JOB_CATEGORIES_BN, JOB_CATEGORIES_BL, districtLabel } from '../utils/constants';
import { useLang } from '../context/LangContext';
import api from '../utils/api';

export default function ProfileSettings({ roleLabel }) {
  const { user, updateUser } = useAuth();
  const { lang } = useLang();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    district: user?.district || '',
    bio: user?.bio || '',
    orgName: user?.orgName || '',
    orgType: user?.orgType || '',
    category: user?.category || '',
    experience: user?.experience || '',
    certificate: user?.certificate || '',
    isAvailable: user?.isAvailable !== false,
    gender: user?.gender || '',
  });
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);
  const picInputRef = useRef(null);

  // Single Account System: সবাই সব section দেখে — org তথ্য ঐচ্ছিক
  const isEmployer = true;
  const isSeeker = true;

  const setField = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaved(false);
    setError('');
    try {
      const { data } = await api.put('/profile', form);
      updateUser(data);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setError(err.response?.data?.message || 'Profile update failed');
    }
  };

  const uploadPhoto = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('profilePic', file);
      const { data } = await api.post('/profile/upload-pic', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      updateUser(data.user || { profilePic: data.profilePic });
    } catch (err) {
      setError(err.response?.data?.message || 'Photo upload failed');
    } finally {
      setUploading(false);
    }
  };

  const initials = user?.name?.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase() || 'U';

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-gray-200 rounded-lg p-5 md:p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-5 mb-5">
        <div className="flex items-center gap-4">
          <div className="relative">
            {user?.profilePic ? (
              <img referrerPolicy="no-referrer" src={user.profilePic} alt={user.name} className="w-16 h-16 rounded-lg object-cover border-2 border-[#e8fbc0]" />
            ) : (
              <div className="w-16 h-16 rounded-lg bg-teal-800 text-white flex items-center justify-center text-xl font-extrabold">
                {initials}
              </div>
            )}
            {uploading && (
              <div className="absolute inset-0 rounded-lg bg-black/50 flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
              </div>
            )}
          </div>
          <div>
            <p className="text-xs font-bold uppercase text-gray-900">{roleLabel || user?.role}</p>
            <h2 className="text-xl font-extrabold text-gray-950">Profile Settings</h2>
            <p className="text-sm text-gray-500">Keep your public profile accurate and trustworthy.</p>
          </div>
        </div>
        <input ref={picInputRef} type="file" accept="image/*" onChange={uploadPhoto} className="hidden" />
        <button
          type="button"
          onClick={() => picInputRef.current?.click()}
          className="inline-flex items-center justify-center gap-2 border border-[#e8fbc0] bg-[#ECFDF5] text-gray-900 font-bold px-4 py-2.5 rounded-lg hover:bg-[#ECFDF5]"
        >
          <FaCamera /> Change Photo
        </button>
      </div>

      {saved && (
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-lg mb-4">
          <FaCheckCircle /> Profile updated successfully.
        </div>
      )}
      {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg mb-4">{error}</div>}

      <form onSubmit={saveProfile} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <label className="block">
            <span className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-1.5"><FaUserCircle /> Name</span>
            <input value={form.name} onChange={(e) => setField('name', e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm" />
          </label>
          <label className="block">
            <span className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-1.5"><FaPhoneAlt /> Phone</span>
            <input type="tel" value={form.phone} onChange={(e) => setField('phone', e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm" />
          </label>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <label className="block">
            <span className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-1.5"><FaEnvelope /> Email</span>
            <input type="email" value={form.email} onChange={(e) => setField('email', e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm" />
          </label>
          <label className="block">
            <span className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-1.5"><FaMapMarkerAlt /> District</span>
            <select value={form.district} onChange={(e) => setField('district', e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm bg-white">
              <option value="">Select District</option>
              {DISTRICTS_EN.map((district) => <option key={district} value={district}>{districtLabel(district, lang)}</option>)}
            </select>
          </label>
        </div>

          <label className="block">
            <span className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-1.5"><FaTransgenderAlt className="inline align-[-2px]" /> Gender</span>
            <select value={form.gender} onChange={(e) => setField('gender', e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm bg-white">
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </label>
        {isEmployer && (
          <div className="grid md:grid-cols-2 gap-4">
            <label className="block">
              <span className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-1.5"><FaBriefcase /> Organization Name</span>
              <input value={form.orgName} onChange={(e) => setField('orgName', e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm" />
            </label>
            <label className="block">
              <span className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-1.5"><FaIdBadge /> Organization Type</span>
              <select value={form.orgType} onChange={(e) => setField('orgType', e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm bg-white">
                <option value="">Select Type</option>
                {['Mosque', 'Madrasa', 'Islamic School', 'Family', 'Corporate Mosque', 'Islamic NGO'].map((type) => <option key={type} value={type}>{type}</option>)}
              </select>
            </label>
          </div>
        )}

        {isSeeker && (
          <>
            <div className="grid md:grid-cols-2 gap-4">
              <label className="block">
                <span className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-1.5"><FaBriefcase /> Preferred Category</span>
                <select value={form.category} onChange={(e) => setField('category', e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm bg-white">
                  <option value="">Select Category</option>
                  {JOB_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {lang === 'bn' ? JOB_CATEGORIES_BN[category] || category : lang === 'bl' ? JOB_CATEGORIES_BL[category] || category : category}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-1.5"><FaIdBadge /> Experience</span>
                <input value={form.experience} onChange={(e) => setField('experience', e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm" />
              </label>
            </div>
            <label className="block">
              <span className="text-sm font-bold text-gray-700 mb-1.5 block">Certificate / Qualification</span>
              <input value={form.certificate} onChange={(e) => setField('certificate', e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm" />
            </label>
            <label className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">
              <input type="checkbox" checked={form.isAvailable} onChange={(e) => setField('isAvailable', e.target.checked)} className="w-4 h-4 accent-primary-700" />
              <span className="text-sm font-bold text-gray-700">Available for suitable roles</span>
            </label>
          </>
        )}

        <label className="block">
          <span className="text-sm font-bold text-gray-700 mb-1.5 block">Short Bio</span>
          <textarea value={form.bio} onChange={(e) => setField('bio', e.target.value)} rows={4} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm resize-none" />
        </label>

        <button type="submit" className="inline-flex items-center justify-center gap-2 bg-teal-800 text-white font-extrabold px-6 py-3 rounded-lg hover:bg-teal-900">
          <FaSave /> Save Profile
        </button>
      </form>
    </motion.div>
  );
}
