import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaYoutube,
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { useLang } from "../context/LangContext";
import { useSettings } from "../context/SettingsContext";
import logo from "../image/iRooji icon.png";

export default function Footer() {
  const { lang } = useLang();
  const st = useSettings();

  const socials = [
    [st.socialFacebook, FaFacebookF, "Facebook"],
    [st.socialYoutube, FaYoutube, "YouTube"],
    [
      st.socialWhatsapp
        ? `https://wa.me/${String(st.socialWhatsapp).replace(/[^\d]/g, "")}`
        : "",
      FaWhatsapp,
      "WhatsApp",
    ],
  ].filter(([url]) => url);

  return (
    <footer
      className="mt-20 text-white"
      style={{
        background: "linear-gradient(180deg,#111827 0%,#0B1F1D 100%)",
      }}
    >
      <div className="grid max-w-6xl gap-10 px-4 mx-auto py-14 sm:px-6 sm:grid-cols-2 md:grid-cols-4">
        {/* Logo */}
        <div>
          <Link to="/" className="inline-flex items-center">
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
              src={logo}
              alt="iRooji"
              className="w-auto h-10"
            />
          </Link>

          <p className="mt-5 text-sm leading-7" style={{ color: "#9CA3AF" }}>
            {lang === "bn"
              ? "বাংলাদেশের প্রথম ইসলামিক জব প্ল্যাটফর্ম। উম্মাহর সেবায় নিবেদিত।"
              : lang === "bl"
                ? "Bangladesher prothom Islamic job platform. Ummahr sebay nibedito."
                : "Bangladesh's first Islamic job platform. Dedicated to serving the Ummah."}
          </p>

          {socials.length > 0 && (
            <div className="flex gap-3 mt-5">
              {socials.map(([url, Icon, label]) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center justify-center w-10 h-10 transition duration-300 border rounded-xl hover:text-white"
                  style={{
                    borderColor: "#134E4A",
                    color: "#9CA3AF",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background =
                      "linear-gradient(135deg,#0F766E,#10B981)";
                    e.currentTarget.style.borderColor = "transparent";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.borderColor = "#134E4A";
                  }}
                >
                  <Icon />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Job Seekers */}
        <div>
          <h4 className="mb-4 text-sm font-bold text-white">
            {lang === "bn"
              ? "চাকরিপ্রার্থী"
              : lang === "bl"
                ? "Chakriprarthi"
                : "Job Seekers"}
          </h4>

          <ul className="space-y-3 text-sm text-gray-400">
            <li>
              <Link to="/" className="hover:text-white">
                {lang === "bn" ? "হোম" : "Home"}
              </Link>
            </li>

            <li>
              <Link to="/jobs" className="hover:text-white">
                {lang === "bn" ? "চাকরি খুঁজুন" : "Browse Jobs"}
              </Link>
            </li>

            <li>
              <Link to="/register" className="hover:text-white">
                {lang === "bn" ? "নিবন্ধন" : "Register"}
              </Link>
            </li>

            <li>
              <Link to="/dashboard" className="hover:text-white">
                {lang === "bn" ? "ড্যাশবোর্ড" : "Dashboard"}
              </Link>
            </li>
          </ul>
        </div>

        {/* Employers */}
        <div>
          <h4 className="mb-4 text-sm font-bold text-white">
            {lang === "bn"
              ? "নিয়োগকর্তা"
              : lang === "bl"
                ? "Niyogkorta"
                : "Employers"}
          </h4>

          <ul className="space-y-3 text-sm text-gray-400">
            <li>
              <Link to="/register" className="hover:text-white">
                {lang === "bn" ? "নিবন্ধন করুন" : "Register"}
              </Link>
            </li>

            <li>
              <Link to="/employer" className="hover:text-white">
                {lang === "bn" ? "চাকরি পোস্ট" : "Post a Job"}
              </Link>
            </li>

            <li>
              <Link to="/companies" className="hover:text-white">
                {lang === "bn" ? "প্রতিষ্ঠান" : "Companies"}
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-4 text-sm font-bold text-white">
            {lang === "bn" ? "যোগাযোগ" : lang === "bl" ? "Jogajog" : "Contact"}
          </h4>

          <ul className="space-y-3 text-sm text-gray-400">
            {st.supportEmail && (
              <li>
                <a
                  href={`mailto:${st.supportEmail}`}
                  className="flex items-center gap-2 hover:text-white"
                >
                  <FaEnvelope className="text-green-500" />
                  {st.supportEmail}
                </a>
              </li>
            )}

            {st.supportPhone && (
              <li>
                <a
                  href={`tel:${st.supportPhone}`}
                  className="flex items-center gap-2 hover:text-white"
                >
                  <FaPhoneAlt className="text-green-500" />
                  {st.supportPhone}
                </a>
              </li>
            )}

            {st.address && (
              <li className="flex items-start gap-2">
                <FaMapMarkerAlt className="mt-1 text-green-500" />
                <span>{st.address}</span>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-teal-900">
        <div className="flex flex-col items-center justify-between max-w-6xl gap-3 px-4 py-5 mx-auto text-xs text-gray-500 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {st.siteName || "iRooji"}.
            {lang === "bn" ? " সর্বস্বত্ব সংরক্ষিত।" : " All rights reserved."}
          </span>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="font-semibold text-green-500">irooji.co</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
