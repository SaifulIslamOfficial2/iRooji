import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBuilding, FaHandshake, FaTimes } from 'react-icons/fa';
import { useLang } from '../context/LangContext';
import api from '../utils/api';

// Company Profile Modal
function CompanyProfileModal({ company, onClose }) {
  const { lang } = useLang();

  // Cover: image takes priority, else solid color
  const coverStyle = company.coverImage
    ? {
        backgroundImage: `url(${company.coverImage})`,
        backgroundSize:  'cover',
        backgroundPosition: 'center',
      }
    : { backgroundColor: company.coverColor || '#0F766E' };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.92, y: 24 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.92, y: 24 }}
          transition={{ type: 'spring', damping: 22, stiffness: 280 }}
          className="bg-white rounded-3xl overflow-hidden w-full max-w-md shadow-2xl"
          onClick={e => e.stopPropagation()}
        >
          {/* Cover */}
          <div className="relative h-36" style={coverStyle}>
            {/* subtle overlay so logo pops */}
            <div className="absolute inset-0 bg-black/10" />
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition-all"
            >
              <FaTimes className="text-sm" />
            </button>
          </div>

          {/* Logo — overlaps cover */}
          <div className="relative px-6">
            <div className="w-20 h-20 rounded-2xl bg-white border-4 border-white shadow-lg overflow-hidden -mt-10 flex items-center justify-center">
              {company.logo ? (
                <img src={company.logo} alt={company.name} className="w-full h-full object-contain p-1" />
              ) : (
                <FaBuilding className="text-3xl text-gray-300" />
              )}
            </div>
          </div>

          {/* Content */}
          <div className="px-6 pb-7 pt-3">
            <h2 className="text-xl font-extrabold text-gray-900 mt-1">{company.name}</h2>

            {company.description ? (
              <p className="text-sm text-gray-600 mt-3 leading-relaxed">{company.description}</p>
            ) : (
              <p className="text-sm text-gray-400 mt-3 italic">
                {lang === 'bn' ? 'কোনো বিবরণ নেই।' : 'No description available.'}
              </p>
            )}

            <button
              onClick={onClose}
              className="mt-6 w-full py-2.5 rounded-xl text-sm font-bold border border-gray-200 hover:bg-gray-50 transition-all text-gray-600"
            >
              {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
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
    ? { backgroundImage: `url(${company.coverImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : { backgroundColor: company.coverColor || '#0F766E' };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="group bg-white border border-gray-200 rounded-2xl overflow-hidden cursor-pointer hover:border-[#d4f78a] hover:shadow-xl transition-all duration-300"
    >
      {/* Mini cover strip */}
      <div className="h-16 relative" style={coverStyle}>
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-all" />
      </div>

      <div className="px-5 pb-5 pt-0">
        {/* Logo overlapping cover */}
        <div className="w-14 h-14 rounded-xl bg-white border-2 border-white shadow-md overflow-hidden -mt-7 flex items-center justify-center mb-3">
          {company.logo ? (
            <img src={company.logo} alt={company.name} className="w-full h-full object-contain p-1" />
          ) : (
            <FaBuilding className="text-2xl text-gray-300" />
          )}
        </div>

        <h3 className="font-extrabold text-gray-900 text-base leading-tight">{company.name}</h3>
        {company.description && (
          <p className="text-sm text-gray-500 mt-1.5 line-clamp-2">{company.description}</p>
        )}
        <p className="text-xs text-[#0F766E] font-semibold mt-3 group-hover:text-gray-900">
          {company.lang === 'bn' ? 'প্রোফাইল দেখুন →' : 'View Profile →'}
        </p>
      </div>
    </motion.div>
  );
}

// Main Page
export default function Companies() {
  const { lang } = useLang();
  const [companies, setCompanies] = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [selected,  setSelected]  = useState(null);

  useEffect(() => {
    api.get('/companies')
      .then(r => setCompanies(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="fade-in">
      {/* Banner */}
      <section className="relative overflow-hidden text-white" style={{ background: 'linear-gradient(135deg, #115E59 0%, #0F766E 45%, #10B981 100%)' }}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_40%),linear-gradient(135deg,rgba(0,50,60,0.95),rgba(1,140,170,0.85))]" />
        <div className="relative max-w-6xl mx-auto px-5 py-14 md:py-16">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-extrabold uppercase tracking-wide">
              <FaHandshake /> {lang === 'bn' ? 'সহযোগী প্রতিষ্ঠান' : 'Collaboration Partners'}
            </p>
            <h1 className="text-3xl md:text-5xl font-extrabold mt-5 leading-tight">
              {lang === 'bn' ? 'আমাদের কোম্পানিসমূহ' : lang === 'bl' ? 'Amader Companies' : 'Our Partner Companies'}
            </h1>
            <p className="text-white/90 mt-4 text-lg">
              {lang === 'bn'
                ? 'iRooji-র সাথে কাজ করে এমন বিশ্বস্ত ইসলামিক প্রতিষ্ঠান ও সংগঠনসমূহ।'
                : 'Trusted Islamic institutions and organizations working with iRooji.'}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-3 sm:px-5 py-8 sm:py-12">
        {loading ? (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-2xl overflow-hidden animate-pulse">
                <div className="h-16 bg-gray-200" />
                <div className="p-5">
                  <div className="w-14 h-14 bg-gray-200 rounded-xl -mt-7 mb-3" />
                  <div className="h-4 bg-gray-100 rounded w-3/4 mb-2" />
                  <div className="h-3 bg-gray-100 rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : companies.length === 0 ? (
          <div className="text-center py-20">
            <FaBuilding className="text-5xl text-gray-200 mx-auto mb-4" />
            <p className="text-gray-400 text-lg font-semibold">
              {lang === 'bn' ? 'কোনো কোম্পানি পাওয়া যায়নি' : 'No companies found yet'}
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {companies.map(c => (
              <CompanyCard key={c._id} company={c} onClick={() => setSelected(c)} />
            ))}
          </div>
        )}
      </div>

      {/* Profile Modal */}
      {selected && (
        <CompanyProfileModal company={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
