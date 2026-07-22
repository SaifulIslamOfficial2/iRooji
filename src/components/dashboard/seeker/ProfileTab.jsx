import React from 'react';
import { motion } from 'framer-motion';
import { JOB_CATEGORIES, JOB_CATEGORIES_BN, JOB_CATEGORY_MAP_EN, DISTRICTS_EN, districtLabel } from '../../../utils/constants';
import Avatar from '../../ui/Avatar';
import AlertMessage from '../../ui/AlertMessage';
import FormField from '../../forms/FormField';
import CvUpload from '../../CvUpload';

export default function ProfileTab({ lang, user, form, updateField, saveProfile, saved, saveErr, handlePicUpload, uploading, picInputRef }) {
  const t = (bn, en) => lang === 'bn' ? bn : en;

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6">
      <h2 className="font-bold text-lg mb-6">{t('প্রোফাইল আপডেট', 'Update Profile')}</h2>

      {/* Profile pic */}
      <div className="flex items-center gap-5 mb-6 pb-6 border-b border-gray-100">
        <div className="relative">
          <Avatar user={user} size="lg" shape="rounded" />
          {uploading && (
            <div className="absolute inset-0 rounded-2xl bg-black/50 flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </div>
        <div>
          <p className="font-semibold text-gray-900 mb-1">{t('প্রোফাইল ছবি', 'Profile Picture')}</p>
          <p className="text-xs text-gray-400 mb-2">{t('সর্বোচ্চ ৫ MB, JPG/PNG', 'Max 5MB, JPG or PNG')}</p>
          <input type="file" ref={picInputRef} onChange={handlePicUpload} accept="image/*" className="hidden" />
          <motion.button whileTap={{ scale: 0.97 }} onClick={() => picInputRef.current.click()}
            className="text-sm bg-[#ECFDF5] text-gray-900 border border-[#e8fbc0] px-4 py-2 rounded-xl font-semibold hover:bg-[#ECFDF5] transition-all">
            {uploading ? t('আপলোড হচ্ছে...', 'Uploading...') : t('ছবি পরিবর্তন করুন', 'Change Photo')}
          </motion.button>
        </div>
      </div>

      <AlertMessage message={saved ? t('প্রোফাইল সংরক্ষিত হয়েছে!', 'Profile saved!') : ''} variant="success" />
      <AlertMessage message={saveErr} variant="error" />

      <form onSubmit={saveProfile} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <FormField label={t('নাম', 'Name')}  value={form.name}  onChange={(e) => updateField('name', e.target.value)} />
          <FormField label={t('ফোন', 'Phone')} type="tel" value={form.phone} onChange={(e) => updateField('phone', e.target.value)} />
        </div>
        <FormField label={t('জেলা', 'District')} type="select" value={form.district} onChange={(e) => updateField('district', e.target.value)}>
          <option value="">{t('নির্বাচন করুন', 'Select')}</option>
          {DISTRICTS_EN.map((d) => <option key={d} value={d}>{districtLabel(d, lang)}</option>)}
        </FormField>
        <FormField label={t('বিভাগ', 'Category')} type="select" value={form.category} onChange={(e) => updateField('category', e.target.value)}>
          <option value="">{t('নির্বাচন করুন', 'Select')}</option>
          {JOB_CATEGORIES.map((c) => (
            <option key={c} value={c}>{lang === 'bn' ? (JOB_CATEGORIES_BN[c] || c) : (JOB_CATEGORY_MAP_EN[c] || c)}</option>
          ))}
        </FormField>
        <FormField label={t('বায়ো', 'Bio')} type="textarea" rows={3} value={form.bio} onChange={(e) => updateField('bio', e.target.value)} />
        <div className="flex items-center gap-3">
          <input type="checkbox" id="available" checked={form.isAvailable} onChange={(e) => updateField('isAvailable', e.target.checked)} className="w-4 h-4 accent-primary-700" />
          <label htmlFor="available" className="text-sm font-semibold text-gray-700">{t('চাকরির জন্য উপলব্ধ', 'Available for hire')}</label>
        </div>
        {/* Skills */}
        <FormField
          label={t('দক্ষতা (কমা দিয়ে আলাদা করুন)', 'Skills (comma separated)')}
          value={form.skills || ''}
          onChange={(e) => updateField('skills', e.target.value)}
          placeholder="যেমন: Quran teaching, Arabic, MS Office"
        />

        {/* Social Links */}
        <div className="grid grid-cols-2 gap-4">
          <FormField
            label="Facebook URL"
            value={form.socialLinks?.facebook || ''}
            onChange={(e) => updateField('socialLinks', { ...form.socialLinks, facebook: e.target.value })}
            placeholder="https://facebook.com/..."
          />
          <FormField
            label="LinkedIn URL"
            value={form.socialLinks?.linkedin || ''}
            onChange={(e) => updateField('socialLinks', { ...form.socialLinks, linkedin: e.target.value })}
            placeholder="https://linkedin.com/..."
          />
        </div>

        {/* Public Profile Toggle */}
        <div className="bg-gray-50 rounded-xl p-4 space-y-3">
          <p className="text-sm font-semibold text-gray-700">{t('প্রোফাইল সেটিংস', 'Profile Settings')}</p>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isProfilePublic !== false}
              onChange={(e) => updateField('isProfilePublic', e.target.checked)}
              className="w-4 h-4 accent-emerald-600"
            />
            <div>
              <span className="text-sm font-medium text-gray-700">{t('পাবলিক প্রোফাইল', 'Public Profile')}</span>
              <p className="text-xs text-gray-400">{t('Employer-রা আপনার প্রোফাইল দেখতে পারবে', 'Employers can view your profile')}</p>
            </div>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.jobAlertEmail !== false}
              onChange={(e) => updateField('jobAlertEmail', e.target.checked)}
              className="w-4 h-4 accent-emerald-600"
            />
            <div>
              <span className="text-sm font-medium text-gray-700">{t('Job Alert Email', 'Job Alert Email')}</span>
              <p className="text-xs text-gray-400">{t('নতুন চাকরির Email notification পান', 'Receive email on new matching jobs')}</p>
            </div>
          </label>
        </div>

        <button type="submit" className="w-full bg-teal-800 text-white font-bold py-3 rounded-xl hover:bg-teal-900 transition-all">
          {t('সংরক্ষণ করুন', 'Save Profile')}
        </button>
      </form>
      <div className="mt-6 pt-6 border-t border-gray-100">
        <CvUpload />
      </div>
    </div>
  );
}
