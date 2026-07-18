import React, { useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import api from '../utils/api';
import { FaEye, FaEyeSlash, FaCheckCircle, FaMosque} from 'react-icons/fa';

export default function ResetPassword() {
  const { lang } = useLang();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const token = params.get('token');

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [showCf, setShowCf] = useState(false);
  const [status, setStatus] = useState(''); // 'success' | 'error' | ''
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      setStatus('error');
      setMsg(lang === 'bn' ? 'পাসওয়ার্ড মিলছে না।' : 'Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      setStatus('error');
      setMsg(lang === 'bn' ? 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।' : 'Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    setMsg('');
    setStatus('');
    try {
      await api.post('/auth/reset-password', { token, password });
      setStatus('success');
      setMsg(lang === 'bn' ? 'পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে! এখন লগইন করুন।' : 'Password changed successfully! You can now log in.');
    } catch (err) {
      setStatus('error');
      setMsg(err.response?.data?.message || (lang === 'bn' ? 'ত্রুটি হয়েছে।' : 'Something went wrong.'));
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-center px-4">
        <div>
          <p className="text-red-600 font-semibold mb-4">
            {lang === 'bn' ? 'অবৈধ রিসেট লিঙ্ক।' : 'Invalid reset link.'}
          </p>
          <Link to="/login" className="text-gray-900 hover:underline font-semibold">
            {lang === 'bn' ? 'লগইন পেইজে ফিরুন' : 'Back to Login'}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 fade-in">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-4xl"><FaMosque className="inline align-[-2px]" /></span>
            <span className="text-2xl font-bold text-gray-900">iRooji</span>
          </div>
          <h1 className="text-2xl font-bold">{lang === 'bn' ? 'নতুন পাসওয়ার্ড সেট করুন' : 'Set New Password'}</h1>
          <p className="text-gray-500 text-sm mt-1">{lang === 'bn' ? 'শক্তিশালী পাসওয়ার্ড বেছে নিন' : 'Choose a strong password'}</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
          {status === 'success' ? (
            <div className="text-center space-y-4">
              <div className="text-4xl"><FaCheckCircle className="inline align-[-2px]" /></div>
              <p className="text-green-700 font-semibold">{msg}</p>
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="w-full bg-teal-800 text-white font-bold py-3 rounded-xl hover:bg-teal-900 transition-all"
              >
                {lang === 'bn' ? 'লগইন করুন' : 'Go to Login'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {status === 'error' && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">{msg}</div>
              )}
              {/* New Password */}
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1.5 block">
                  {lang === 'bn' ? 'নতুন পাসওয়ার্ড' : 'New Password'}
                </label>
                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-12 text-sm focus:border-[#10B981] focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                  />
                  <button type="button" onClick={() => setShowPw(v => !v)} tabIndex={-1}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1">
                    {showPw ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                  </button>
                </div>
              </div>
              {/* Confirm Password */}
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1.5 block">
                  {lang === 'bn' ? 'পাসওয়ার্ড নিশ্চিত করুন' : 'Confirm Password'}
                </label>
                <div className="relative">
                  <input
                    type={showCf ? 'text' : 'password'}
                    required
                    value={confirm}
                    onChange={e => setConfirm(e.target.value)}
                    placeholder="••••••••"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-12 text-sm focus:border-[#10B981] focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                  />
                  <button type="button" onClick={() => setShowCf(v => !v)} tabIndex={-1}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1">
                    {showCf ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                  </button>
                </div>
              </div>
              <button type="submit" disabled={loading}
                className="w-full bg-teal-800 text-white font-bold py-3 rounded-xl hover:bg-teal-900 transition-all disabled:opacity-60">
                {loading
                  ? (lang === 'bn' ? 'পরিবর্তন হচ্ছে...' : 'Updating...')
                  : (lang === 'bn' ? 'পাসওয়ার্ড পরিবর্তন করুন' : 'Update Password')}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
