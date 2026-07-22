import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaArrowRight,
  FaChartBar,
} from "react-icons/fa";
import { useLang } from "../../context/LangContext";
import { DISTRICTS_EN, districtLabel } from "../../utils/constants";
import useCategories from "../../hooks/useCategories";

const COPY = {
  bn: {
    eyebrow: "iRooji - বাংলাদেশের প্রথম ও একমাত্র ইসলামিক জব প্ল্যাটফর্ম।",
    title1: "খুঁজে নিন আপনার পরবর্তী",
    titleAcc: "সুযোগ",
    sub: "মসজিদ, মাদ্রাসা, প্রকাশনী, এনজিও থেকে টিউশন — দ্বীনি ও পেশাদার সব চাকরি এক জায়গায়। যাচাইকৃত পোস্ট, সরাসরি যোগাযোগ।",
    popular: "জনপ্রিয়:",
    statJobs: "সক্রিয় চাকরি",
    statOrgs: "প্রতিষ্ঠান",
    statDist: "জেলা",
    accepted: "আবেদন গৃহীত হয়েছে",
    acceptedSub: "প্রতিষ্ঠান আপনাকে ইন্টারভিউতে ডেকেছে",
    week: "এই সপ্তাহে",
    applicants: "নতুন আবেদনকারী",
    chips: ["ইমাম", "হিফজ শিক্ষক", "টিউশন", "অনুবাদক"],
  },
  en: {
    eyebrow: "iRooji - First Islamic job platform in Bangladesh",
    title1: "Find your next",
    titleAcc: "opportunity",
    sub: "Mosque, madrasa, publishing, NGO and tuition — every deen-centred and professional role in one trusted place. Verified posts, direct contact.",
    popular: "Popular:",
    statJobs: "Active jobs",
    statOrgs: "Institutions",
    statDist: "Districts",
    accepted: "Application accepted",
    acceptedSub: "The institution invited you for an interview",
    week: "This week",
    applicants: "new applicants",
    chips: ["Imam", "Hifz Teacher", "Tuition", "Translator"],
  },
  bl: {
    eyebrow: "Ruzir Notun Thikana · Bangladesh",
    title1: "Khuje nin apnar porborti",
    titleAcc: "halal ruzi",
    sub: "Masjid, madrasa, publishing, NGO theke tuition — deeni o professional sob chakri ek jaigai. Verified post, sorasori jogajog.",
    popular: "Popular:",
    statJobs: "Active chakri",
    statOrgs: "Protishthan",
    statDist: "Jela",
    accepted: "Abedon grihito hoyeche",
    acceptedSub: "Protishthan apnake interview te dekeche",
    week: "Ei shoptahe",
    applicants: "notun abedonkari",
    chips: ["Imam", "Hifz Teacher", "Tuition", "Onubadok"],
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: d, ease: [0.16, 1, 0.3, 1] },
  }),
};

/* Floating glass card used on the hero panel */
function FloatCard({ className, delay = "0s", children }) {
  return (
    <div
      className={`irj-float absolute rounded-2xl p-4 shadow-xl backdrop-blur-xl ${className}`}
      style={{
        background: "rgba(255,255,255,0.88)",
        border: "1px solid rgba(255,255,255,0.65)",
        animationDelay: delay,
      }}
    >
      {children}
    </div>
  );
}

