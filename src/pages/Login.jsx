import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import { FaGoogle, FaEye, FaEyeSlash, FaMosque, FaWrench} from 'react-icons/fa';
import api from '../utils/api';

export default function Login() {
  const { login, googleLogin } = useAuth();
  const { lang } = useLang();
  const navigate = useNavigate();

  const [loginType, setLoginType] = useState('phone');
  const [form, setForm] = useState({ email: '', phone: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Forgot-password modal state
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotStatus, setForgotStatus] = useState(''); // 'sent' | 'error' | ''
  const [forgotMsg, setForgotMsg] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);

  // Login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const creds =
        loginType === 'phone'
          ? { phone: form.phone, password: form.password }
          : { email: form.email, password: form.password };
      const user = await login(creds.email || null, creds.password, creds.phone || null);
      // Single Account System: admin ছাড়া সবাই এক dashboard-এ
      if (user.role === 'admin' || user.role === 'subadmin') navigate('/admin');
      else navigate('/dashboard');
    } catch (err) {
      setError(
        err.response?.data?.message ||
          (lang === 'bn' ? 'লগইন ব্যর্থ হয়েছে' : 'Login failed')
      );
    } finally {
      setLoading(false);
    }
  };

  // Google login — Fix #1: don't hard-code 'seeker'; popup decides nothing
  //    New users will be redirected to /select-role by GoogleCallback
  const handleGoogle = async () => {
    setError('');
    setLoading(true);
    try {
      const user = await googleLogin(null);
      // Single Account System: role bachai নেই — সবাই /dashboard
      if (user.role === 'admin' || user.role === 'subadmin') navigate('/admin');
      else navigate('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.message || err.message;
      if (msg) setError(msg);
    } finally {
      setLoading(false);
    }
  };

  // Forgot password
  const [devLink, setDevLink] = useState('');

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    if (!forgotEmail.trim()) return;
    setForgotLoading(true);
    setForgotMsg(''); setForgotStatus(''); setDevLink('');
    try {
      const { data } = await api.post('/auth/forgot-password', { email: forgotEmail.trim() });
      setForgotStatus('sent');
      setForgotMsg(data.message || (lang === 'bn' ? 'পাঠানো হয়েছে!' : 'Sent!'));
      if (data.devLink) setDevLink(data.devLink); // dev mode link
    } catch (err) {
      setForgotStatus('error');
      setForgotMsg(err.response?.data?.message || (lang === 'bn' ? 'ব্যর্থ হয়েছে।' : 'Failed.'));
    } finally {
      setForgotLoading(false);
    }
  };

  // Render
  return (
    <>
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 fade-in">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-4xl"><FaMosque className="inline align-[-2px]" /></span>
              <span className="text-2xl font-bold text-gray-900">iRooji</span>
            </div>
            <h1 className="text-2xl font-bold">
              {lang === 'bn' ? 'লগইন করুন' : 'Sign In'}
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              {lang === 'bn'
                ? 'আপনার অ্যাকাউন্টে প্রবেশ করুন'
                : 'Access your iRooji account'}
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
            {/* Google button */}
            <button
              type="button"
              onClick={handleGoogle}
              className="w-full border border-gray-200 bg-white text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2 mb-5"
            >
              <FaGoogle className="text-red-500" />
              {lang === 'bn' ? 'Google দিয়ে লগইন করুন' : 'Continue with Google'}
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div className="h-px bg-gray-200 flex-1" />
              <span className="text-xs font-bold text-gray-400 uppercase">
                {lang === 'bn' ? 'অথবা' : 'or'}
              </span>
              <div className="h-px bg-gray-200 flex-1" />
            </div>

            {/* Phone / Email toggle */}
            <div className="flex bg-gray-100 rounded-2xl p-1 mb-6">
              {[
                ['phone', lang === 'bn' ? 'ফোনে লগইন' : 'Phone Login'],
                ['email', lang === 'bn' ? 'ইমেইলে লগইন' : 'Email Login'],
              ].map(([t, l]) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setLoginType(t)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    loginType === t
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-500'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl mb-5">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Phone or Email input */}
              {loginType === 'phone' ? (
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1.5 block">
                    {lang === 'bn' ? 'ফোন নম্বর' : 'Phone Number'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="01XXXXXXXXX"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#10B981] focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                  />
                </div>
              ) : (
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1.5 block">
                    {lang === 'bn' ? 'ইমেইল' : 'Email'}
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#10B981] focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                  />
                </div>
              )}

              {/* Password with show/hide toggle — Fix #4 */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-sm font-semibold text-gray-700">
                    {lang === 'bn' ? 'পাসওয়ার্ড' : 'Password'}
                  </label>
                  {/* Forgot password link — Fix #3 */}
                  <button
                    type="button"
                    onClick={() => { setShowForgot(true); setForgotStatus(''); setForgotMsg(''); setForgotEmail(''); }}
                    className="text-xs text-[#0F766E] hover:underline font-medium"
                  >
                    {lang === 'bn' ? 'পাসওয়ার্ড ভুলে গেছেন?' : 'Forgot password?'}
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="••••••••"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-12 text-sm focus:border-[#10B981] focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                    tabIndex={-1}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-teal-800 text-white font-bold py-3 rounded-xl hover:bg-teal-900 transition-all disabled:opacity-60"
              >
                {loading
                  ? lang === 'bn'
                    ? 'লোড হচ্ছে...'
                    : 'Loading...'
                  : lang === 'bn'
                  ? 'লগইন করুন'
                  : 'Sign In'}
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-5">
              {lang === 'bn' ? 'অ্যাকাউন্ট নেই?' : 'No account?'}{' '}
              <Link to="/register" className="text-gray-900 font-semibold hover:underline">
                {lang === 'bn' ? 'নিবন্ধন করুন' : 'Register'}
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* ── Forgot Password Modal ── Fix #3 */}
      {showForgot && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-8 relative">
            <button
              type="button"
              onClick={() => setShowForgot(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl font-bold"
              aria-label="Close"
            >
              ×
            </button>
            <h2 className="text-xl font-bold mb-1">
              {lang === 'bn' ? 'পাসওয়ার্ড রিসেট' : 'Reset Password'}
            </h2>
            <p className="text-sm text-gray-500 mb-5">
              {lang === 'bn'
                ? 'আপনার ইমেইল দিন। আমরা রিসেট লিঙ্ক পাঠাব।'
                : 'Enter your email and we will send a reset link.'}
            </p>

            {forgotStatus === 'sent' ? (
              <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-xl">
                {forgotMsg}
              {devLink && (
                <div className="mt-3 bg-amber-50 border border-amber-200 rounded-xl p-3">
                  <p className="text-xs text-amber-700 font-semibold mb-1"><FaWrench className="inline align-[-2px]" /> Dev Mode — Reset Link:</p>
                  <a href={devLink} className="text-xs text-gray-900 break-all hover:underline font-mono">{devLink}</a>
                </div>
              )}
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                {forgotStatus === 'error' && (
                  <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
                    {forgotMsg}
                  </div>
                )}
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1.5 block">
                    {lang === 'bn' ? 'ইমেইল' : 'Email'}
                  </label>
                  <input
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#10B981] focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                  />
                </div>
                <button
                  type="submit"
                  disabled={forgotLoading}
                  className="w-full bg-teal-800 text-white font-bold py-3 rounded-xl hover:bg-teal-900 transition-all disabled:opacity-60"
                >
                  {forgotLoading
                    ? lang === 'bn'
                      ? 'পাঠানো হচ্ছে...'
                      : 'Sending...'
                    : lang === 'bn'
                    ? 'রিসেট লিঙ্ক পাঠান'
                    : 'Send Reset Link'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
