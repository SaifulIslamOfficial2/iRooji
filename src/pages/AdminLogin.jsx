import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash, FaShieldAlt, FaLock} from 'react-icons/fa';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function AdminLogin() {
  const [form, setForm]           = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError]         = useState('');
  const [loading, setLoading]     = useState(false);
  const navigate = useNavigate();
  const { login, logout } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      // AuthContext-এর login() ব্যবহার — localStorage + app memory দুটোই
      // একসাথে update হয়। আগে শুধু localStorage-এ লেখা হতো, ফলে dashboard
      // পুরনো user দেখে admin-কেও SUB-ADMIN ভাবত (tab আসত না)।
      const data = await login(form.email.trim(), form.password);

      // Only allow admin or subadmin
      if (data.role !== 'admin' && data.role !== 'subadmin') {
        await logout();
        setError('Access denied. Admin credentials required.');
        return;
      }

      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Logo + Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-800 rounded-2xl mb-4 shadow-md">
            <FaShieldAlt className="text-[#10B981] text-2xl" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">iRooji Admin</h1>
          <p className="text-gray-500 text-sm mt-1">Authorized personnel only</p>
        </div>

        {/* Login Card */}
        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">

          {error && (
            <div className="mb-5 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                required
                autoComplete="username"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="admin@irooji.com"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#10B981] focus:ring-2 focus:ring-primary-100 outline-none transition-all"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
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
                >
                  {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal-800 text-white font-bold py-3 rounded-xl hover:bg-teal-900 transition-all disabled:opacity-60 mt-2"
            >
              {loading ? 'Logging in...' : 'Login to Admin Panel'}
            </button>
          </form>

          {/* Back link */}
          <p className="text-center text-xs text-gray-400 mt-6">
            Not admin?{' '}
            <a href="/login" className="text-gray-600 hover:underline font-medium">
              Go to main login
            </a>
          </p>
        </div>

        <p className="text-center text-xs text-gray-400 mt-4">
          <FaLock className="inline align-[-2px]" /> This area is restricted to authorized administrators only
        </p>
      </div>
    </div>
  );
}
