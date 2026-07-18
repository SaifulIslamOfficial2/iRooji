import React, { useState, useEffect } from 'react';
import { FaCheck, FaCheckCircle, FaFlag, FaMapMarkerAlt, FaSpinner } from 'react-icons/fa';
import api from '../utils/api';

const REASON_BN = {
  fake: 'ভুয়া চাকরি',
  spam: 'Spam / বিজ্ঞাপন',
  inappropriate: 'অনুচিত বিষয়বস্তু',
  duplicate: 'Duplicate',
  other: 'অন্যান্য',
};

export default function AdminReportsTab({ lang }) {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg]         = useState('');

  useEffect(() => { fetchReports(); }, []);

  async function fetchReports() {
    try {
      const r = await api.get('/report/admin/all?status=pending');
      setReports(r.data);
    } catch {} finally { setLoading(false); }
  }

  async function updateStatus(id, status) {
    try {
      await api.put(`/report/admin/${id}`, { status });
      setMsg(status === 'reviewed' ? 'Reviewed করা হয়েছে' : 'Dismissed করা হয়েছে');
      setReports(prev => prev.filter(r => r._id !== id));
    } catch (e) { setMsg('Error'); }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-gray-900 text-lg"><FaFlag className="inline align-[-2px]" /> Job Reports</h2>
        <span className="text-xs text-gray-400">{reports.length} pending</span>
      </div>

      {msg && (
        <div className="mb-4 px-4 py-2 rounded-lg bg-emerald-50 text-emerald-700 text-sm">{msg}</div>
      )}

      {loading ? (
        <div className="text-center py-16 text-gray-400"><FaSpinner className="inline align-[-2px] animate-spin" /></div>
      ) : reports.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <div className="text-4xl mb-2"><FaCheckCircle className="inline align-[-2px]" /></div>
          <p>কোনো pending report নেই</p>
        </div>
      ) : (
        <div className="space-y-3">
          {reports.map(r => (
            <div key={r._id} className="bg-white border border-gray-200 rounded-xl p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-gray-900 mb-1">{r.job?.title || 'Unknown Job'}</p>
                  <p className="text-xs text-gray-500"><FaMapMarkerAlt className="inline align-[-2px]" /> {r.job?.district} · {r.job?.category}</p>
                  <div className="flex gap-2 mt-2">
                    <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded-full text-xs font-medium">
                      {REASON_BN[r.reason] || r.reason}
                    </span>
                  </div>
                  {r.details && <p className="text-xs text-gray-600 mt-1">"{r.details}"</p>}
                  <p className="text-xs text-gray-400 mt-1">
                    রিপোর্টকারী: {r.reportedBy?.name} · {new Date(r.createdAt).toLocaleDateString('bn-BD')}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => updateStatus(r._id, 'reviewed')}
                    className="px-3 py-1.5 bg-emerald-100 text-emerald-700 text-xs rounded-lg hover:bg-emerald-200 font-medium"
                  >
                    <FaCheck className="inline align-[-2px]" /> Reviewed
                  </button>
                  <button
                    onClick={() => updateStatus(r._id, 'dismissed')}
                    className="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs rounded-lg hover:bg-gray-200 font-medium"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
