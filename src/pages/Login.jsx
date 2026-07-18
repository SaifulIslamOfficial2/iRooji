import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LangContext";
import {
  FaGoogle,
  FaEye,
  FaEyeSlash,
  FaMosque,
  FaWrench,
} from "react-icons/fa";
import api from "../utils/api";
import logo from "../image/logo.png";
import { motion, AnimatePresence } from "framer-motion";

export default function Login() {
  const { login, googleLogin } = useAuth();
  const { lang } = useLang();
  const navigate = useNavigate();

  const [loginType, setLoginType] = useState("phone");
  const [form, setForm] = useState({ email: "", phone: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Forgot-password modal state
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotStatus, setForgotStatus] = useState(""); // 'sent' | 'error' | ''
  const [forgotMsg, setForgotMsg] = useState("");
  const [forgotLoading, setForgotLoading] = useState(false);

  // Login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const creds =
        loginType === "phone"
          ? { phone: form.phone, password: form.password }
          : { email: form.email, password: form.password };
      const user = await login(
        creds.email || null,
        creds.password,
        creds.phone || null,
      );
      // Single Account System: admin ছাড়া সবাই এক dashboard-এ
      if (user.role === "admin" || user.role === "subadmin") navigate("/admin");
      else navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          (lang === "bn" ? "লগইন ব্যর্থ হয়েছে" : "Login failed"),
      );
    } finally {
      setLoading(false);
    }
  };

  // Google login — Fix #1: don't hard-code 'seeker'; popup decides nothing
  //    New users will be redirected to /select-role by GoogleCallback
  const handleGoogle = async () => {
    setError("");
    setLoading(true);
    try {
      const user = await googleLogin(null);
      // Single Account System: role bachai নেই — সবাই /dashboard
      if (user.role === "admin" || user.role === "subadmin") navigate("/admin");
      else navigate("/dashboard");
    } catch (err) {
      const msg = err.response?.data?.message || err.message;
      if (msg) setError(msg);
    } finally {
      setLoading(false);
    }
  };

  // Forgot password
  const [devLink, setDevLink] = useState("");

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    if (!forgotEmail.trim()) return;
    setForgotLoading(true);
    setForgotMsg("");
    setForgotStatus("");
    setDevLink("");
    try {
      const { data } = await api.post("/auth/forgot-password", {
        email: forgotEmail.trim(),
      });
      setForgotStatus("sent");
      setForgotMsg(
        data.message || (lang === "bn" ? "পাঠানো হয়েছে!" : "Sent!"),
      );
      if (data.devLink) setDevLink(data.devLink); // dev mode link
    } catch (err) {
      setForgotStatus("error");
      setForgotMsg(
        err.response?.data?.message ||
          (lang === "bn" ? "ব্যর্থ হয়েছে।" : "Failed."),
      );
    } finally {
      setForgotLoading(false);
    }
  };

  // Render
  return (
    <>
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 fade-in">
        <div className="w-full max-w-md">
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
            <h1 className="text-2xl font-bold">
              {lang === "bn" ? "লগইন করুন" : "Sign In"}
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              {lang === "bn"
                ? "আপনার অ্যাকাউন্টে প্রবেশ করুন"
                : "Access your iRooji account"}
            </p>
          </div>

          <div className="p-8 bg-white border border-gray-200 shadow-sm rounded-2xl">
            {/* Google button */}
            <button
              type="button"
              onClick={handleGoogle}
              className="flex items-center justify-center w-full gap-2 py-3 mb-5 font-bold text-gray-700 transition-all bg-white border border-gray-200 rounded-xl hover:bg-gray-50"
            >
              <FaGoogle className="text-red-500" />
              {lang === "bn"
                ? "Google দিয়ে লগইন করুন"
                : "Continue with Google"}
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-xs font-bold text-gray-400 uppercase">
                {lang === "bn" ? "অথবা" : "or"}
              </span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            {/* Phone / Email toggle */}
            <div className="flex p-1 mb-6 bg-gray-100 rounded-2xl">
              {[
                ["phone", lang === "bn" ? "ফোনে লগইন" : "Phone Login"],
                ["email", lang === "bn" ? "ইমেইলে লগইন" : "Email Login"],
              ].map(([t, l]) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setLoginType(t)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    loginType === t
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-500"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {error && (
              <div className="px-4 py-3 mb-5 text-sm text-red-700 border border-red-200 bg-red-50 rounded-xl">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Phone or Email input */}
              {loginType === "phone" ? (
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1.5 block">
                    {lang === "bn" ? "ফোন নম্বর" : "Phone Number"}
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="01XXXXXXXXX"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#10B981] focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                  />
                </div>
              ) : (
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1.5 block">
                    {lang === "bn" ? "ইমেইল" : "Email"}
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="your@email.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#10B981] focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                  />
                </div>
              )}

              {/* Password with show/hide toggle — Fix #4 */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-sm font-semibold text-gray-700">
                    {lang === "bn" ? "পাসওয়ার্ড" : "Password"}
                  </label>
                  {/* Forgot password link — Fix #3 */}
                  <button
                    type="button"
                    onClick={() => {
                      setShowForgot(true);
                      setForgotStatus("");
                      setForgotMsg("");
                      setForgotEmail("");
                    }}
                    className="text-xs text-[#0F766E] hover:underline font-medium"
                  >
                    {lang === "bn"
                      ? "পাসওয়ার্ড ভুলে গেছেন?"
                      : "Forgot password?"}
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={form.password}
                    onChange={(e) =>
                      setForm({ ...form, password: e.target.value })
                    }
                    placeholder="••••••••"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-12 text-sm focus:border-[#10B981] focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute p-1 text-gray-400 -translate-y-1/2 right-3 top-1/2 hover:text-gray-600"
                    tabIndex={-1}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <FaEyeSlash size={16} />
                    ) : (
                      <FaEye size={16} />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 font-bold text-white transition-all bg-teal-800 rounded-xl hover:bg-teal-900 disabled:opacity-60"
              >
                {loading
                  ? lang === "bn"
                    ? "লোড হচ্ছে..."
                    : "Loading..."
                  : lang === "bn"
                    ? "লগইন করুন"
                    : "Sign In"}
              </button>
            </form>

            <p className="mt-5 text-sm text-center text-gray-500">
              {lang === "bn" ? "অ্যাকাউন্ট নেই?" : "No account?"}{" "}
              <Link
                to="/register"
                className="font-semibold text-gray-900 hover:underline"
              >
                {lang === "bn" ? "নিবন্ধন করুন" : "Register"}
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* ── Forgot Password Modal ── Fix #3 */}
      {showForgot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/50">
          <div className="relative w-full max-w-sm p-8 bg-white shadow-xl rounded-2xl">
            <button
              type="button"
              onClick={() => setShowForgot(false)}
              className="absolute text-xl font-bold text-gray-400 top-4 right-4 hover:text-gray-600"
              aria-label="Close"
            >
              ×
            </button>
            <h2 className="mb-1 text-xl font-bold">
              {lang === "bn" ? "পাসওয়ার্ড রিসেট" : "Reset Password"}
            </h2>
            <p className="mb-5 text-sm text-gray-500">
              {lang === "bn"
                ? "আপনার ইমেইল দিন। আমরা রিসেট লিঙ্ক পাঠাব।"
                : "Enter your email and we will send a reset link."}
            </p>

            {forgotStatus === "sent" ? (
              <div className="px-4 py-3 text-sm text-green-700 border border-green-200 bg-green-50 rounded-xl">
                {forgotMsg}
                {devLink && (
                  <div className="p-3 mt-3 border bg-amber-50 border-amber-200 rounded-xl">
                    <p className="mb-1 text-xs font-semibold text-amber-700">
                      <FaWrench className="inline align-[-2px]" /> Dev Mode —
                      Reset Link:
                    </p>
                    <a
                      href={devLink}
                      className="font-mono text-xs text-gray-900 break-all hover:underline"
                    >
                      {devLink}
                    </a>
                  </div>
                )}
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                {forgotStatus === "error" && (
                  <div className="px-4 py-3 text-sm text-red-700 border border-red-200 bg-red-50 rounded-xl">
                    {forgotMsg}
                  </div>
                )}
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1.5 block">
                    {lang === "bn" ? "ইমেইল" : "Email"}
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
                  className="w-full py-3 font-bold text-white transition-all bg-teal-800 rounded-xl hover:bg-teal-900 disabled:opacity-60"
                >
                  {forgotLoading
                    ? lang === "bn"
                      ? "পাঠানো হচ্ছে..."
                      : "Sending..."
                    : lang === "bn"
                      ? "রিসেট লিঙ্ক পাঠান"
                      : "Send Reset Link"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