export default function HeroSection({
  totalVisibleJobs,
  featuredJobs = [],
  heroStats = {},
}) {
  const { lang, t } = useLang();
  const cats = useCategories();
  const c = COPY[lang] || COPY.bn;
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [district, setDistrict] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (district) params.set("district", district);
    if (category) params.set("category", category);
    navigate(`/jobs?${params.toString()}`);
  };

  const topJob = featuredJobs[0];

  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #ECFDF5 0%, #ffffff 55%)" }}
    >
      {/* gradient mesh */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div
          className="absolute rounded-full -top-32 left-1/4 w-96 h-96 opacity-40 blur-3xl"
          style={{ background: "#A7F3D0" }}
        />
        <div
          className="absolute right-0 rounded-full top-20 w-96 h-96 opacity-40 blur-3xl"
          style={{ background: "#99F6E4" }}
        />
        <div
          className="absolute bottom-0 left-0 rounded-full opacity-50 w-72 h-72 blur-3xl"
          style={{ background: "#FEF3C7" }}
        />
      </div>

      <div className="relative grid items-center max-w-6xl gap-12 px-4 pt-12 pb-16 mx-auto sm:px-6 sm:pt-16 sm:pb-20 lg:pt-20 lg:grid-cols-2">
        {/* ── Left ── */}
        <div>
          <motion.span
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold"
            style={{
              background: "#ECFDF5",
              color: "#0F766E",
              border: "1px solid #A7F3D0",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "#10B981" }}
            />
            {c.eyebrow}
          </motion.span>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.08}
            className="mt-5 text-4xl sm:text-5xl font-extrabold leading-[1.12] tracking-tight text-gray-900"
          >
            {c.title1} <span className="text-gradient-brand">{c.titleAcc}</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.16}
            className="max-w-xl mt-5 text-lg leading-relaxed"
            style={{ color: "#6B7280" }}
          >
            {c.sub}
          </motion.p>

          {/* search box */}
          <motion.form
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.24}
            onSubmit={handleSubmit}
            className="p-2 mt-8 bg-white border border-gray-100 rounded-3xl"
            style={{ boxShadow: "0 24px 60px -18px rgba(15,118,110,0.22)" }}
          >
            <div className="grid gap-2 sm:grid-cols-8">
              <label className="flex items-center gap-2 px-4 py-3 transition-colors sm:col-span-3 rounded-2xl focus-within:bg-gray-50">
                <FaSearch className="text-gray-400 shrink-0" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full text-sm text-gray-900 placeholder-gray-400 bg-transparent outline-none"
                />
              </label>
              <label className="flex items-center gap-2 px-3 py-3 transition-colors sm:col-span-3 rounded-2xl focus-within:bg-gray-50 sm:border-l sm:border-gray-100">
                <FaMapMarkerAlt className="text-gray-400 shrink-0" />
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full text-sm text-gray-600 bg-transparent outline-none"
                >
                  <option value="">{t.allDistricts}</option>
                  {DISTRICTS_EN.map((d) => (
                    <option key={d} value={d}>
                      {districtLabel(d, lang)}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="submit"
                className="w-full text-sm sm:col-span-2 btn-primary rounded-2xl"
              >
                {t.search}
              </button>
            </div>
            {/* category quick select */}
            <div className="px-3 pt-1 pb-2">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs font-semibold text-gray-600 border border-gray-100 outline-none sm:w-auto bg-gray-50 rounded-xl"
              >
                <option value="">{t.allCategories}</option>
                {cats.ids.map((id) => (
                  <option key={id} value={id}>
                    {cats.labelOf(id, lang)}
                  </option>
                ))}
              </select>
            </div>
          </motion.form>

          {/* popular chips */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.32}
            className="flex flex-wrap items-center gap-2 mt-4 text-sm"
          >
            <span className="text-gray-400">{c.popular}</span>
            {c.chips.map((p, i) => (
              <Link
                key={p}
                to={`/jobs?search=${encodeURIComponent(COPY.en.chips[i])}`}
                className="px-3 py-1 text-gray-600 transition-all bg-white border border-gray-200 rounded-full hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
              >
                {p}
              </Link>
            ))}
          </motion.div>

          {/* stats */}
          <motion.dl
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.4}
            className="grid grid-cols-3 gap-6 mt-10 border-t border-gray-100 pt-7"
          >
            {[
              [totalVisibleJobs ? `${totalVisibleJobs}+` : "500+", c.statJobs],
              [heroStats.institutions || "850+", c.statOrgs],
              ["৬৪", c.statDist],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
                  {n}
                </dt>
                <dd className="mt-1 text-sm" style={{ color: "#6B7280" }}>
                  {l}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* ── Right: brand panel + floating cards ── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.2}
          className="relative hidden lg:block h-[480px]"
        >
          <div
            className="absolute inset-0 shadow-2xl rounded-3xl"
            style={{
              background:
                "linear-gradient(135deg, #115E59 0%, #0F766E 45%, #10B981 100%)",
              boxShadow: "0 30px 70px -20px rgba(16,185,129,0.5)",
            }}
          />
          {/* 8-point star lattice */}
          <svg
            aria-hidden
            className="absolute inset-0 w-full h-full rounded-3xl opacity-10"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="irjStar8"
                width="56"
                height="56"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M28 6l5 11 11 5-11 5-5 11-5-11-11-5 11-5z"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.2"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#irjStar8)" />
          </svg>

          {/* card 1 — real featured job if available */}
          <FloatCard className="w-64 left-6 top-10" delay="0s">
            <div className="flex items-center gap-3">
              <span
                className="flex items-center justify-center w-10 h-10 overflow-hidden font-bold text-white rounded-xl"
                style={{ background: "#0F766E" }}
              >
                {topJob?.employer?.profilePic ? (
                  <img
                    src={topJob.employer.profilePic}
                    alt=""
                    className="object-cover w-full h-full"
                  />
                ) : (
                  ""
                )}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-gray-900 truncate">
                  {topJob?.title ||
                    (lang === "bn" ? "হিফজ শিক্ষক" : "Hifz Teacher")}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {topJob?.employer?.orgName || topJob?.district || "iRooji"}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3">
              <span
                className="rounded-full px-2 py-0.5 text-xs font-bold"
                style={{ background: "#ECFDF5", color: "#0F766E" }}
              >
                {topJob?.salary || "৳18k–25k"}
              </span>
              <Link
                to={topJob ? `/jobs/${topJob._id}` : "/jobs"}
                className="text-xs font-bold"
                style={{ color: "#0F766E" }}
              >
                {t.apply} →
              </Link>
            </div>
          </FloatCard>

          {/* card 2 — accepted notification */}
          <FloatCard className="w-56 right-4 top-44" delay="1.2s">
            <p className="flex items-center gap-2 text-sm font-bold text-gray-900">
              <FaCheckCircle style={{ color: "#10B981" }} /> {c.accepted}
            </p>
            <p className="mt-1 text-xs text-gray-500">{c.acceptedSub}</p>
          </FloatCard>

          {/* card 3 — mini chart */}
          <FloatCard className="bottom-10 left-14 w-60" delay="2.1s">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-gray-400">
              <FaChartBar style={{ color: "#10B981" }} /> {c.week}
            </p>
            <div className="mt-2 flex items-end gap-1.5">
              {[8, 14, 10, 18, 24, 16, 28].map((h, i) => (
                <span
                  key={i}
                  className="w-4 rounded-md"
                  style={{
                    height: h * 2,
                    background: "linear-gradient(to top, #0F766E, #34D399)",
                  }}
                />
              ))}
            </div>
            <p className="mt-2 text-xs text-gray-500">+118 {c.applicants}</p>
          </FloatCard>
        </motion.div>
      </div>
    </section>
  );
}
