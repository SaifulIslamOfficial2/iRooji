import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaPlus, FaTrash, FaPen, FaTags, FaCheckCircle, FaExclamationTriangle, FaTimes, FaLock } from 'react-icons/fa';
import api from '../utils/api';
import { MAIN_CATEGORY_IDS, getCategoryLabel } from '../utils/constants';
import { invalidateCategoriesCache } from '../hooks/useCategories';

/**
 * AdminCategoriesTab — admin পরে নতুন job category যোগ/এডিট/ডিলিট করতে পারে।
 * Built-in ৫টা category locked দেখায়; custom গুলো সম্পূর্ণ manage করা যায়।
 * Subcategory format: প্রতি লাইনে একটা — "English | বাংলা" (বাংলা optional)।
 */

const EMPTY_FORM = { label: '', labelBn: '', labelBl: '', subsText: '' };

function subsToText(cat) {
  return (cat.subcategories || [])
    .map((en) => (cat.subcategoriesBn?.[en] ? `${en} | ${cat.subcategoriesBn[en]}` : en))
    .join('\n');
}

function textToSubs(text) {
  return String(text || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [en, bn] = line.split('|').map((x) => x.trim());
      return { en, bn: bn || '' };
    })
    .filter((s) => s.en);
}

export default function AdminCategoriesTab({ lang }) {
  const t = (bn, en) => (lang === 'bn' ? bn : en);

  const [customs, setCustoms]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing]   = useState(null); // custom category id being edited
  const [form, setForm]         = useState(EMPTY_FORM);
  const [saving, setSaving]     = useState(false);
  const [msg, setMsg]           = useState(null); // {type:'ok'|'err', text}

  async function load() {
    setLoading(true);
    try {
      const { data } = await api.get('/categories/all');
      setCustoms(data || []);
    } catch (err) {
      setMsg({ type: 'err', text: err.response?.data?.message || 'Load failed' });
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => { load(); }, []);

  function openAdd() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
    setMsg(null);
  }

  function openEdit(cat) {
    setEditing(cat.id);
    setForm({ label: cat.label, labelBn: cat.labelBn || '', labelBl: cat.labelBl || '', subsText: subsToText(cat) });
    setShowForm(true);
    setMsg(null);
  }

  async function save(e) {
    e.preventDefault();
    if (!form.label.trim()) return;
    setSaving(true); setMsg(null);
    const payload = {
      label: form.label, labelBn: form.labelBn, labelBl: form.labelBl,
      subcategories: textToSubs(form.subsText),
    };
    try {
      if (editing) await api.put(`/categories/${editing}`, payload);
      else         await api.post('/categories', payload);
      invalidateCategoriesCache();
      setMsg({ type: 'ok', text: editing ? t('ক্যাটাগরি আপডেট হয়েছে', 'Category updated') : t('নতুন ক্যাটাগরি যোগ হয়েছে', 'Category added') });
      setShowForm(false);
      setForm(EMPTY_FORM);
      setEditing(null);
      load();
    } catch (err) {
      setMsg({ type: 'err', text: err.response?.data?.message || 'Save failed' });
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(cat) {
    try {
      await api.put(`/categories/${cat.id}`, { active: !cat.active });
      invalidateCategoriesCache();
      load();
    } catch (err) {
      setMsg({ type: 'err', text: err.response?.data?.message || 'Update failed' });
    }
  }

  async function remove(cat) {
    if (!window.confirm(t(`"${cat.label}" ক্যাটাগরি মুছে ফেলবেন?`, `Delete category "${cat.label}"?`))) return;
    try {
      await api.delete(`/categories/${cat.id}`);
      invalidateCategoriesCache();
      setMsg({ type: 'ok', text: t('ক্যাটাগরি মুছে ফেলা হয়েছে', 'Category deleted') });
      load();
    } catch (err) {
      setMsg({ type: 'err', text: err.response?.data?.message || 'Delete failed' });
    }
  }

  const input = 'w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#10B981]';

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
            <FaTags className="text-[#0F766E]" /> {t('জব ক্যাটাগরি ম্যানেজ', 'Manage Job Categories')}
          </h2>
          <p className="text-sm text-gray-400 mt-0.5">
            {t('নতুন ক্যাটাগরি যোগ করলে সাইটের সব dropdown ও homepage কার্ডে চলে আসবে', 'New categories appear in every dropdown and homepage card automatically')}
          </p>
        </div>
        <button onClick={openAdd}
          className="flex items-center gap-2 bg-teal-800 text-white text-sm font-bold px-4 py-2.5 rounded-xl hover:bg-teal-900 transition-all">
          <FaPlus /> {t('নতুন ক্যাটাগরি', 'Add Category')}
        </button>
      </div>

      {msg && (
        <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
          className={`flex items-start gap-2.5 p-3.5 rounded-xl border text-sm font-medium ${
            msg.type === 'err' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-green-50 border-green-200 text-green-700'}`}>
          {msg.type === 'err' ? <FaExclamationTriangle className="mt-0.5 shrink-0" /> : <FaCheckCircle className="mt-0.5 shrink-0" />}
          {msg.text}
        </motion.div>
      )}

      {/* Add/Edit form */}
      {showForm && (
        <motion.form initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} onSubmit={save}
          className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900">
              {editing ? t('ক্যাটাগরি এডিট', 'Edit Category') : t('নতুন ক্যাটাগরি', 'New Category')}
            </h3>
            <button type="button" onClick={() => { setShowForm(false); setEditing(null); }}
              className="text-gray-400 hover:text-gray-700"><FaTimes /></button>
          </div>
          <div className="grid md:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1">English Label *</label>
              <input required value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })}
                placeholder="e.g. Islamic School" className={input} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1">বাংলা Label</label>
              <input value={form.labelBn} onChange={(e) => setForm({ ...form, labelBn: e.target.value })}
                placeholder="যেমন: ইসলামিক স্কুল" className={input} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1">Banglish Label</label>
              <input value={form.labelBl} onChange={(e) => setForm({ ...form, labelBl: e.target.value })}
                placeholder="e.g. Islamic School" className={input} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">
              {t('সাব-ক্যাটাগরি — প্রতি লাইনে একটা, ফরম্যাট:', 'Subcategories — one per line, format:')} <code className="bg-gray-100 px-1 rounded">English | বাংলা</code>
            </label>
            <textarea rows={5} value={form.subsText} onChange={(e) => setForm({ ...form, subsText: e.target.value })}
              placeholder={'Teacher | শিক্ষক\nPrincipal | অধ্যক্ষ\nOffice Staff'}
              className={`${input} font-mono text-xs`} />
          </div>
          <button type="submit" disabled={saving}
            className="bg-teal-800 text-white text-sm font-bold px-6 py-2.5 rounded-xl hover:bg-teal-900 transition-all disabled:opacity-60">
            {saving ? t('সেভ হচ্ছে...', 'Saving...') : editing ? t('আপডেট করুন', 'Update') : t('যোগ করুন', 'Add')}
          </button>
        </motion.form>
      )}

      {/* Built-in categories (locked) */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5">
        <h3 className="font-bold text-gray-900 mb-3 text-sm flex items-center gap-2">
          <FaLock className="text-gray-400" /> {t('বিল্ট-ইন ক্যাটাগরি (পরিবর্তনযোগ্য নয়)', 'Built-in Categories (locked)')}
        </h3>
        <div className="flex flex-wrap gap-2">
          {MAIN_CATEGORY_IDS.map((id) => (
            <span key={id} className="text-xs font-semibold px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 border border-gray-200">
              {getCategoryLabel(id, lang)} <span className="text-gray-400">({id})</span>
            </span>
          ))}
        </div>
      </div>

      {/* Custom categories */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5">
        <h3 className="font-bold text-gray-900 mb-3 text-sm">
          {t('আপনার যোগ করা ক্যাটাগরি', 'Your Custom Categories')}
        </h3>
        {loading ? (
          <p className="text-center text-gray-400 py-8 text-sm">{t('লোড হচ্ছে...', 'Loading...')}</p>
        ) : customs.length === 0 ? (
          <p className="text-center text-gray-400 py-8 text-sm">
            {t('এখনো কোনো custom ক্যাটাগরি নেই — উপরের বাটন দিয়ে যোগ করুন', 'No custom categories yet — add one with the button above')}
          </p>
        ) : (
          <div className="space-y-3">
            {customs.map((cat) => (
              <div key={cat.id}
                className={`border rounded-xl p-4 flex flex-wrap items-start justify-between gap-3 ${cat.active ? 'border-gray-200' : 'border-gray-200 bg-gray-50 opacity-70'}`}>
                <div className="min-w-0">
                  <p className="font-bold text-gray-900 text-sm">
                    {cat.label}
                    {cat.labelBn && <span className="text-gray-500 font-medium"> · {cat.labelBn}</span>}
                    <span className="ml-2 text-[10px] font-mono text-gray-400">({cat.id})</span>
                    {!cat.active && (
                      <span className="ml-2 text-[10px] font-bold text-amber-600 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">
                        {t('বন্ধ', 'Inactive')}
                      </span>
                    )}
                  </p>
                  {cat.subcategories?.length > 0 && (
                    <p className="text-xs text-gray-500 mt-1">
                      {cat.subcategories.slice(0, 6).join(', ')}{cat.subcategories.length > 6 ? ` +${cat.subcategories.length - 6}` : ''}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => toggleActive(cat)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50">
                    {cat.active ? t('বন্ধ করুন', 'Deactivate') : t('চালু করুন', 'Activate')}
                  </button>
                  <button onClick={() => openEdit(cat)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-gray-200 text-teal-700 hover:bg-teal-50 flex items-center gap-1">
                    <FaPen /> {t('এডিট', 'Edit')}
                  </button>
                  <button onClick={() => remove(cat)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 flex items-center gap-1">
                    <FaTrash /> {t('মুছুন', 'Delete')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
