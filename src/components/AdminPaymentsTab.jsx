import React, { useState, useEffect } from 'react';
import { FaCheck, FaCreditCard, FaHandPaper, FaLightbulb, FaLock, FaSpinner, FaThumbtack, FaTimes } from 'react-icons/fa';
import api from '../utils/api';

export default function AdminPaymentsTab({ lang }) {
  const [view, setView]         = useState('manual'); // manual | auto
  const [payments, setPayments] = useState([]);
  const [sslTxns, setSslTxns]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [filter, setFilter]     = useState('pending');
  const [msg, setMsg]           = useState('');

  useEffect(() => {
    if (view === 'manual') fetchPayments();
    else fetchSslTxns();
  }, [filter, view]);

  async function fetchSslTxns() {
    setLoading(true);
    try {
      const r = await api.get('/sslcommerz/admin/all');
      setSslTxns(r.data);
    } catch {} finally { setLoading(false); }
  }

  async function fetchPayments() {
    setLoading(true);
    try {
      const r = await api.get(`/payment/admin/all${filter ? `?status=${filter}` : ''}`);
      setPayments(r.data);
    } catch {} finally { setLoading(false); }
  }

  async function approve(id) {
    try {
      await api.put(`/payment/admin/${id}/approve`);
      setMsg('Payment approved!');
      fetchPayments();
    } catch (e) { setMsg(e.response?.data?.message || 'Error'); }
  }

  async function reject(id) {
    const note = prompt('Rejection কারণ লিখুন:');
    if (note === null) return;
    try {
      await api.put(`/payment/admin/${id}/reject`, { note });
      setMsg('Payment rejected');
      fetchPayments();
    } catch (e) { setMsg(e.response?.data?.message || 'Error'); }
  }

  const METHOD_COLORS = {
    bkash: 'bg-pink-100 text-pink-700',
    nagad: 'bg-orange-100 text-orange-700',
    rocket: 'bg-purple-100 text-purple-700',
    card: 'bg-blue-100 text-blue-700',
    admin: 'bg-gray-100 text-gray-700',
  };
  const STATUS_COLORS = {
    pending: 'bg-yellow-100 text-yellow-700',
    completed: 'bg-green-100 text-green-700',
    failed: 'bg-red-100 text-red-700',
    refunded: 'bg-gray-100 text-gray-600',
  };
  const PLAN_LABELS = {
    free: 'Free', basic: 'Basic', premium: 'Premium',
    contact_unlock: 'Contact Unlock',
    job_post: 'Job Post',
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-gray-900 text-lg"><FaCreditCard className="inline align-[-2px]" /> Payment Management</h2>
        <a href="/pricing" target="_blank"
          className="text-xs text-emerald-600 hover:underline">Plan দেখুন →</a>
      </div>

      {/* View Toggle — Manual (admin approve) vs SSLCommerz (auto, read-only) */}
      <div className="flex gap-2 mb-4">
        <button onClick={() => setView('manual')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all
            ${view === 'manual' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white border-gray-200 text-gray-600'}`}>
          <FaHandPaper className="inline align-[-2px]" /> Manual Requests
        </button>
        <button onClick={() => setView('auto')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all
            ${view === 'auto' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white border-gray-200 text-gray-600'}`}>
          <FaLock className="inline align-[-2px]" /> SSLCommerz (Auto)
        </button>
      </div>

      {msg && (
        <div className={`mb-4 px-4 py-2 rounded-lg text-sm ${!/error|failed|ব্যর্থ/i.test(msg || '') ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
          {msg}
        </div>
      )}

      {view === 'manual' && (
        <div className="flex gap-2 mb-4 flex-wrap">
          {['pending', 'completed', 'failed', ''].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all
                ${filter === s ? 'bg-teal-800 text-white border-teal-700' : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'}`}>
              {s === '' ? 'সব' : s === 'pending' ? 'Pending' : s === 'completed' ? 'Completed' : 'Failed'}
            </button>
          ))}
        </div>
      )}

      {view === 'auto' && (
        <div className="mb-4 px-4 py-2.5 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-700">
          <FaLightbulb className="inline align-[-2px]" /> এই transaction গুলো SSLCommerz automatically verify করেছে — কোনো approve/reject করার দরকার নেই, শুধু audit log হিসেবে দেখানো হচ্ছে।
        </div>
      )}

      {/* ── SSLCommerz Auto Transactions View ──────────────────────────────── */}
      {view === 'auto' && (
        loading ? (
          <div className="text-center py-16 text-gray-400"><FaSpinner className="inline align-[-2px] animate-spin" /> লোড হচ্ছে...</div>
        ) : sslTxns.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <div className="text-4xl mb-2"><FaLock className="inline align-[-2px]" /></div>
            <p>কোনো SSLCommerz transaction নেই</p>
          </div>
        ) : (
          <div className="space-y-3">
            {sslTxns.map(t => (
              <div key={t._id} className="bg-white border border-gray-200 rounded-xl p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-900">{t.user?.name}</span>
                      <span className="text-xs text-gray-400">{t.user?.email}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase">{t.purpose}</span>
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">৳{t.amount}</span>
                      {t.cardType && <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-full text-xs">{t.cardType}</span>}
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium
                        ${t.status === 'valid' ? 'bg-green-100 text-green-700' : t.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                        {t.status}
                      </span>
                    </div>
                    {t.relatedJob && <p className="text-xs text-gray-500 mt-1"><FaThumbtack className="inline align-[-2px]" /> Job: {t.relatedJob?.title}</p>}
                    <p className="text-xs text-gray-400 mt-1 font-mono">{t.tranId}</p>
                    <p className="text-xs text-gray-400">{new Date(t.createdAt).toLocaleString('bn-BD')}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {/* ── Manual Requests View ─────────────────────────────────────────────── */}
      {view === 'manual' && (
        loading ? (
          <div className="text-center py-16 text-gray-400"><FaSpinner className="inline align-[-2px] animate-spin" /> লোড হচ্ছে...</div>
        ) : payments.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <div className="text-4xl mb-2"><FaCreditCard className="inline align-[-2px]" /></div>
            <p>কোনো payment নেই</p>
          </div>
        ) : (
          <div className="space-y-3">
            {payments.map(p => (
              <div key={p._id} className="bg-white border border-gray-200 rounded-xl p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-900">{p.user?.name}</span>
                      <span className="text-xs text-gray-400">{p.user?.email}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase">
                        {PLAN_LABELS[p.plan] || p.plan}
                      </span>
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">৳{p.amount}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${METHOD_COLORS[p.method] || 'bg-gray-100 text-gray-600'}`}>
                        {p.method}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[p.status]}`}>
                        {p.status}
                      </span>
                    </div>
                    {p.relatedJob && (
                      <p className="text-xs text-gray-500 mt-1"><FaThumbtack className="inline align-[-2px]" /> Job: {p.relatedJob?.title}</p>
                    )}
                    {p.transactionId && (
                      <p className="text-xs text-gray-500 mt-1">TxID: <code className="bg-gray-100 px-1 rounded">{p.transactionId}</code></p>
                    )}
                    <p className="text-xs text-gray-400 mt-1">{new Date(p.createdAt).toLocaleString('bn-BD')}</p>
                  </div>
                  {p.status === 'pending' && (
                    <div className="flex gap-2">
                      <button onClick={() => approve(p._id)}
                        className="px-3 py-1.5 bg-emerald-600 text-white text-xs rounded-lg hover:bg-emerald-700 font-medium">
                        <FaCheck className="inline align-[-2px]" /> Approve
                      </button>
                      <button onClick={() => reject(p._id)}
                        className="px-3 py-1.5 bg-red-100 text-red-600 text-xs rounded-lg hover:bg-red-200 font-medium">
                        <FaTimes className="inline align-[-2px]" /> Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
}
