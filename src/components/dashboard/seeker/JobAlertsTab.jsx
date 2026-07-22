import React, { useState, useEffect } from 'react';
import { FaBell, FaBellSlash } from 'react-icons/fa';
import api from '../../../utils/api';
import { DISTRICTS_EN, districtLabel } from '../../../utils/constants';
import useCategories from '../../../hooks/useCategories';
import { useLang } from '../../../context/LangContext';

const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Remote'];

export default function JobAlertsTab() {
  const { lang } = useLang();
  const cats = useCategories();
  const [alerts, setAlerts]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm]       = useState({ category: '', district: '', jobType: '' });
  const [adding, setAdding]   = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [msg, setMsg]         = useState('');

  useEffect(() => { fetchAlerts(); }, []);

  async function fetchAlerts() {
    try {
      const r = await api.get('/job-alert');
      setAlerts(r.data);
    } catch {} finally { setLoading(false); }
  }

  async function handleCreate() {
    if (!form.category && !form.district && !form.jobType) {
      return setMsg('কমপক্ষে একটি filter বেছে নিন');
    }
    setAdding(true); setMsg('');
    try {
      await api.post('/job-alert', form);
      setForm({ category: '', district: '', jobType: '' });
      setShowForm(false);
      fetchAlerts();
      setMsg('Job Alert তৈরি হয়েছে!');
    } catch (e) {
      setMsg(e.response?.data?.message || 'Error');
    } finally { setAdding(false); }
  }

  async function toggleAlert(id) {
    try {
      const r = await api.put(`/job-alert/${id}/toggle`);
      setAlerts(prev => prev.map(a => a._id === id ? { ...a, isActive: r.data.isActive } : a));
    } catch {}
  }

  async function deleteAlert(id) {
    if (!confirm('এই alert মুছে দিতে চান?')) return;
    try {
      await api.delete(`/job-alert/${id}`);
      setAlerts(prev => prev.filter(a => a._id !== id));
    } catch {}
  }

  if (loading) return <div className="py-8 text-center text-gray-400">লোড হচ্ছে...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold text-gray-900"><FaBell className="inline align-[-2px]" /> Job Alerts</h2>
          <p className="text-sm text-gray-500">নতুন চাকরি এলে email notification পাবেন</p>
        </div>
        {alerts.length < 5 && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors"
          >
            + নতুন Alert
          </button>
        )}
      </div>

      {msg && (
        <div className={`mb-4 px-4 py-3 rounded-lg text-sm ${!/error|failed|ব্যর্থ/i.test(msg || '') ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
          {msg}
        </div>
      )}

      {showForm && (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-5">
          <h3 className="font-semibold text-gray-800 mb-3 text-sm">নতুন Job Alert তৈরি করুন</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Category</label>
              <select
                value={form.category}
                onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">সব Category</option>
                {cats.ids.map((id) => (
                  <option key={id} value={id}>{cats.labelOf(id, 'bn')}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">জেলা</label>
              <select
                value={form.district}
                onChange={e => setForm(f => ({ ...f, district: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">সব জেলা</option>
                {DISTRICTS_EN.map(d => <option key={d} value={d}>{districtLabel(d, lang)}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Job Type</label>
              <select
                value={form.jobType}
                onChange={e => setForm(f => ({ ...f, jobType: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">সব Type</option>
                {JOB_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleCreate}
              disabled={adding}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 disabled:opacity-60"
            >
              {adding ? 'তৈরি হচ্ছে...' : 'তৈরি করুন'}
            </button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 text-gray-600 text-sm">বাতিল</button>
          </div>
        </div>
      )}

      {alerts.length === 0 ? (
        <div className="text-center py-10 text-gray-400">
          <div className="text-4xl mb-2"><FaBellSlash className="inline align-[-2px]" /></div>
          <p>এখনো কোনো Job Alert নেই</p>
          <p className="text-sm mt-1">নতুন alert তৈরি করুন এবং চাকরির আপডেট পান</p>
        </div>
      ) : (
        <div className="space-y-3">
          {alerts.map(alert => (
            <div key={alert._id} className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-4">
              <div className={`w-3 h-3 rounded-full flex-shrink-0 ${alert.isActive ? 'bg-emerald-500' : 'bg-gray-300'}`} />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap gap-2 text-xs">
                  {alert.category && (
                    <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full">
                      {cats.labelOf(alert.category, 'bn')}
                    </span>
                  )}
                  {alert.district && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full">{alert.district}</span>
                  )}
                  {alert.jobType && (
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full">{alert.jobType}</span>
                  )}
                  {!alert.category && !alert.district && !alert.jobType && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full">সব চাকরি</span>
                  )}
                </div>
                {alert.lastNotified && (
                  <p className="text-xs text-gray-400 mt-1">
                    সর্বশেষ notify: {new Date(alert.lastNotified).toLocaleDateString('bn-BD')}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => toggleAlert(alert._id)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors
                    ${alert.isActive ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'}`}
                >
                  {alert.isActive ? 'বন্ধ করুন' : 'চালু করুন'}
                </button>
                <button
                  onClick={() => deleteAlert(alert._id)}
                  className="px-3 py-1 bg-red-50 text-red-600 rounded-lg text-xs hover:bg-red-100 transition-colors"
                >
                  মুছুন
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-gray-400 mt-4 text-center">
        সর্বোচ্চ ৫টি alert · নতুন চাকরি approve হলে email পাবেন
      </p>
    </div>
  );
}
