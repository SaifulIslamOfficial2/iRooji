import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBuilding, FaHandshake, FaTimes } from "react-icons/fa";
import { useLang } from "../context/LangContext";
import api from "../utils/api";

// Company Profile Modal
function CompanyProfileModal({ company, onClose }) {
  const { lang } = useLang();

  // Cover: image takes priority, else solid color
  const coverStyle = company.coverImage
    ? {
        backgroundImage: `url(${company.coverImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : { backgroundColor: company.coverColor || "#0F766E" };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.92, y: 24 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.92, y: 24 }}
          transition={{ type: "spring", damping: 22, stiffness: 280 }}
          className="w-full max-w-md overflow-hidden bg-white shadow-2xl rounded-3xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Cover */}
          <div className="relative h-36" style={coverStyle}>
            {/* subtle overlay so logo pops */}
            <div className="absolute inset-0 bg-black/10" />
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute flex items-center justify-center w-8 h-8 text-white transition-all rounded-full top-3 right-3 bg-black/30 hover:bg-black/50"
            >
              <FaTimes className="text-sm" />
            </button>
          </div>

          {/* Logo — overlaps cover */}
          <div className="relative px-6">
            <div className="flex items-center justify-center w-24 h-24 -mt-12 overflow-hidden bg-white border-4 border-white shadow-lg rounded-2xl">
              {company.logo ? (
                <img
                  src={company.logo}
                  alt={company.name}
                  className="object-contain w-full h-full p-2"
                />
              ) : (
                <FaBuilding className="text-3xl text-gray-300" />
              )}
            </div>
          </div>

          {/* Content */}
          <div className="px-6 pt-3 pb-7">
            <h2 className="mt-1 text-xl font-extrabold text-gray-900">
              {company.name}
            </h2>

            {company.description ? (
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {company.description}
              </p>
            ) : (
              <p className="mt-3 text-sm italic text-gray-400">
                {lang === "bn"
                  ? "কোনো বিবরণ নেই।"
                  : "No description available."}
              </p>
            )}

            <button
              onClick={onClose}
              className="mt-6 w-full py-2.5 rounded-xl text-sm font-bold border border-gray-200 hover:bg-gray-50 transition-all text-gray-600"
            >
              {lang === "bn" ? "বন্ধ করুন" : "Close"}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// Company Card
function CompanyCard({ company, onClick }) {
  const coverStyle = company.coverImage
    ? {
        backgroundImage: `url(${company.coverImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : { backgroundColor: company.coverColor || "#0F766E" };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="group bg-white border border-gray-200 rounded-2xl overflow-hidden cursor-pointer hover:border-[#d4f78a] hover:shadow-xl transition-all duration-300"
    >
      {/* Mini cover strip */}
      <div className="relative h-20" style={coverStyle}>
        <div className="absolute inset-0 transition-all bg-black/10 group-hover:bg-black/5" />
      </div>

      <div className="px-5 pt-0 pb-5">
        {/* Logo overlapping cover */}
        <div className="flex items-center justify-center mb-3 overflow-hidden bg-white border-2 border-white shadow-md w-20 h-20 rounded-xl -mt-10">
          {company.logo ? (
            <img
              src={company.logo}
              alt={company.name}
              className="object-contain w-full h-full p-1.5"
            />
          ) : (
            <FaBuilding className="text-2xl text-gray-300" />
          )}
        </div>

        <h3 className="text-base font-extrabold leading-tight text-gray-900">
          {company.name}
        </h3>
        {company.description && (
          <p className="text-sm text-gray-500 mt-1.5 line-clamp-2">
            {company.description}
          </p>
        )}
        <p className="text-xs text-[#0F766E] font-semibold mt-3 group-hover:text-gray-900">
          {company.lang === "bn" ? "প্রোফাইল দেখুন →" : "View Profile →"}
        </p>
      </div>
    </motion.div>
  );
}

// Main Page
export default function Companies() {
  const { lang } = useLang();
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api
      .get("/companies")
      .then((r) => setCompanies(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="fade-in">
      {/* Banner */}
      <section
        className="relative overflow-hidden text-white"
        style={{
          background:
            "linear-gradient(135deg, #115E59 0%, #0F766E 45%, #10B981 100%)",
        }}
      >
        <div className="absolute inset-0  bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.25),transparent_34%),linear-gradient(135deg,#115E59_0%,#0F766E_45%,#10B981_100%)]" />
        <div className="relative max-w-6xl px-5 mx-auto py-14 md:py-16">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 px-4 py-2 text-sm font-extrabold tracking-wide uppercase rounded-full bg-white/15">
              <FaHandshake />{" "}
              {lang === "bn" ? "সহযোগী প্রতিষ্ঠান" : "Collaboration Partners"}
            </p>
            <h1 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl">
              {lang === "bn"
                ? "আমাদের কোম্পানিসমূহ"
                : lang === "bl"
                  ? "Amader Companies"
                  : "Our Partner Companies"}
            </h1>
            <p className="mt-4 text-lg text-white/90">
              {lang === "bn"
                ? "iRooji-র সাথে কাজ করে এমন বিশ্বস্ত ইসলামিক প্রতিষ্ঠান ও সংগঠনসমূহ।"
                : "Trusted Islamic institutions and organizations working with iRooji."}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-6xl px-3 py-8 mx-auto sm:px-5 sm:py-12">
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="overflow-hidden bg-white border border-gray-200 rounded-2xl animate-pulse"
              >
                <div className="h-16 bg-gray-200" />
                <div className="p-5">
                  <div className="mb-3 bg-gray-200 w-14 h-14 rounded-xl -mt-7" />
                  <div className="w-3/4 h-4 mb-2 bg-gray-100 rounded" />
                  <div className="w-full h-3 bg-gray-100 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : companies.length === 0 ? (
          <div className="py-20 text-center">
            <FaBuilding className="mx-auto mb-4 text-5xl text-gray-200" />
            <p className="text-lg font-semibold text-gray-400">
              {lang === "bn"
                ? "কোনো কোম্পানি পাওয়া যায়নি"
                : "No companies found yet"}
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {companies.map((c) => (
              <CompanyCard
                key={c._id}
                company={c}
                onClick={() => setSelected(c)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Profile Modal */}
      {selected && (
        <CompanyProfileModal
          company={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
