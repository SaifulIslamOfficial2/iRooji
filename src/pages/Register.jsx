import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGoogle,
  FaPhoneAlt,
  FaUserPlus,
  FaEye,
  FaEyeSlash,
  FaBuilding,
  FaUser,
  FaMosque,
} from "react-icons/fa";
import { RiErrorWarningLine } from "react-icons/ri";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LangContext";
import {
  DISTRICTS_EN,
  districtLabel,
  JOB_CATEGORIES,
  JOB_CATEGORIES_BL,
  JOB_CATEGORIES_BN,
  JOB_CATEGORY_MAP_EN,
} from "../utils/constants";
import logo from "../image/logo.png";

// Per-field inline error
function FieldError({ msg }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.p
          initial={{ opacity: 0, y: -4, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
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
  const bn = lang === "bn";
  // ৩ ভাষা helper — bn / en / bl (Banglish)
  const tr = (b, e, l) => (lang === "bn" ? b : lang === "bl" ? l : e);
  const err = {};

  if (!form.name.trim()) err.name = tr("নাম আবশ্যক", "Name is required", "Naam aboshyok");

  if (!form.phone.trim())
    err.phone = tr("ফোন নম্বর আবশ্যক", "Phone number is required", "Phone number aboshyok");
  else if (!/^01[3-9]\d{8}$/.test(form.phone.replace(/\s/g, "")))
    err.phone = tr("সঠিক বাংলাদেশী নম্বর দিন (01XXXXXXXXX)", "Enter a valid BD number (01XXXXXXXXX)", "Shothik BD number din (01XXXXXXXXX)");

  if (!form.district)
    err.district = tr("জেলা নির্বাচন করুন", "Please select a district", "Jela nirbachon korun");

  if (!form.email) err.email = tr("ইমেইল আবশ্যক", "Email is required", "Email aboshyok");
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    err.email = tr("সঠিক ইমেইল দিন", "Enter a valid email address", "Shothik email din");

  if (!form.password)
    err.password = tr("পাসওয়ার্ড আবশ্যক", "Password is required", "Password aboshyok");
  else if (form.password.length < 6)
    err.password = tr("পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে", "Password must be at least 6 characters", "Password kompokkhe 6 okkhor hote hobe");

  return err;
}

export default function Register() {
  const { register, googleLogin } = useAuth();
  const { lang, t } = useLang();
  const tr = (b, e, l) => (lang === "bn" ? b : lang === "bl" ? l : e);
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const defaultRole = params.get("role") === "employer" ? "employer" : "seeker";
  const [form, setForm] = useState({
    name: "",
    phone: "",
    district: "",
    category: "",
    email: "",
    password: "",
    role: defaultRole,
    orgName: "",
    orgType: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [verifyPending, setVerifyPending] = useState(null); // email — set হলে "check your email" screen দেখাবে

  const up = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    // clear that field's error as user types
    if (fieldErrors[field]) setFieldErrors((e) => ({ ...e, [field]: "" }));
  };

  const catLabel = (c) =>
    lang === "bn"
      ? JOB_CATEGORIES_BN[c] || c
      : lang === "bl"
        ? JOB_CATEGORIES_BL[c] || c
        : JOB_CATEGORY_MAP_EN[c] || c;

  // Google login
  const handleGoogle = async () => {
    setServerError("");
    setLoading(true);
    try {
      const user = await googleLogin();
      navigate("/dashboard");
    } catch (err) {
      setServerError(
        err.response?.data?.message ||
          (tr("Google লগইন ব্যর্থ", "Google login failed", "Google login byartho")),
      );
    } finally {
      setLoading(false);
    }
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    const errs = validateForm(form, lang);
    if (Object.keys(errs).length) {
      setFieldErrors(errs);
      // scroll to first error
      const first = document.querySelector("[data-field-error]");
      first?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setLoading(true);
    try {
      const user = await register(form);
      if (user.needsVerification) {
        setVerifyPending(user.email); // token আসেনি — verification দরকার
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setServerError(
        err.response?.data?.message ||
          (tr("নিবন্ধন ব্যর্থ। আবার চেষ্টা করুন।", "Registration failed. Please try again.", "Registration byartho. Abar chesta korun.")),
      );
    } finally {
      setLoading(false);
    }
  };

  // Fake/temporary email আটকাতে — verify link click না করা পর্যন্ত account active হয় না
  if (verifyPending) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 fade-in">
        <div className="w-full max-w-md irj-rise bg-white border border-gray-100 rounded-3xl p-8 text-center shadow-sm">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-emerald-50 flex items-center justify-center text-2xl text-emerald-700">
            ✉️
          </div>
          <h2 className="text-xl font-extrabold text-gray-900 mb-2">
            {tr('ইমেইল ভেরিফাই করুন', 'Verify your email', 'Email verify korun')}
          </h2>
          <p className="text-sm text-gray-500 mb-1">
            {tr('আমরা একটি verification link পাঠিয়েছি এই ঠিকানায়:', 'We sent a verification link to:', 'Amra ekta verification link pathiyechi ei thikanay:')}
          </p>
          <p className="text-sm font-bold text-gray-900 mb-6">{verifyPending}</p>
          <p className="text-xs text-gray-400 mb-6">
            {tr('link-এ ক্লিক না করা পর্যন্ত account চালু হবে না। Spam/Junk folder-ও চেক করুন।', 'Your account stays inactive until you click the link. Please also check your spam/junk folder.', 'Link-e click na kora porjonto account chalu hobe na. Spam/Junk folder-o check korun.')}
          </p>
          <Link to="/login" className="inline-block bg-teal-800 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-teal-900 transition-all">
            {tr('লগইন পেজে যান →', 'Go to Login →', 'Login page-e jan →')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 fade-in">
      <div className="w-full max-w-lg irj-rise">
        {/* Heading */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-1 ">
            <Link to="/" className="flex items-center shrink-0">
              <motion.img
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.15 }}
                src={logo}
                alt="iRooji"
                className="object-contain w-auto h-8"
              />
            </Link>
          </div>
          <h1 className="text-2xl font-extrabold text-gray-950">
            {t.register}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {tr("চাকরি খোঁজা ও নিয়োগ পোস্ট করার জন্য স্মার্ট অ্যাকাউন্ট", "A smarter account for finding jobs and hiring talent", "Chakri khoja o niyog deyar smart account")}
          </p>
        </div>

        <div className="p-6 bg-white border border-gray-200 shadow-sm rounded-2xl md:p-8">
          {/* Google */}
          <button
            type="button"
            onClick={handleGoogle}
            disabled={loading}
            className="flex items-center justify-center w-full gap-2 py-3 mb-5 font-bold text-gray-700 transition-all bg-white border border-gray-200 rounded-xl hover:bg-gray-50 disabled:opacity-50"
          >
            <FaGoogle className="text-red-500" />
            {tr("Google দিয়ে চালিয়ে যান", "Continue with Google", "Google diye choliye jan")}
          </button>

          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs font-bold text-gray-400 uppercase">
              {tr("অথবা ফর্ম পূরণ করুন", "or fill the form", "othoba form purun korun")}
            </span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Server error */}
          {serverError && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2 px-4 py-3 mb-4 text-sm text-red-700 border border-red-200 bg-red-50 rounded-xl"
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
            <div className="grid gap-4 sm:grid-cols-2">
              <div data-field-error={fieldErrors.name ? true : undefined}>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">
                  {tr("পূর্ণ নাম", "Full Name", "Purno naam")}{" "}
                  <span className="text-red-500">*</span>
                </label>
                <input
                  value={form.name}
                  onChange={(e) => up("name", e.target.value)}
                  className={`w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition-all focus:ring-2
                    ${
                      fieldErrors.name
                        ? "border-red-400 bg-red-50 focus:ring-red-200"
                        : "border-gray-200 focus:border-[#10B981] focus:ring-primary-100"
                    }`}
                />
                <FieldError msg={fieldErrors.name} />
              </div>

              <div data-field-error={fieldErrors.phone ? true : undefined}>
                <label className="block text-sm font-bold text-gray-700 mb-1.5 flex items-center gap-1.5">
                  <FaPhoneAlt className="text-xs" />
                  {tr("ফোন নম্বর", "Phone Number", "Phone number")}{" "}
                  <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => up("phone", e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className={`w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition-all focus:ring-2
                    ${
                      fieldErrors.phone
                        ? "border-red-400 bg-red-50 focus:ring-red-200"
                        : "border-gray-200 focus:border-[#10B981] focus:ring-primary-100"
                    }`}
                />
                <FieldError msg={fieldErrors.phone} />
              </div>
            </div>

            {/* District + Email */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div data-field-error={fieldErrors.district ? true : undefined}>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">
                  {tr("জেলা", "District", "Jela")}{" "}
                  <span className="text-red-500">*</span>
                </label>
                <select
                  value={form.district}
                  onChange={(e) => up("district", e.target.value)}
                  className={`w-full border rounded-xl px-4 py-2.5 text-sm bg-white outline-none transition-all focus:ring-2
                    ${
                      fieldErrors.district
                        ? "border-red-400 bg-red-50 focus:ring-red-200"
                        : "border-gray-200 focus:border-[#10B981] focus:ring-primary-100"
                    }`}
                >
                  <option value="">
                    {tr("জেলা নির্বাচন করুন", "Select district", "Jela nirbachon korun")}
                  </option>
                  {DISTRICTS_EN.map((d) => (
                    <option key={d} value={d}>
                      {districtLabel(d, lang)}
                    </option>
                  ))}
                </select>
                <FieldError msg={fieldErrors.district} />
              </div>

              <div data-field-error={fieldErrors.email ? true : undefined}>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">
                  {tr("ইমেইল", "Email", "Email")}{" "}
                  <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => up("email", e.target.value)}
                  placeholder="email@example.com"
                  className={`w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition-all focus:ring-2
                    ${
                      fieldErrors.email
                        ? "border-red-400 bg-red-50 focus:ring-red-200"
                        : "border-gray-200 focus:border-[#10B981] focus:ring-primary-100"
                    }`}
                />
                <FieldError msg={fieldErrors.email} />
              </div>
            </div>

            {/* Password */}
            <div data-field-error={fieldErrors.password ? true : undefined}>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">
                {tr("পাসওয়ার্ড", "Password", "Password")}{" "}
                <span className="text-red-500">*</span>
              </label>
              <div
                className={`flex items-center border rounded-xl transition-all focus-within:ring-2
                ${
                  fieldErrors.password
                    ? "border-red-400 bg-red-50 focus-within:ring-red-200"
                    : "border-gray-200 focus-within:border-[#10B981] focus-within:ring-primary-100"
                }`}
              >
                <input
                  type={showPass ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => up("password", e.target.value)}
                  placeholder={
                    tr("কমপক্ষে ৬ অক্ষর", "At least 6 characters", "Kompokkhe 6 okkhor")
                  }
                  className="flex-1 px-4 py-2.5 text-sm bg-transparent outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  className="px-3 text-gray-400 transition-colors hover:text-gray-600"
                  aria-label={showPass ? "Hide password" : "Show password"}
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
              className="flex items-center justify-center w-full gap-2 py-3 font-extrabold text-white transition-colors bg-teal-800 rounded-xl hover:bg-teal-900 disabled:opacity-60"
            >
              <FaUserPlus />
              {loading
                ? tr("লোড হচ্ছে...", "Loading...", "Opekkha korun...")
                : tr("অ্যাকাউন্ট তৈরি করুন", "Create Account", "Account khulun")}
            </button>
          </motion.form>

          <p className="mt-5 text-sm text-center text-gray-500">
            {tr("ইতোমধ্যে অ্যাকাউন্ট আছে?", "Already have an account?", "Age thekei account ache?")}{" "}
            <Link
              to="/login"
              className="font-bold text-gray-900 hover:underline"
            >
              {t.login}
            </Link>
          </p>
        </div>

        <p className="px-4 mt-4 text-xs text-center text-gray-400">
          {tr("রেজিস্ট্রেশন করলে আপনি iRooji-র ব্যবহারের শর্তাবলীতে সম্মত হচ্ছেন।", "By registering you agree to iRooji's terms of service.", "Registration korle apni iRooji-r terms of service-e sommoti dicchen.")}
        </p>
      </div>
    </div>
  );
}
