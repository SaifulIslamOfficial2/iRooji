import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LangContext";
import NotificationBell from "./NotificationBell";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../image/logo.png";
import {
  FaBlog,
  FaBriefcase,
  FaBuilding,
  FaEnvelope,
  FaHome,
  FaInfoCircle,
  FaTachometerAlt,
  FaSignOutAlt,
  FaChevronDown,
  FaBars,
  FaTimes,
  FaGlobe,
  FaUserCircle,
} from "react-icons/fa";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { lang, t, setLangDirect } = useLang();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropRef = useRef(null);
  const langRef = useRef(null);

  useEffect(() => {
    const h = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target))
        setDropOpen(false);
      if (langRef.current && !langRef.current.contains(e.target))
        setLangOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const dashLink = !user
    ? "/login"
    : user.role === "admin" || user.role === "subadmin"
      ? "/admin"
      : "/dashboard";

  const isActive = (p) =>
    `irj-navlink ${location.pathname === p ? "font-bold irj-active" : ""}`;

  const LANGS = [
    { code: "bn", label: "বাংলা", short: "বাং" },
    { code: "en", label: "English", short: "EN" },
    { code: "bl", label: "Banglish", short: "BL" },
  ];

  const NAV_LINKS = [
    { to: "/", label: t.home },
    { to: "/jobs", label: t.jobs },
    { to: "/companies", label: t.companies },
    { to: "/how-it-works", label: t.howItWorks },
    { to: "/blog", label: t.blog },
    { to: "/contact", label: t.contact },
    { to: "/pricing", label: lang === "bn" ? "Plan" : "Pricing" },
  ];

  const UserAvatar = ({ size = "sm" }) => {
    const sz = size === "sm" ? "w-8 h-8 text-xs" : "w-10 h-10 text-sm";
    if (user?.profilePic)
      return (
        <img referrerPolicy="no-referrer"
          src={user.profilePic}
          alt={user.name}
          className={`${sz} rounded-full object-cover`}
          style={{ border: "2px solid #10B981" }}
        />
      );
    const initials =
      user?.name
        ?.split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase() || "?";
    return (
      <div
        className={`${sz} rounded-full flex items-center justify-center font-bold shrink-0 text-white`}
        style={{ background: "#111827" }}
      >
        {initials}
      </div>
    );
  };

  return (
    <nav
      className="sticky top-0 z-50 transition-all duration-300 bg-white border-b"
      style={{
        borderColor: scrolled ? "#E5E7EB" : "#F9FAFB",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.05)" : "none",
      }}
    >
      <div className="flex items-center justify-between h-16 max-w-6xl gap-3 px-4 mx-auto sm:px-6">
        {/* Logo */}
        <Link to={logo} className="flex items-center shrink-0">
          <motion.img
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.15 }}
            src={logo}
            alt="iRooji"
            className="object-contain w-auto h-8"
          />
        </Link>

        {/* Desktop nav */}
        <div className="items-center justify-center flex-1 hidden gap-1 lg:flex">
          {NAV_LINKS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`px-3.5 py-2 rounded-xl text-sm transition-all ${isActive(to)}`}
              style={{
                color: location.pathname === to ? "#111827" : "#6B7280",
              }}
            >
              {label}
            </Link>
          ))}
          {user && (
            <>
              <NotificationBell />
              <Link
                to={dashLink}
                className={`px-3.5 py-2 rounded-xl text-sm transition-all flex items-center gap-1.5 ${isActive(dashLink)}`}
                style={{ color: "#6B7280" }}
              >
                <FaTachometerAlt className="text-xs" /> {t.dashboard}
              </Link>
            </>
          )}
        </div>

        {/* Right */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Lang switcher */}
          <div className="relative" ref={langRef}>
            <button
              onClick={() => setLangOpen((l) => !l)}
              className="px-2.5 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1 transition-all hover:border-gray-300"
              style={{ borderColor: "#E5E7EB", color: "#6B7280" }}
            >
              <FaGlobe className="text-xs" />
              <span className="hidden sm:inline">
                {LANGS.find((l) => l.code === lang)?.short}
              </span>
              <FaChevronDown
                className={`text-[9px] transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`}
              />
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.97 }}
                  transition={{ duration: 0.12 }}
                  className="absolute right-0 z-50 w-32 mt-2 overflow-hidden bg-white rounded-2xl"
                  style={{
                    border: "1px solid #E5E7EB",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                  }}
                >
                  {LANGS.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLangDirect(l.code);
                        setLangOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm transition-all"
                      style={{
                        background:
                          lang === l.code
                            ? "linear-gradient(135deg, #0F766E, #10B981)"
                            : "white",
                        color: lang === l.code ? "#ffffff" : "#111827",
                        fontWeight: lang === l.code ? "700" : "400",
                      }}
                    >
                      {l.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Auth desktop */}
          {user ? (
            <div className="relative hidden md:block" ref={dropRef}>
              <button
                onClick={() => setDropOpen((d) => !d)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-2xl border transition-all hover:border-gray-300"
                style={{ borderColor: "#E5E7EB" }}
              >
                <UserAvatar />
                <span
                  className="text-sm font-semibold truncate max-w-[80px]"
                  style={{ color: "#111827" }}
                >
                  {user.name}
                </span>
                <FaChevronDown
                  className={`text-[9px] transition-transform duration-200 shrink-0 ${dropOpen ? "rotate-180" : ""}`}
                  style={{ color: "#9CA3AF" }}
                />
              </button>
              <AnimatePresence>
                {dropOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.12 }}
                    className="absolute right-0 z-50 mt-2 overflow-hidden bg-white w-52 rounded-3xl"
                    style={{
                      border: "1px solid #E5E7EB",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
                    }}
                  >
                    <div
                      className="px-4 py-3.5"
                      style={{ borderBottom: "1px solid #F9FAFB" }}
                    >
                      <p
                        className="text-sm font-bold truncate"
                        style={{ color: "#111827" }}
                      >
                        {user.name}
                      </p>
                      <p
                        className="text-xs truncate mt-0.5"
                        style={{ color: "#9CA3AF" }}
                      >
                        {user.email}
                      </p>
                      {["admin", "subadmin"].includes(user.role) && (
                        <span
                          className="inline-block mt-1.5 text-xs px-2.5 py-0.5 rounded-full font-bold capitalize"
                          style={{
                            background:
                              "linear-gradient(135deg, #0F766E, #10B981)",
                            color: "#ffffff",
                          }}
                        >
                          {user.role}
                        </span>
                      )}
                    </div>
                    {[
                      {
                        to: dashLink,
                        icon: <FaTachometerAlt />,
                        label: t.dashboard,
                      },
                      {
                        to: "/employer",
                        icon: <FaBriefcase />,
                        label:
                          lang === "bn" ? "চাকরি পোস্ট করুন" : "Post a Job",
                      },
                      {
                        to: "/profile",
                        icon: <FaUserCircle />,
                        label: t.profile,
                      },
                    ].map(({ to, icon, label }) => (
                      <Link
                        key={to}
                        to={to}
                        onClick={() => setDropOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-3 text-sm transition-all hover:bg-gray-50"
                        style={{ color: "#111827" }}
                      >
                        <span style={{ color: "#9CA3AF" }}>{icon}</span> {label}
                      </Link>
                    ))}
                    <button
                      onClick={() => {
                        setDropOpen(false);
                        handleLogout();
                      }}
                      className="w-full flex items-center gap-2.5 px-4 py-3 text-sm transition-all hover:bg-red-50"
                      style={{ color: "#ef4444" }}
                    >
                      <FaSignOutAlt /> {t.logout}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="items-center hidden gap-2 md:flex">
              <Link
                to="/register"
                className="px-4 py-2 text-sm font-semibold transition-all border rounded-xl"
                style={{ borderColor: "#E5E7EB", color: "#111827" }}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = "#10B981";
                  e.target.style.background = "#ECFDF5";
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = "#E5E7EB";
                  e.target.style.background = "white";
                }}
              >
                {lang === "bn" ? "চাকরি পোস্ট" : "Post Job"}
              </Link>
              <Link to="/login" className="px-5 py-2 text-sm btn-dark">
                {t.login}
              </Link>
            </div>
          )}

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="p-2 transition-all lg:hidden rounded-xl hover:bg-gray-50"
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {open ? (
                <motion.span
                  key="x"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <FaTimes className="w-5 h-5" style={{ color: "#111827" }} />
                </motion.span>
              ) : (
                <motion.span
                  key="b"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <FaBars className="w-5 h-5" style={{ color: "#111827" }} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden bg-white lg:hidden"
            style={{ borderTop: "1px solid #F9FAFB" }}
          >
            <div className="px-4 py-3 space-y-1 max-h-[80vh] overflow-y-auto">
              {user && (
                <div
                  className="flex items-center gap-3 px-3 py-3 mb-2 rounded-2xl"
                  style={{ background: "#ECFDF5" }}
                >
                  <UserAvatar size="md" />
                  <div className="min-w-0">
                    <p
                      className="text-sm font-bold truncate"
                      style={{ color: "#111827" }}
                    >
                      {user.name}
                    </p>
                    <p
                      className="text-xs truncate"
                      style={{ color: "#9CA3AF" }}
                    >
                      {user.email}
                    </p>
                    <span
                      className="inline-block text-xs px-2 py-0.5 rounded-full font-bold capitalize mt-0.5"
                      style={{
                        background: "linear-gradient(135deg, #0F766E, #10B981)",
                        color: "#ffffff",
                      }}
                    >
                      {user.role}
                    </span>
                  </div>
                </div>
              )}
              {NAV_LINKS.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className="flex items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-all"
                  style={{
                    color: location.pathname === to ? "#111827" : "#6B7280",
                    background:
                      location.pathname === to ? "#ECFDF5" : "transparent",
                  }}
                >
                  {label}
                </Link>
              ))}
              {user ? (
                <>
                  <Link
                    to={dashLink}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium"
                    style={{ color: "#6B7280" }}
                  >
                    <FaTachometerAlt /> {t.dashboard}
                  </Link>
                  <Link
                    to="/profile"
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium"
                    style={{ color: "#6B7280" }}
                  >
                    <FaUserCircle /> {t.profile}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium"
                    style={{ color: "#ef4444" }}
                  >
                    <FaSignOutAlt /> {t.logout}
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-center border transition-all"
                    style={{
                      borderColor: "#10B981",
                      color: "#111827",
                      background: "#ECFDF5",
                    }}
                  >
                    {lang === "bn" ? "চাকরি পোস্ট করুন" : "Post a Job"}
                  </Link>
                  <Link
                    to="/login"
                    className="block px-3 py-2.5 rounded-xl text-sm font-bold text-center"
                    style={{ background: "#111827", color: "white" }}
                  >
                    {t.login}
                  </Link>
                  <Link
                    to="/register"
                    className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-center border"
                    style={{ borderColor: "#E5E7EB", color: "#111827" }}
                  >
                    {t.register}
                  </Link>
                </>
              )}
              <div className="flex gap-2 pt-2 pb-1">
                {LANGS.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLangDirect(l.code);
                      setOpen(false);
                    }}
                    className="flex-1 py-2 text-xs font-bold transition-all border rounded-xl"
                    style={{
                      background:
                        lang === l.code
                          ? "linear-gradient(135deg, #0F766E, #10B981)"
                          : "white",
                      borderColor: lang === l.code ? "#10B981" : "#E5E7EB",
                      color: lang === l.code ? "#ffffff" : "#111827",
                    }}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
