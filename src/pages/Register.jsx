import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGoogle, FaPhoneAlt, FaUserPlus, FaEye, FaEyeSlash, FaBuilding, FaUser, FaMosque} from 'react-icons/fa';
import { RiErrorWarningLine } from 'react-icons/ri';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import { DISTRICTS_EN, JOB_CATEGORIES, JOB_CATEGORIES_BL, JOB_CATEGORIES_BN, JOB_CATEGORY_MAP_EN } from '../utils/constants';

// Per-field inline error
function FieldError({ msg }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.p
          initial={{ opacity: 0, y: -4, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -4, height: 0 }}
          transition={{ duration: 0.18 }}
          className="flex items-center gap-1.5 mt-1.5 text-xs font-semibold text-red-600"
        >
          <RiErrorWarningLine className="flex-shrink-0 text-sm" />
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

// Validate all fields, return per-field error map
function validateForm(form, lang) {
  const bn = lang === 'bn';
  const err = {};

  if (!form.name.trim())
    err.name = bn ? 'নাম আবশ্যক' : 'Name is required';

  if (!form.phone.trim())
    err.phone = bn ? 'ফোন নম্বর আবশ্যক' : 'Phone number is required';
  else if (!/^01[3-9]\d{8}$/.test(form.phone.replace(/\s/g, '')))
    err.phone = bn ? 'সঠিক বাংলাদেশী নম্বর দিন (01XXXXXXXXX)' : 'Enter a valid BD number (01XXXXXXXXX)';

  if (!form.district)
    err.district = bn ? 'জেলা নির্বাচন করুন' : 'Please select a district';

  if (!form.email)
    err.email = bn ? 'ইমেইল আবশ্যক' : 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    err.email = bn ? 'সঠিক ইমেইল দিন' : 'Enter a valid email address';

  if (!form.password)
    err.password = bn ? 'পাসওয়ার্ড আবশ্যক' : 'Password is required';
  else if (form.password.length < 6)
    err.password = bn ? 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে' : 'Password must be at least 6 characters';

  return err;
}

export default function Register() {
  const { register, googleLogin } = useAuth();
  const { lang, t } = useLang();
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const defaultRole = params.get('role') === 'employer' ? 'employer' : 'seeker';
  const [form, setForm] = useState({
    name: '', phone: '', district: '', category: '', email: '', password: '',
    role: defaultRole, orgName: '', orgType: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading]         = useState(false);
  const [showPass, setShowPass]       = useState(false);

  const up = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    // clear that field's error as user types
    if (fieldErrors[field]) setFieldErrors((e) => ({ ...e, [field]: '' }));
  };

  const catLabel = (c) =>
    lang === 'bn' ? (JOB_CATEGORIES_BN[c] || c) : lang === 'bl' ? (JOB_CATEGORIES_BL[c] || c) : (JOB_CATEGORY_MAP_EN[c] || c);

  // Google login
  const handleGoogle = async () => {
    setServerError(''); setLoading(true);
    try {
      const user = await googleLogin();
      navigate('/dashboard');
    } catch (err) {
      setServerError(err.response?.data?.message || (lang === 'bn' ? 'Google লগইন ব্যর্থ' : 'Google login failed'));
    } finally {
      setLoading(false);
    }
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const errs = validateForm(form, lang);
    if (Object.keys(errs).length) {
      setFieldErrors(errs);
      // scroll to first error
      const first = document.querySelector('[data-field-error]');
      first?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setLoading(true);
    try {
      const user = await register(form);
      navigate('/dashboard');
    } catch (err) {
      setServerError(err.response?.data?.message || (lang === 'bn' ? 'নিবন্ধন ব্যর্থ। আবার চেষ্টা করুন।' : 'Registration failed. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 fade-in">
      <div className="w-full max-w-lg">

        {/* Heading */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-4xl"><FaMosque className="inline align-[-2px]" /></span>
            <span className="text-2xl font-bold text-gray-900">iRooji</span>
          </div>
          <h1 className="text-2xl font-extrabold text-gray-950">{t.register}</h1>
          <p className="text-gray-500 text-sm mt-1">
            {lang === 'bn'
              ? 'চাকরি খোঁজা ও নিয়োগ পোস্ট করার জন্য স্মার্ট অ্যাকাউন্ট'
              : 'A smarter account for finding jobs and hiring talent'}
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">

          {/* Google */}
          <button
            type="button"
            onClick={handleGoogle}
            disabled={loading}
            className="w-full border border-gray-200 bg-white text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2 mb-5 disabled:opacity-50"
          >
            <FaGoogle className="text-red-500" />
            {lang === 'bn' ? 'Google দিয়ে চালিয়ে যান' : 'Continue with Google'}
          </button>

          <div className="flex items-center gap-3 mb-5">
            <div className="h-px bg-gray-200 flex-1" />
            <span className="text-xs font-bold text-gray-400 uppercase">
              {lang === 'bn' ? 'অথবা ফর্ম পূরণ করুন' : 'or fill the form'}
            </span>
            <div className="h-px bg-gray-200 flex-1" />
          </div>

          {/* Server error */}
          {serverError && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl mb-4"
            >
              <RiErrorWarningLine className="text-base flex-shrink-0 mt-0.5" />
              {serverError}
            </motion.div>
          )}

          <motion.form
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="space-y-4"
            noValidate
          >
            {/* Name + Phone */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div data-field-error={fieldErrors.name ? true : undefined}>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">
                  {lang === 'bn' ? 'পূর্ণ নাম' : 'Full Name'} <span className="text-red-500">*</span>
                </label>
                <input
                  value={form.name}
                  onChange={(e) => up('name', e.target.value)}
                  className={`w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition-all focus:ring-2
                    ${fieldErrors.name
                      ? 'border-red-400 bg-red-50 focus:ring-red-200'
                      : 'border-gray-200 focus:border-[#10B981] focus:ring-primary-100'
                    }`}
                />
                <FieldError msg={fieldErrors.name} />
              </div>

              <div data-field-error={fieldErrors.phone ? true : undefined}>
                <label className="block text-sm font-bold text-gray-700 mb-1.5 flex items-center gap-1.5">
                  <FaPhoneAlt className="text-xs" />
                  {lang === 'bn' ? 'ফোন নম্বর' : 'Phone Number'} <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => up('phone', e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className={`w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition-all focus:ring-2
                    ${fieldErrors.phone
                      ? 'border-red-400 bg-red-50 focus:ring-red-200'
                      : 'border-gray-200 focus:border-[#10B981] focus:ring-primary-100'
                    }`}
                />
                <FieldError msg={fieldErrors.phone} />
              </div>
            </div>

            {/* District + Email */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div data-field-error={fieldErrors.district ? true : undefined}>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">
                  {lang === 'bn' ? 'জেলা' : 'District'} <span className="text-red-500">*</span>
                </label>
                <select
                  value={form.district}
                  onChange={(e) => up('district', e.target.value)}
                  className={`w-full border rounded-xl px-4 py-2.5 text-sm bg-white outline-none transition-all focus:ring-2
                    ${fieldErrors.district
                      ? 'border-red-400 bg-red-50 focus:ring-red-200'
                      : 'border-gray-200 focus:border-[#10B981] focus:ring-primary-100'
                    }`}
                >
                  <option value="">{lang === 'bn' ? 'জেলা নির্বাচন করুন' : 'Select district'}</option>
                  {DISTRICTS_EN.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
                <FieldError msg={fieldErrors.district} />
              </div>

              <div data-field-error={fieldErrors.email ? true : undefined}>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">
                  {lang === 'bn' ? 'ইমেইল' : 'Email'} <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => up('email', e.target.value)}
                  placeholder="email@example.com"
                  className={`w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition-all focus:ring-2
                    ${fieldErrors.email
                      ? 'border-red-400 bg-red-50 focus:ring-red-200'
                      : 'border-gray-200 focus:border-[#10B981] focus:ring-primary-100'
                    }`}
                />
                <FieldError msg={fieldErrors.email} />
              </div>
            </div>


            {/* Password */}
            <div data-field-error={fieldErrors.password ? true : undefined}>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">
                {lang === 'bn' ? 'পাসওয়ার্ড' : 'Password'} <span className="text-red-500">*</span>
              </label>
              <div className={`flex items-center border rounded-xl transition-all focus-within:ring-2
                ${fieldErrors.password
                  ? 'border-red-400 bg-red-50 focus-within:ring-red-200'
                  : 'border-gray-200 focus-within:border-[#10B981] focus-within:ring-primary-100'
                }`}
              >
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => up('password', e.target.value)}
                  placeholder={lang === 'bn' ? 'কমপক্ষে ৬ অক্ষর' : 'At least 6 characters'}
                  className="flex-1 px-4 py-2.5 text-sm bg-transparent outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  className="px-3 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                >
                  {showPass ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              <FieldError msg={fieldErrors.password} />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal-800 text-white font-extrabold py-3 rounded-xl hover:bg-teal-900 disabled:opacity-60 flex items-center justify-center gap-2 transition-colors"
            >
              <FaUserPlus />
              {loading
                ? (lang === 'bn' ? 'লোড হচ্ছে...' : 'Loading...')
                : (lang === 'bn' ? 'অ্যাকাউন্ট তৈরি করুন' : 'Create Account')
              }
            </button>
          </motion.form>

          <p className="text-center text-sm text-gray-500 mt-5">
            {lang === 'bn' ? 'ইতোমধ্যে অ্যাকাউন্ট আছে?' : 'Already have an account?'}{' '}
            <Link to="/login" className="text-gray-900 font-bold hover:underline">{t.login}</Link>
          </p>
        </div>

        <p className="text-center text-xs text-gray-400 mt-4 px-4">
          {lang === 'bn'
            ? 'রেজিস্ট্রেশন করলে আপনি iRooji-র ব্যবহারের শর্তাবলীতে সম্মত হচ্ছেন।'
            : 'By registering you agree to iRooji\'s terms of service.'}
        </p>
      </div>
    </div>
  );
}
