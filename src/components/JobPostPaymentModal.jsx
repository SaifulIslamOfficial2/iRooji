import React, { useState } from 'react';
import { FaCheck, FaCheckCircle, FaCreditCard } from 'react-icons/fa';
import api from '../utils/api';
import useSiteSettings from '../hooks/useSiteSettings';

const METHODS = [
  { id: 'bkash',  label: 'bKash',  color: 'bg-pink-50 border-pink-300' },
  { id: 'nagad',  label: 'Nagad',  color: 'bg-orange-50 border-orange-300' },
  { id: 'rocket', label: 'Rocket', color: 'bg-purple-50 border-purple-300' },
];

/**
 * JobPostPaymentModal — employer-এর ফ্রি job limit শেষ হলে এই modal দেখায়
 * Auto gateway চালু থাকলে SSLCommerz-এ instant redirect করে
 * বন্ধ থাকলে আগের মতো manual bKash/Nagad/Rocket form (admin approval লাগে)
 */
export default function JobPostPaymentModal({ price, methods, onClose, lang = 'bn' }) {
  const { settings } = useSiteSettings();
  const [method, setMethod]   = useState('');
  const [txId, setTxId]       = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone]       = useState(false);
  const [error, setError]     = useState('');

  async function handleAutoPay() {
    setLoading(true); setError('');
    try {
      const r = await api.post('/sslcommerz/initiate', { purpose: 'job_post' });
      window.location.href = r.data.gatewayUrl;
    } catch (e) {
      setError(e.response?.data?.message || 'Error');
      setLoading(false);
    }
  }

  async function handleManualSubmit() {
    if (!method || !txId.trim()) return setError(lang==='bn' ? 'সব তথ্য পূরণ করুন' : 'Fill all fields');
    setLoading(true); setError('');
    try {
      await api.post('/payment/initiate', { plan: 'job_post', method, transactionId: txId });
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
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {lang==='bn' ? 'Payment জমা হয়েছে!' : 'Payment submitted!'}
            </h3>
            <p className="text-gray-500 text-sm mb-4">
              {lang==='bn' ? 'Admin approve করলে নতুন job post করতে পারবেন' : 'You can post a new job once admin approves'}
            </p>
            <button onClick={onClose} className="px-6 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700">
              {lang==='bn' ? 'বন্ধ করুন' : 'Close'}
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  <FaCreditCard className="inline align-[-2px]" /> {lang==='bn' ? 'নতুন Job Post করতে পেমেন্ট করুন' : 'Pay to Post a New Job'}
                </h3>
                <p className="text-sm text-gray-500 mt-0.5">৳{price}</p>
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl leading-none">×</button>
            </div>

            {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

            {settings.useAutoPaymentGateway ? (
              /* ── Auto gateway — সরাসরি একটা button, SSLCommerz নিজেই method choose করতে দেবে ── */
              <div>
                <p className="text-sm text-gray-500 mb-4">
                  {lang==='bn'
                    ? 'bKash, Nagad, Rocket অথবা Card — যেকোনো একটা দিয়ে instant payment করতে পারবেন।'
                    : 'Pay instantly with bKash, Nagad, Rocket, or Card.'}
                </p>
                <button
                  onClick={handleAutoPay}
                  disabled={loading}
                  className="w-full py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 disabled:opacity-60 transition-colors"
                >
                  {loading ? '...' : `${lang==='bn' ? `৳${price} পেমেন্ট করুন` : `Pay ৳${price} Now`}`}
                </button>
              </div>
            ) : (
              /* ── Manual mode — bKash/Nagad/Rocket number দেখিয়ে Transaction ID নেওয়া ── */
              <>
                <div className="space-y-2 mb-4">
                  {METHODS.map(m => {
                    const number = m.id === 'bkash' ? methods?.bkashNumber : m.id === 'nagad' ? methods?.nagadNumber : methods?.rocketNumber;
                    return (
                      <div key={m.id} onClick={() => setMethod(m.id)}
                        className={`border-2 rounded-xl p-3 cursor-pointer flex items-center gap-3 transition-colors
                          ${method === m.id ? 'border-emerald-500 bg-emerald-50' : m.color}`}>
                        <span className="font-bold text-sm w-16">{m.label}</span>
                        <span className="text-gray-500 text-xs">{number || 'N/A'} {lang==='bn'?'তে send করুন':'- send here'}</span>
                        {method === m.id && <span className="ml-auto text-emerald-600"><FaCheck className="inline align-[-2px]" /></span>}
                      </div>
                    );
                  })}
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Transaction ID *</label>
                  <input
                    type="text"
                    value={txId}
                    onChange={e => setTxId(e.target.value)}
                    placeholder={lang==='bn' ? 'যেমন: 8N4A2K3XYZ' : 'e.g. 8N4A2K3XYZ'}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleManualSubmit}
                    disabled={loading}
                    className="flex-1 py-2.5 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 disabled:opacity-60"
                  >
                    {loading ? '...' : (lang==='bn' ? 'জমা দিন' : 'Submit')}
                  </button>
                  <button onClick={onClose} className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200">
                    {lang==='bn' ? 'বাতিল' : 'Cancel'}
                  </button>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
