import React, { useState } from 'react';
import { FaCheckCircle, FaFlag } from 'react-icons/fa';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const REASONS = [
  { id: 'fake',          label: 'ভুয়া চাকরি (Fake Job)' },
  { id: 'spam',          label: 'Spam / বিজ্ঞাপন' },
  { id: 'inappropriate', label: 'অনুচিত বিষয়বস্তু' },
  { id: 'duplicate',     label: 'Duplicate চাকরি' },
  { id: 'other',         label: 'অন্যান্য' },
];

export default function ReportJobModal({ jobId, jobTitle, onClose }) {
  const { user } = useAuth();
  const [reason, setReason]   = useState('');
  const [details, setDetails] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone]       = useState(false);
  const [error, setError]     = useState('');

  if (!user) return null;

  async function handleSubmit() {
    if (!reason) return setError('কারণ বেছে নিন');
    setLoading(true); setError('');
    try {
      await api.post(`/report/${jobId}`, { reason, details });
      setDone(true);
    } catch (e) {
      setError(e.response?.data?.message || 'Error');
    } finally { setLoading(false); }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
        {done ? (
          <div className="text-center py-4">
            <div className="text-5xl mb-3"><FaCheckCircle className="inline align-[-2px]" /></div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">রিপোর্ট জমা হয়েছে</h3>
            <p className="text-gray-500 text-sm mb-4">আমাদের team শীঘ্রই review করবে। ধন্যবাদ!</p>
            <button onClick={onClose} className="px-6 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700">
              বন্ধ করুন
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900"><FaFlag className="inline align-[-2px]" /> চাকরি রিপোর্ট করুন</h3>
                <p className="text-sm text-gray-500 mt-0.5 truncate max-w-xs">{jobTitle}</p>
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl leading-none">×</button>
            </div>

            <div className="space-y-2 mb-4">
              <p className="text-sm font-medium text-gray-700">কারণ বেছে নিন *</p>
              {REASONS.map(r => (
                <label key={r.id} className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition-colors
                  ${reason === r.id ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-gray-300'}`}>
                  <input
                    type="radio"
                    name="reason"
                    value={r.id}
                    checked={reason === r.id}
                    onChange={() => setReason(r.id)}
                    className="accent-red-500"
                  />
                  <span className="text-sm text-gray-700">{r.label}</span>
                </label>
              ))}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">বিস্তারিত (ঐচ্ছিক)</label>
              <textarea
                value={details}
                onChange={e => setDetails(e.target.value)}
                placeholder="আরো বিস্তারিত লিখুন..."
                rows={3}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
              />
            </div>

            {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

            <div className="flex gap-2">
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 py-2.5 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 disabled:opacity-60 transition-colors"
              >
                {loading ? 'জমা হচ্ছে...' : 'রিপোর্ট করুন'}
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                বাতিল
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
