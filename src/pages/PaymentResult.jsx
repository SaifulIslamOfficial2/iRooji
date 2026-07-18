import React, { useState, useEffect } from 'react';
import { FaCheckCircle, FaSpinner, FaTimesCircle } from 'react-icons/fa';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../utils/api';
import SEOHead from '../components/SEOHead';

/**
 * PaymentResult — SSLCommerz success_url/fail_url redirect এখানে আসে
 * URL: /payment/success?tran_id=XXX  বা  /payment/fail?tran_id=XXX
 *
 * Note: success হিসেবে redirect হলেও আমরা backend-এ আবার status check করি,
 * কারণ IPN-ই সবচেয়ে নির্ভরযোগ্য source — browser redirect মাঝে মাঝে miss হতে পারে।
 */
export default function PaymentResult({ outcome }) {
  const [params] = useSearchParams();
  const tranId = params.get('tran_id');
  const [status, setStatus] = useState('checking'); // checking | valid | pending | failed
  const [info, setInfo]     = useState(null);

  useEffect(() => {
    if (!tranId) { setStatus(outcome === 'success' ? 'pending' : 'failed'); return; }

    let attempts = 0;
    const poll = setInterval(async () => {
      attempts++;
      try {
        const r = await api.get(`/sslcommerz/status/${tranId}`);
        setInfo(r.data);
        if (r.data.status === 'valid') {
          setStatus('valid');
          clearInterval(poll);
        } else if (r.data.status === 'failed' || r.data.status === 'cancelled') {
          setStatus('failed');
          clearInterval(poll);
        } else if (attempts >= 6) {
          // IPN আসতে দেরি হলে — ৬ বার (১২ সেকেন্ড) চেষ্টার পর pending দেখাও
          setStatus('pending');
          clearInterval(poll);
        }
      } catch {
        if (attempts >= 6) { setStatus('pending'); clearInterval(poll); }
      }
    }, 2000);

    return () => clearInterval(poll);
  }, [tranId, outcome]);

  const PURPOSE_LABEL = {
    contact_unlock: 'Contact Unlock',
    job_post: 'Job Post Credit',
    basic: 'Basic Plan',
    premium: 'Premium Plan',
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16">
      <SEOHead title="Payment Status" url="/payment" />
      <div className="max-w-md w-full bg-white border border-gray-200 rounded-2xl p-8 text-center shadow-sm">
        {status === 'checking' && (
          <>
            <div className="w-12 h-12 border-4 border-gray-200 border-t-emerald-600 rounded-full animate-spin mx-auto mb-4" />
            <h2 className="text-lg font-bold text-gray-900">পেমেন্ট যাচাই করা হচ্ছে...</h2>
            <p className="text-sm text-gray-500 mt-1">কয়েক সেকেন্ড অপেক্ষা করুন</p>
          </>
        )}

        {status === 'valid' && (
          <>
            <div className="text-6xl mb-4"><FaCheckCircle className="inline align-[-2px]" /></div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">পেমেন্ট সফল হয়েছে!</h2>
            {info?.purpose && (
              <p className="text-sm text-gray-500 mb-4">{PURPOSE_LABEL[info.purpose] || info.purpose} — ৳{info.amount}</p>
            )}
            <Link to="/" className="inline-block px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-medium hover:bg-emerald-700 transition-colors">
              হোমে ফিরে যান
            </Link>
          </>
        )}

        {status === 'pending' && (
          <>
            <div className="text-6xl mb-4"><FaSpinner className="inline align-[-2px] animate-spin" /></div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">পেমেন্ট প্রক্রিয়াধীন</h2>
            <p className="text-sm text-gray-500 mb-4">
              পেমেন্ট সম্পন্ন হলেও কনফার্মেশন আসতে কিছুটা সময় লাগছে। কিছুক্ষণ পর dashboard refresh করুন।
            </p>
            <Link to="/" className="inline-block px-6 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors">
              হোমে ফিরে যান
            </Link>
          </>
        )}

        {status === 'failed' && (
          <>
            <div className="text-6xl mb-4"><FaTimesCircle className="inline align-[-2px]" /></div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">পেমেন্ট ব্যর্থ হয়েছে</h2>
            <p className="text-sm text-gray-500 mb-4">পেমেন্ট সম্পন্ন হয়নি বা বাতিল হয়েছে। আবার চেষ্টা করুন।</p>
            <Link to="/" className="inline-block px-6 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors">
              হোমে ফিরে যান
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
