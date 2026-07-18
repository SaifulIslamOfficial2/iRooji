import React, { useEffect, useState } from 'react';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../utils/api';

export default function VerifyEmail() {
  const [params] = useSearchParams();
  const [status, setStatus] = useState('loading'); // loading | success | error
  const [message, setMessage] = useState('');

  useEffect(() => {
    const token = params.get('token');
    if (!token) { setStatus('error'); setMessage('Invalid verification link'); return; }
    api.get(`/auth/verify-email?token=${token}`)
      .then(r => { setStatus('success'); setMessage(r.data.message); })
      .catch(e => { setStatus('error'); setMessage(e.response?.data?.message || 'Verification failed'); });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <motion.div initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }}
        className="bg-white border border-gray-200 rounded-2xl p-10 max-w-sm w-full text-center shadow-sm">
        {status === 'loading' && (
          <>
            <div className="w-12 h-12 border-4 border-teal-700 border-t-transparent rounded-full animate-spin mx-auto mb-4"/>
            <p className="text-gray-500">ইমেইল যাচাই হচ্ছে...</p>
          </>
        )}
        {status === 'success' && (
          <>
            <div className="text-5xl mb-4"><FaCheckCircle className="inline align-[-2px]" /></div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">ইমেইল যাচাই সম্পন্ন!</h2>
            <p className="text-gray-500 text-sm mb-6">{message}</p>
            <Link to="/login" className="bg-teal-800 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-teal-900 transition-all">
              লগইন করুন →
            </Link>
          </>
        )}
        {status === 'error' && (
          <>
            <div className="text-5xl mb-4"><FaTimesCircle className="inline align-[-2px]" /></div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">যাচাই ব্যর্থ হয়েছে</h2>
            <p className="text-gray-500 text-sm mb-6">{message}</p>
            <Link to="/login" className="text-gray-900 font-semibold text-sm hover:underline">লগইন পেজে যান</Link>
          </>
        )}
      </motion.div>
    </div>
  );
}
