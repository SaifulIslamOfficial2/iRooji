import React, { useState, useEffect } from 'react';
import { FaCheck, FaPhoneAlt, FaSpinner, FaUnlock } from 'react-icons/fa';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import useSiteSettings from '../hooks/useSiteSettings';

const METHODS = [
  { id: 'bkash',  label: 'bKash',  color: 'bg-pink-50 border-pink-300 text-pink-700' },
  { id: 'nagad',  label: 'Nagad',  color: 'bg-orange-50 border-orange-300 text-orange-700' },
  { id: 'rocket', label: 'Rocket', color: 'bg-purple-50 border-purple-300 text-purple-700' },
];

/**
 * ContactUnlockGate — চাকরির phone/contact দেখানোর আগে payment wall
 * useAutoPaymentGateway চালু থাকলে SSLCommerz-এ redirect করে (instant verify)
 * বন্ধ থাকলে আগের মতো manual bKash/Nagad/Rocket form দেখায় (admin approval লাগে)
 */
export default function ContactUnlockGate({ jobId, phone, lang = 'bn' }) {
  const { user } = useAuth();
  const { settings } = useSiteSettings();
  const [status, setStatus]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [method, setMethod]   = useState('');
  const [txId, setTxId]       = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg]         = useState('');

  useEffect(() => {
    if (!user || ['admin','subadmin'].includes(user.role)) { setLoading(false); return; }
    api.get(`/contact-unlock/check/${jobId}`)
      .then(r => setStatus(r.data))
      .catch(() => setStatus({ unlocked: true }))
      .finally(() => setLoading(false));
  }, [jobId, user]);

  // SSLCommerz auto payment
  async function startAutoPayment() {
    setSubmitting(true); setMsg('');
    try {
      const r = await api.post('/sslcommerz/initiate', { purpose: 'contact_unlock', jobId });
      window.location.href = r.data.gatewayUrl; // SSLCommerz checkout page-এ পাঠিয়ে দাও
    } catch (e) {
      setMsg(e.response?.data?.message || 'Error');
      setSubmitting(false);
    }
  }

  // manual bKash/Nagad/Rocket fallback
  async function submitManualPayment() {
    if (!method || !txId.trim()) return setMsg(lang==='bn' ? 'সব তথ্য পূরণ করুন' : 'Fill all fields');
    setSubmitting(true); setMsg('');
    try {
      const r = await api.post('/contact-unlock/request', { jobId, method, transactionId: txId });
      if (r.data.unlocked) {
        setStatus({ unlocked: true, phone: r.data.phone });
      } else {
        setStatus(prev => ({ ...prev, pending: true }));
        setMsg(lang==='bn' ? 'Request জমা হয়েছে, Admin approve-এর অপেক্ষায়' : 'Submitted, waiting for admin approval');
      }
      setShowForm(false);
    } catch (e) {
      setMsg(e.response?.data?.message || 'Error');
    } finally { setSubmitting(false); }
  }

  // non-seeker or logged out — always show phone
  if (!user || ['admin','subadmin'].includes(user.role)) {
    return phone ? (
      <a href={`tel:${phone}`} className="text-sm text-green-700 mb-3 flex items-center gap-1 hover:underline">
        <FaPhoneAlt className="inline align-[-2px]" /> {phone}
      </a>
    ) : null;
  }

  if (loading) {
    return <div className="text-sm text-gray-400 mb-3"><FaSpinner className="inline align-[-2px] animate-spin" /> {lang==='bn'?'লোড হচ্ছে...':'Loading...'}</div>;
  }

  // already unlocked — show real phone
  // (server এখন locked অবস্থায় job API-তে phone পাঠায় না, তাই unlock check থেকে আসা phone-ই ব্যবহার করো)
  if (status?.unlocked) {
    const realPhone = status?.phone || phone;
    return realPhone ? (
      <a href={`tel:${realPhone}`} className="text-sm text-green-700 mb-3 flex items-center gap-1 hover:underline">
        <FaPhoneAlt className="inline align-[-2px]" /> {realPhone}
      </a>
    ) : null;
  }

  // pending manual approval
  if (status?.pending) {
    return (
      <div className="mb-3 px-3 py-2 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-700 text-sm flex items-center gap-2">
        <FaSpinner className="inline align-[-2px] animate-spin" /> {lang==='bn' ? 'Payment Admin approve-এর অপেক্ষায়...' : 'Waiting for admin approval...'}
      </div>
    );
  }

  // locked — show unlock prompt
  return (
    <div className="mb-3">
      <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
        <span className="text-gray-400"><FaPhoneAlt className="inline align-[-2px]" /></span>
        <span className="text-sm text-gray-400 blur-[3px] select-none">01XXXXXXXXX</span>
        <button
          onClick={() => settings.useAutoPaymentGateway ? startAutoPayment() : setShowForm(true)}
          disabled={submitting}
          className="ml-auto text-xs px-3 py-1.5 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors disabled:opacity-60"
        >
          {submitting
            ? '...'
            : `${lang==='bn' ? `৳${status?.price} দিয়ে Unlock করুন` : `Unlock for ৳${status?.price}`}`
          }
        </button>
      </div>

      {msg && <p className="text-xs text-red-500 mt-2">{msg}</p>}

      {/* Manual payment form — শুধু auto gateway বন্ধ থাকলে দেখাবে */}
      {showForm && !settings.useAutoPaymentGateway && (
        <div className="mt-3 bg-white border border-gray-200 rounded-xl p-4">
          <h4 className="text-sm font-bold text-gray-900 mb-3">
            <FaUnlock className="inline align-[-2px]" /> {lang==='bn' ? 'Contact Unlock করুন' : 'Unlock Contact'} — ৳{status?.price}
          </h4>
          <div className="space-y-2 mb-3">
            {METHODS.map(m => {
              const number = m.id === 'bkash' ? status?.bkashNumber : m.id === 'nagad' ? status?.nagadNumber : status?.rocketNumber;
              return (
                <div key={m.id} onClick={() => setMethod(m.id)}
                  className={`border-2 rounded-lg p-2.5 cursor-pointer flex items-center gap-2 text-sm
                    ${method === m.id ? 'border-emerald-500 bg-emerald-50' : m.color}`}>
                  <span className="font-bold w-14">{m.label}</span>
                  <span className="text-xs text-gray-500">{number || 'N/A'} {lang==='bn'?'তে send করুন':'- send here'}</span>
                  {method === m.id && <span className="ml-auto text-emerald-600"><FaCheck className="inline align-[-2px]" /></span>}
                </div>
              );
            })}
          </div>
          <input
            type="text"
            value={txId}
            onChange={e => setTxId(e.target.value)}
            placeholder={lang==='bn' ? 'Transaction ID' : 'Transaction ID'}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <div className="flex gap-2">
            <button onClick={submitManualPayment} disabled={submitting}
              className="flex-1 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 disabled:opacity-60">
              {submitting ? '...' : (lang==='bn' ? 'জমা দিন' : 'Submit')}
            </button>
            <button onClick={() => setShowForm(false)}
              className="flex-1 py-2 bg-gray-100 text-gray-600 text-sm font-medium rounded-lg hover:bg-gray-200">
              {lang==='bn' ? 'বাতিল' : 'Cancel'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
