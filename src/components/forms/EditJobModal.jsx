import React, { useState } from 'react';
import Modal from '../ui/Modal';
import AlertMessage from '../ui/AlertMessage';
import FormField from './FormField';
import { DISTRICTS_EN, districtLabel } from '../../utils/constants';
import useCategories from '../../hooks/useCategories';
import { jobService } from '../../services/jobService';

/**
 * EditJobModal — job edit form extracted from EmployerDashboard.
 * 
 * Props:
 *   job     — the job object to edit
 *   lang    — current language
 *   onClose — () => void
 *   onSave  — (updatedJob) => void
 */
export default function EditJobModal({ job, lang, onClose, onSave }) {
  const cats = useCategories();
  const [form, setForm] = useState({
    title:       job.title,
    category:    job.category,
    salary:      job.salary,
    district:    job.district,
    description: job.description,
    type:        job.type,
    isUrgent:    job.isUrgent,
    phone:       job.phone  || '',
    image:       job.image  || '',
    deadline:    job.deadline ? new Date(job.deadline).toISOString().split('T')[0] : '',
  });
  const [err, setErr]     = useState('');
  const [saving, setSaving] = useState(false);

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSave = async (e) => {
    e.preventDefault();
    setErr('');
    setSaving(true);
    try {
      const updated = await jobService.update(job._id, form);
      onSave(updated);
    } catch (error) {
      setErr(error.response?.data?.message || 'Error saving job');
    } finally {
      setSaving(false);
    }
  };

  const t = (bn, en) => lang === 'bn' ? bn : en;

  return (
    <Modal open onClose={onClose} title={t('চাকরি সম্পাদনা করুন', 'Edit Job')} maxWidth="max-w-lg">
      <AlertMessage message={err} variant="error" />

      <form onSubmit={handleSave} className="space-y-4">
        <FormField
          label={t('শিরোনাম', 'Title')}
          value={form.title}
          onChange={set('title')}
          required
        />

        <div className="grid grid-cols-2 gap-3">
          <FormField label={t('বিভাগ', 'Category')} type="select" value={form.category} onChange={set('category')}>
            {cats.ids.map((c) => (
              <option key={c} value={c}>{cats.labelOf(c, lang)}</option>
            ))}
          </FormField>

          <FormField label={t('ধরন', 'Type')} type="select" value={form.type} onChange={set('type')}>
            <option value="Full-time">{t('পূর্ণকালীন', 'Full-time')}</option>
            <option value="Part-time">{t('খণ্ডকালীন', 'Part-time')}</option>
          </FormField>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <FormField label={t('বেতন', 'Salary')} value={form.salary} onChange={set('salary')} required />
          <FormField label={t('জেলা', 'District')} type="select" value={form.district} onChange={set('district')} required>
            <option value="">{t('নির্বাচন করুন', 'Select')}</option>
            {DISTRICTS_EN.map((d) => <option key={d} value={d}>{districtLabel(d, lang)}</option>)}
          </FormField>
        </div>

        <FormField
          label={t('বিবরণ', 'Description')}
          type="textarea"
          value={form.description}
          onChange={set('description')}
          required
          rows={4}
        />

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="urgent-edit"
            checked={form.isUrgent}
            onChange={(e) => setForm((prev) => ({ ...prev, isUrgent: e.target.checked }))}
            className="w-4 h-4 accent-primary-700"
          />
          <label htmlFor="urgent-edit" className="text-sm font-semibold text-gray-700">
            {t('জরুরি নিয়োগ', 'Mark as Urgent')}
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <FormField
            label={t('যোগাযোগের নম্বর', 'Contact Phone')}
            type="tel"
            value={form.phone}
            onChange={set('phone')}
            placeholder="01XXXXXXXXX"
          />
          <FormField
            label={t('আবেদনের শেষ তারিখ', 'Application Deadline')}
            type="date"
            value={form.deadline}
            onChange={set('deadline')}
          />
        </div>

        <FormField
          label={t('ছবির লিংক', 'Image URL')}
          type="url"
          value={form.image}
          onChange={set('image')}
          placeholder="https://..."
        />

        {form.image && (
          <div className="rounded-xl overflow-hidden h-24">
            <img
              src={form.image}
              alt="preview"
              className="w-full h-full object-cover"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-xl text-sm hover:bg-gray-50"
          >
            {t('বাতিল', 'Cancel')}
          </button>
          <button
            type="submit"
            disabled={saving}
            className="flex-1 bg-teal-800 text-white py-2.5 rounded-xl text-sm font-bold hover:bg-teal-900 disabled:opacity-60"
          >
            {saving ? '...' : t('সংরক্ষণ →', 'Save →')}
          </button>
        </div>
      </form>
    </Modal>
  );
}
